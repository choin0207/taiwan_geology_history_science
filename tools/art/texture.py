"""產生台北盆地剖面疊用的紙紋 site/art/tx.webp(固定亂數,可重複產生)。用法:python3 texture.py ../../site/art/tx.webp"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as g
rs = np.random.default_rng(5)
def n(s):
    """可無縫拼接的平滑雜訊,標準化成平均 0、標準差 1"""
    a = g(rs.standard_normal((480, 480)), s, mode='wrap'); return (a-a.mean())/a.std()
t = np.clip(.965+.007*n(14)+.01*n(3)+.022*n(.7), .8, 1)
Image.fromarray((np.stack([t, t*.997, t*.985], -1)*255).astype('uint8')).save(sys.argv[1], quality=70)
