/** 管理後台專用：直接從瀏覽器讀寫這個網站的 GitHub repo。 */
export const OWNER = 'choin0207';
export const REPO = 'taiwan_geology_history_science';
const BRANCH = 'main';
const ROOT = 'portfolio';
const API = `https://api.github.com/repos/${OWNER}/${REPO}`;

export interface Snapshot {
  commit: string;
  /** 路徑（相對於 portfolio/）對應檔案內容的 sha */
  files: Map<string, string>;
}

export interface Change {
  path: string; // 相對於 portfolio/
  /** 文字內容、base64 圖片，或 null 代表刪除 */
  content: string | { base64: string } | null;
}

export class GitHubError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** 檔案在開啟編輯之後被別人改過 */
export class ConflictError extends Error {}

export class GitHub {
  // 內容以 sha 為鍵，永遠不會過期，重新整理時只需下載有變動的檔案。
  private readonly texts = new Map<string, string>();

  constructor(private readonly token: string) {}

  private async request<T>(path: string, method = 'GET', body?: unknown, anonymous = false): Promise<T> {
    const response = await fetch(`${API}${path}`, {
      method,
      cache: 'no-store', // GitHub 預設讓瀏覽器快取 60 秒，剛存好的修改會看不到
      headers: {
        Accept: 'application/vnd.github+json',
        ...(anonymous ? {} : { Authorization: `Bearer ${this.token}` }),
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      throw new GitHubError(response.status, detail.message ?? response.statusText);
    }
    return response.json() as Promise<T>;
  }

  /** 建立一個沒有人引用的空白 blob，確認權杖真的能寫入。不會出現在 repo 的任何地方。 */
  async checkWritable(): Promise<void> {
    await this.request('/git/blobs', 'POST', { content: '', encoding: 'utf-8' });
  }

  async snapshot(): Promise<Snapshot> {
    const ref = await this.request<{ object: { sha: string } }>(`/git/ref/heads/${BRANCH}`);
    const commit = ref.object.sha;
    const { tree } = await this.request<{ tree: { path: string; type: string; sha: string }[] }>(
      `/git/trees/${commit}:${ROOT}?recursive=1`,
    );
    return {
      commit,
      files: new Map(tree.filter((item) => item.type === 'blob').map((item) => [item.path, item.sha])),
    };
  }

  async text(sha: string): Promise<string> {
    const cached = this.texts.get(sha);
    if (cached !== undefined) return cached;
    const { content } = await this.request<{ content: string }>(`/git/blobs/${sha}`);
    const bytes = Uint8Array.from(atob(content.replace(/\s/g, '')), (char) => char.charCodeAt(0));
    const text = new TextDecoder().decode(bytes);
    this.texts.set(sha, text);
    return text;
  }

  /**
   * 把所有變更放進同一個 commit，網站不會出現只更新一半的狀態。
   * guard 是這次修改的主要檔案與開啟時的 sha（新檔案為 undefined），對不上就拒絕覆蓋。
   */
  async commit(message: string, changes: Change[], guard: { path: string; sha?: string }): Promise<string> {
    const entries = await Promise.all(
      changes.map(async ({ path, content }) => {
        const entry = { path: `${ROOT}/${path}`, mode: '100644', type: 'blob' };
        if (content === null) return { ...entry, sha: null };
        if (typeof content === 'string') return { ...entry, content };
        const blob = await this.request<{ sha: string }>('/git/blobs', 'POST', {
          content: content.base64,
          encoding: 'base64',
        });
        return { ...entry, sha: blob.sha };
      }),
    );

    for (let attempt = 1; ; attempt++) {
      const head = await this.snapshot();
      if (head.files.get(guard.path) !== guard.sha) throw new ConflictError();
      const parent = await this.request<{ tree: { sha: string } }>(`/git/commits/${head.commit}`);
      const tree = await this.request<{ sha: string }>('/git/trees', 'POST', {
        base_tree: parent.tree.sha,
        tree: entries,
      });
      const commit = await this.request<{ sha: string }>('/git/commits', 'POST', {
        message,
        tree: tree.sha,
        parents: [head.commit],
      });
      try {
        await this.request(`/git/refs/heads/${BRANCH}`, 'PATCH', { sha: commit.sha, force: false });
        return commit.sha;
      } catch (error) {
        // 422：剛好有其他人先推送了。從最新版本重做一次，不強制覆蓋。
        if (!(error instanceof GitHubError && error.status === 422 && attempt < 3)) throw error;
      }
    }
  }

  /** 查詢某個 commit 的部署結果；還沒開始時回傳 null。 */
  async deployment(commit: string): Promise<{ status: string; conclusion: string | null; html_url: string } | null> {
    type Runs = { workflow_runs: { status: string; conclusion: string | null; html_url: string }[] };
    const path = `/actions/workflows/deploy-portfolio.yml/runs?head_sha=${commit}&per_page=1`;
    // 權杖只有 Contents 權限，若因此被拒絕就改用匿名查詢；公開 repo 的部署紀錄本來就看得到。
    const { workflow_runs: runs } = await this.request<Runs>(path).catch(() =>
      this.request<Runs>(path, 'GET', undefined, true),
    );
    return runs[0] ?? null;
  }
}

export const rawUrl = (commit: string, path: string) =>
  `https://raw.githubusercontent.com/${OWNER}/${REPO}/${commit}/${ROOT}/${path.split('/').map(encodeURIComponent).join('/')}`;
