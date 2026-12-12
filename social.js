/* Live social views; existing card and podium styles are reused. */
const FBSocial=(()=>{
 const rpc=(n,a={})=>FB7Request(n,a);
 const routes=['friends','ranking','rivals'];
 let tab=new URLSearchParams(location.search).has('invite')?'search':'list', serial=0, rankMode='elo';
 const route=()=>location.hash.slice(1);
 const panel=()=>document.querySelector('#fb-social');
 const view=()=>'<section id="fb-social" aria-live="polite">Daten werden geladen …</section>';
 const btn=(id,action,label)=>`<button data-fbs-id="${esc(id)}" data-fbs-action="${action}">${label}</button>`;
 const card=(p,actions)=>personCard({id:esc(p.player_id),nick:p.nickname,level:Number(p.level),title:FarmRules.progress(FarmRules.threshold(Number(p.level))).title},`<div class="fb9-actions">${actions}${p.player_id!==profile.id?window.FB13?.reportButton(p.player_id)||'':''}</div>`);
 const tabs=()=>`<div class="tabs">${[['list','Meine Freunde'],['search','Freunde finden'],['requests','Anfragen'],['invite','Freunde einladen']].map(([k,t])=>`<button data-fbs-tab="${k}" class="${tab===k?'selected':''}">${t}</button>`).join('')}</div>`;
 async function draw(query=''){
  const el=panel(), r=route(), n=++serial, uid=profile.uid;
  if(!el||fbGuest||!routes.includes(r))return;
  try{
   let html='';
   if(r==='ranking'){
    const rows=await rpc(rankMode==='xp'?'fb_xp_rankings':'fb_rankings');
    const podium=[2,1,3].map(place=>{const p=rows.find(x=>Number(x.place)===place);return p?`<div class="podiumplayer p${place}"><div class="face">${avatar(p.player_id===profile.id?profile.photo:'')}</div><strong>${esc(p.nickname)}</strong><span>${Number(p.rating).toLocaleString('de-DE')} ${rankMode==='xp'?'XP':'Elo'}</span><div class="step"><svg viewBox="0 0 80 65" role="img" aria-label="Platz ${place}"><text x="40" y="49" text-anchor="middle">${place}</text></svg></div></div>`:`<div class="podiumplayer p${place}"><div class="face">${avatar()}</div><strong>Noch frei</strong><span>—</span><div class="step"><svg viewBox="0 0 80 65"><text x="40" y="49" text-anchor="middle">${place}</text></svg></div></div>`}).join('');
    html=`<div class="tabs"><button data-rank-mode="elo" class="${rankMode==='elo'?'selected':''}">Spielstärke<small>Elo-Wertung</small></button><button data-rank-mode="xp" class="${rankMode==='xp'?'selected':''}">Erfahrung<small>Erfahrungspunkte (XP)</small></button></div><div class="podium">${podium}</div><div class="rankrows">${rows.map(p=>`<div class="rankrow ${p.player_id===profile.id?'mine':''}"><b>#${Number(p.place)}</b><div class="face">${avatar(p.player_id===profile.id?profile.photo:'')}</div><span>${esc(p.nickname)}${p.player_id===profile.id?' · Du':''}</span><strong>${Number(p.rating).toLocaleString('de-DE')}</strong>${p.player_id!==profile.id?window.FB13?.reportButton(p.player_id)||'':''}</div>`).join('')}</div>`;
   }else if(r==='rivals'){
    const rows=await rpc('fb_rival_list');html=rows.map(p=>card(p,btn(p.id,'unrival','Entfernen'))).join('')||'<p>Noch keine Rivalen. Über die Spielersuche kannst du Rivalen hinzufügen.</p>';html+='<button data-go="friends">Spieler finden</button>';
   }else{
    const rows=await rpc('fb_social_list');html=tabs();
    if(tab==='list')html+=rows.filter(p=>p.accepted).map(p=>card(p,btn(p.id,'duel','Duell')+btn(p.id,'rival','Rivale')+btn(p.id,'remove','Entfernen'))).join('')||'<p>Noch keine Freunde.</p>';
    if(tab==='requests')html+=rows.filter(p=>!p.accepted).map(p=>card(p,(p.incoming?btn(p.id,'accept','Annehmen'):'<small>Gesendet</small>')+btn(p.id,'remove',p.incoming?'Ablehnen':'Stornieren'))).join('')||'<p>Keine offenen Anfragen.</p>';
    if(tab==='invite')html+=`<div class="card fb10-invite"><h2>Gemeinsam FarmBattle spielen</h2><p>Teile deine Einladung mit Freunden.</p><div class="fb10-invite-actions"><button class="primary" data-fb9-share>Einladung teilen</button><button data-fb9-copy>Einladungslink kopieren</button></div><details><summary>Einladungslink anzeigen</summary><input readonly aria-label="Einladungslink" value="${esc(FB9.link())}"></details><div class="fb10-id"><span>Deine Spieler-ID<br><strong>${esc(profile.id)}</strong></span><button data-fb10-id> Kopieren </button></div><p role="status" id="fb9-share-status"></p></div>`;
    if(tab==='search'){query=query||FB9.invited();
     html+=`<form id="fbs-search"><input name="q" required minlength="3" maxlength="100" placeholder="Nickname, Spieler-ID oder Ort" value="${esc(query)}"><button>Suchen</button></form>`;
     if(query){const found=await rpc('fb_player_search',{p_query:query});html+=found.map(p=>card(p,(rows.some(x=>x.id===p.id)?'<small>Bereits verbunden oder angefragt</small>':btn(p.id,'request','Hinzufügen'))+btn(p.id,'rival','Rivale'))).join('')||'<p>Kein Spieler gefunden.</p>';}
    }
   }
   if(n===serial&&panel()===el&&route()===r&&profile.uid===uid&&!fbGuest)el.innerHTML=html;
  }catch(e){if(n===serial&&panel()===el){el.textContent='Daten konnten nicht geladen werden: '+e.message;const b=document.createElement('button');b.textContent='Erneut versuchen';b.onclick=()=>draw();el.append(b);}}
 }
 document.addEventListener('click',async e=>{const r=e.target.closest('[data-rank-mode]');if(r&&panel()){rankMode=r.dataset.rankMode;draw();return;}const b=e.target.closest('[data-fbs-tab],[data-fbs-action]');if(!b||!panel()||fbGuest)return;if(b.dataset.fbsTab){tab=b.dataset.fbsTab;draw();return;}b.disabled=true;try{if(b.dataset.fbsAction==='remove'&&!confirm('Verbindung wirklich entfernen?')){b.disabled=false;return;}if(b.dataset.fbsAction==='duel'){await rpc('fb_duel_invite',{p_target:b.dataset.fbsId});location.hash='duels';return;}await rpc('fb_friend_action',{p_target:b.dataset.fbsId,p_action:b.dataset.fbsAction});await draw();}catch(err){b.disabled=false;const p=document.createElement('p');p.textContent=err.message;panel()?.append(p);}});
 document.addEventListener('submit',e=>{if(e.target.id!=='fbs-search')return;e.preventDefault();draw(new FormData(e.target).get('q').trim());});
 return {view,draw};
})();
