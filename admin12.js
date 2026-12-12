(()=>{
let uid,allowed=false,serial=0;
const original=render;
screens.admin=['Administration',()=>'<section id="admin12" class="card editform">Berechtigung wird geprüft …</section>'];
const profileOriginal=screens.profile[1];
screens.profile[1]=()=>profileOriginal()+(allowed&&uid===profile.uid?'<button class="primary" data-go="admin">Administration</button>':'');
async function draw(query=''){
 const el=document.querySelector('#admin12');if(!el)return;const n=++serial;
 try{const d=await FB7Request('fb_admin12',{p_target:query});if(n!==serial||!el.isConnected)return;
 el.innerHTML=`<h2>Nutzerverwaltung</h2><p>${Number(d.count)} Profile · maximal 100 Treffer</p><form id="adminSearch12"><input name="q" placeholder="Nickname, ID oder E-Mail"><button class="primary">Suchen</button></form>`+d.users.map(u=>`<div class="card"><strong>${esc(u.nickname)}</strong><p>${esc(u.player_id)} · ${esc(u.email||'')}</p><p>${u.banned_until?'Sperrdatum: '+esc(u.banned_until):'Keine Sperre'}</p><div class="fb9-actions"><button data-admin12="ban" data-target="${esc(u.id)}">Sperren</button><button data-admin12="unban" data-target="${esc(u.id)}">Entsperren</button></div></div>`).join('')+`<h2>E-Mail-Sperrliste</h2><form id="adminEmail12"><input type="email" name="email" required placeholder="E-Mail-Adresse"><button class="primary">Adresse sperren</button></form>`+d.blocks.map(b=>`<div class="card"><p>${esc(b.email)} · ${esc(b.reason)}</p><button data-admin12="email_unban" data-target="${esc(b.email)}">Freigeben</button></div>`).join('')+'<h2>Administrationsprotokoll</h2>'+d.log.map(l=>`<p>${esc(l.created)} · ${esc(l.action)} · ${esc(l.target)} · ${esc(l.reason)}</p>`).join('');
 }catch(e){el.textContent='Administration nicht verfügbar: '+e.message;}
}
async function action(a,t){const reason=prompt('Begründung der Maßnahme:');if(!reason||reason.trim().length<3)return;let days=0;if(a==='ban'){const v=prompt('Sperrdauer in Tagen (0 = dauerhaft)','7');if(v===null||!/^\d+$/.test(v))return;days=Number(v);if(days>3650)return;}if(!confirm('Maßnahme wirklich durchführen?'))return;try{await FB7Request('fb_admin12',{p_action:a,p_target:t,p_reason:reason,p_days:days});await draw();}catch(e){alert(e.message);}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-admin12]');if(b)action(b.dataset.admin12,b.dataset.target);});
document.addEventListener('submit',e=>{if(e.target.id==='adminSearch12'){e.preventDefault();draw(new FormData(e.target).get('q'));}if(e.target.id==='adminEmail12'){e.preventDefault();action('email_ban',new FormData(e.target).get('email'));}});
render=function(){original();if(!fbReady||fbGuest){uid=null;allowed=false;return;}if(uid!==profile.uid){uid=profile.uid;allowed=false;const current=uid;FB7Request('fb_is_admin12').then(v=>{if(uid===current){allowed=v===true;if(allowed&&location.hash==='#profile')original();}}).catch(()=>{});}if(location.hash==='#admin')draw();};
if(fbReady)render();
})();
