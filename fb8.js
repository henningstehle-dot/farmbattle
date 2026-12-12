const FB8=(()=>{
 let serial=0;
 async function draw(){const n=++serial,r=location.hash.slice(1)||'home',uid=profile.uid;if(!['home','achievements','village'].includes(r))return;awards.forEach(a=>a[4]=0);totalAwards=0;
 try{const d=await FB7Request('fb_personal_stats8');if(n!==serial||uid!==profile.uid||(location.hash.slice(1)||'home')!==r)return;
 awards[0][4]=d.classic_wins;awards[1][4]=d.duels;awards[17][4]=d.correct;awards[18][4]=d.daily;awards[20][4]=d.daily_perfect;awards[21][4]=d.friends;awards[23][4]=d.solo_correct;for(let i=0;i<11;i++)awards[6+i][4]=d.categories[i]||0;totalAwards=awards.reduce((a,b)=>a+reached(b),0);
 if(r==='home'){document.querySelector('#main').innerHTML=home();const b=document.querySelectorAll('.stats .stat b');b[0].textContent=d.wins;b[1].textContent=d.answers?Math.round(100*d.correct/d.answers)+' %':'—';b[2].textContent='—';}if(r==='achievements'){document.querySelector('#main').innerHTML='<button class="back" data-go="'+achievementOrigin+'">‹ Zurück</button><h1>Deine Erfolge</h1>'+awardView();}if(r==='village'){document.querySelector('#fb8-village').innerHTML='<strong>'+esc(profile.city||'Kein Ort')+'</strong><p>'+ (profile.regional?'Teilnahme aktiviert · '+d.town_count+' Teilnehmer':'Teilnahme nicht aktiviert')+'</p><p>Noch keine offizielle Ortswertung.</p>';}
 }catch(e){if(n!==serial)return;const p=document.querySelector('#fb8-village')||document.querySelector('#main');const b=document.createElement('p');b.textContent='Statistik nicht verfügbar: '+e.message;p.append(b);}}
 return {draw};})();
