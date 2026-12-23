(()=>{
 const main=document.getElementById('main-content'), profile=document.getElementById('profile-view'), skills=document.getElementById('skills-view');
 const get=s=>main.querySelector(s);
 const views=[...main.querySelectorAll(':scope > [data-view]')];
 const reaction=get('.reaction-panel'),echo=get('#echo-panel');
 const bar=document.createElement('nav'),combat=document.createElement('div');
 combat.id='mesa-combat';combat.hidden=true;
 bar.className='mesa-nav';bar.setAttribute('aria-label','Navegação da ficha');
 const tabs=document.createElement('div');tabs.className='mesa-tabs';bar.append(tabs);
 main.prepend(bar);main.append(combat);
 const panes={profile:'Ficha',skills:'Perícias',combat:'Combate',abilities:'Habilidades',inventory:'Inventário',notes:'Notas',shop:'Loja'};
 let compact=true,current='combat',right='combat',left='profile',size;
 try{compact=localStorage.getItem('abyss-layout')!=='expanded'}catch{}
 function button(label,fn,parent){
   const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);parent.append(b);return b;
 }
 const links={};
 for(const [key,name] of Object.entries(panes)){
   links[key]=button(name,()=>go(key),tabs);
   links[key].setAttribute('aria-controls',key==='combat'?combat.id:views.find(v=>v.dataset.view===key).id);
 }
 function go(key){
   if(key==='combat'){current=right='combat';changeView('profile')}
   else document.querySelector('[data-view-target="'+key+'"]').click();
 }
 const mode=button('',()=>{
   compact=!compact;
   try{localStorage.setItem('abyss-layout',compact?'compact':'expanded')}catch{}
   const target=current==='combat'?'profile':current;
   layout();changeView(target);
   if(!compact&&current==='combat')reaction.scrollIntoView({block:'start'});
 },bar);
 mode.className='mesa-mode';
 function fold(card,header,extra=false){
   const head=card.querySelector(header);if(!head)return;
   const toggle=button('',()=>{card.classList.toggle('mesa-open');update()},head);
   toggle.className='mesa-fold';
   function update(){
     const open=card.classList.contains('mesa-open');
     toggle.textContent=open?'Recolher':extra?'Ajustar':'Resolver';
     toggle.setAttribute('aria-expanded',String(open));
     toggle.setAttribute('aria-label',toggle.textContent+' '+head.querySelector('h3').textContent);
   }
   card.classList.add('mesa-foldable');update();
 }
 profile.querySelectorAll('.compact-combat-grid .combat-stat').forEach(c=>fold(c,'.combat-stat-head',true));
 reaction.querySelectorAll('.combat-stat').forEach(c=>fold(c,'.combat-stat-head'));
 const movement=get('#movement-value'),movementLabel=get('#movement-base-value');
 const preview=document.createElement('output');preview.className='mesa-distance';movementLabel.after(preview);
 function sync(){preview.textContent=movement.value+' Q'}
 movement.addEventListener('input',sync);window.addEventListener('abyss:sheet-changed',sync);sync();
 const pos=new Map();
 function paint(){
   if(!compact)return;
   const show=size===3?['profile','skills',right]:size===2?[left,right]:[current];
   for(const v of [...views,combat]){
     const k=v===combat?'combat':v.dataset.view;
     const was=v.hidden;v.hidden=!show.includes(k);v.classList.remove('is-entering');
     if(!v.hidden&&was)v.scrollTop=pos.get(k)||0;
   }
   for(const [k,b] of Object.entries(links)){
     b.hidden=size===3&&['profile','skills'].includes(k);
     b.setAttribute('aria-pressed',String(show.includes(k)));
   }
   sync();
 }
 function layout(){
   document.body.classList.toggle('mesa-active',compact);
   size=main.clientWidth>=1030?3:main.clientWidth>=705?2:1;
   main.dataset.columns=size;
   mode.textContent=compact?'Expandir ficha':'Modo compacto';
   tabs.hidden=!compact;
   if(compact){if(reaction.parentNode!==combat)combat.append(reaction,echo);paint()}
   else{profile.append(reaction,echo);combat.hidden=true}
 }
 for(const v of [...views,combat])v.addEventListener('scroll',()=>{if(!v.hidden&&compact)pos.set(v.dataset.view||'combat',v.scrollTop)});
 window.addEventListener('abyss:view-changed',e=>{
   const k=e.detail.view;current=k;
   if(k==='skills'||k==='profile'){left=k;if(k==='profile'&&size===3)right='combat'}
   else right=k;
   paint();
 });
 links.combat.addEventListener('click',()=>{current=right='combat';paint()});
 window.addEventListener('resize',()=>{if(compact)layout()});
 layout();
})();
