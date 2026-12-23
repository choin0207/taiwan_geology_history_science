# 把五十萬分之一地質圖(WMS 影像)依圖例顏色分類成單元編號
import numpy as np
from PIL import Image
from scipy import ndimage as nd
P={'alluv':['FFFDA6'],'terrace':['F9E457'],'laterite':['FAE46D','FFA4A4'],'toukeshan':['D9AD46'],'zhuolan':['EDD678'],'gutingkeng':['DECAB8'],'guizhulin':['AC9A97'],'nanzhuang':['64CE69'],
'nangang':['BEF8B8'],'daliao':['CBFE9C'],'wuzhishan':['E2A476'],'andesite':['FF8E8E'],'basalt':['FFA2FF'],'datong':['DECABE'],'siling':['DBD7D0'],'jiayang':['AA9A88'],'dajian':['FAF7F5','D5BCB0'],
'shiba':['F4ECEC','836A50'],'lushan':['A37B58'],'pilushan':['676156'],'schistA':['AE9BBD'],'schistB':['967799'],'gneiss':['D3CBBA'],'marble':['77E3FF','4799AD'],'ultra':['894175'],'tuluan':['E38FEF'],
'dagangkou':['D08A22'],'exotic':['CEAB31'],'chimei':['FF3E3E'],'lichi':['6BC85E'],'kending':['C1A097'],'hclime':['2C94FC'],'water':['CCFEFF'],'x1':['C5AD8B'],'x2':['9E8670'],'white':['FFFFFF']}
K=list(P)
def run():
    a=np.asarray(Image.open('strata.png')).astype(np.int16); H,W,_=a.shape
    best=np.full((H,W),9999,np.int32); lab=np.zeros((H,W),np.uint8)
    for i,k in enumerate(K):
        for c in P[k]:
            r=[int(c[j:j+2],16) for j in (0,2,4)]; d=sum((a[...,j].astype(np.int32)-r[j])**2 for j in range(3)); m=d<best; best[m]=d[m]; lab[m]=i
    return lab,best
if __name__=='__main__':
    lab,best=run(); np.save('lab.npy',lab)
    for i,k in enumerate(K):
        m=lab==i; ys,xs=np.where(m)
        if len(ys): print(k,m.sum(),'lon',(119.2+np.percentile(xs,[1,50,99])/1000).round(2),'lat',(25.8-np.percentile(ys,[1,50,99])/1000).round(2),'far',int((best[m]>300).sum()))
