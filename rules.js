/* FarmBattle 0.3.0 – read-only presentation rules; no client-side awards. */
const FarmRules=(()=>{
 const anchors=[[1,0],[2,100],[3,250],[4,450],[5,700],[10,2700],[20,10450],[30,23200],[40,40000],[50,60000],[60,82000],[70,105000],[75,117000],[80,130000],[90,157000],[100,185000],[110,214000],[115,229000],[120,244000],[130,275000],[140,306000],[150,337000],[200,492000]];
 const titles=[[1,'Hofneuling'],[5,'Nachwuchsfarmer'],[10,'Feldkenner'],[15,'Stallprofi'],[20,'Ackerheld'],[30,'Maschinenmeister'],[40,'Erntekönig'],[50,'Agrarprofi'],[60,'Agrarmeister'],[70,'Agrar-Champion'],[80,'Hoflegende'],[90,'Agrar-Titan'],[100,'FarmBattle-Legende'],[150,'FarmBattle-Großmeister'],[200,'FarmBattle-Ikone']];
 const leagues=[[0,'Bronze'],[800,'Silber'],[1000,'Gold'],[1200,'Platin'],[1400,'Diamant'],[1600,'Meister'],[1800,'Champion'],[2000,'Elite'],[2200,'FarmBattle-Legende']];
 function threshold(l){if(!Number.isSafeInteger(l)||l<1)throw Error('Ungültiges Level');if(l>=150)return 337000+(l-150)*3100;for(let i=1;i<anchors.length;i++){let [b,y]=anchors[i],[a,x]=anchors[i-1];if(l<=b)return Math.floor(x+(y-x)*(l-a)/(b-a));} }
 function level(x){x=Math.max(0,Number(x)||0);if(x>=337000)return 150+Math.floor((x-337000)/3100);let l=1;while(threshold(l+1)<=x)l++;return l;}
 const label=(a,n)=>a.reduce((s,[v,t])=>n>=v?t:s,a[0][1]);
 function progress(x){x=Math.max(0,Number(x)||0);let l=level(x),a=threshold(l),b=threshold(l+1);return {level:l,title:label(titles,l),current:x-a,span:b-a,remaining:b-x};}
 return {threshold,level,progress,league:r=>label(leagues,Number(r)||0)};
})();
if(typeof module!=='undefined')module.exports=FarmRules;
