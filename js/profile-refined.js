/* V4 refinada: somente organização visual do perfil. */
(() => {
  const $=(s,root=document)=>root.querySelector(s);
  const profile=$('#profile-view'),main=$('#main-content');
  if(!profile||!main)return;
  const create=(tag,id,cls)=>{const n=document.createElement(tag);if(id)n.id=id;if(cls)n.className=cls;return n;};
  const button=(label,cls)=>{const b=create('button','',cls);b.type='button';b.textContent=label;return b;};
  const identity=$('.identity-panel',profile),vitals=$('.vitals-panel',profile),combat=$('.combat-panel:not(.reaction-panel)',profile);
  if(!identity||!vitals||!combat)return;
  const banner=create('div','folio-banner','folio-banner');
  identity.before(banner);banner.append(identity,vitals);profile.classList.add('v4-refined');
  const adjustment=button('Ajustes','folio-action folio-adjust-toggle');
  adjustment.setAttribute('aria-expanded','false');
  adjustment.addEventListener('click',()=>{const open=vitals.classList.toggle('folio-adjusting'); adjustment.setAttribute('aria-expanded',String(open));});
  $('.vitals-panel-head',vitals).append(adjustment);
  // Preserve quick adjustments, thresholds, and the advanced numeric controls.
  for(const card of vitals.querySelectorAll('.resource-card')){
    const row=create('div','','folio-resource-line');
    const adjust=$('.resource-adjuster',card), track=$('.resource-track',card);
    const header=$('.resource-card-head',card);
    row.append(header,$('[data-direction="-1"]',adjust),track,$('[data-direction="1"]',adjust));
    card.prepend(row);
  }
  const ribbon=create('div','folio-stat-ribbon','folio-stat-ribbon');
  const cards=Array.from(combat.querySelectorAll('.compact-combat-grid .combat-stat'));
  const grid=$('.compact-combat-grid',combat);
  const sources=['#defense-base-value','#initiative-value','#movement-value','#spell-dt-base','#ability-dt-base'];
  const short=['Defesa','Iniciativa','Deslocamento','DT Feitiçaria','DT Habilidades'];
  let active=-1;
  const controls=cards.map((card,i)=>{
    const b=button('','folio-stat-button'); const label=create('span','','folio-stat-label'); label.textContent=short[i];
    const value=create('strong','','folio-stat-value'); const tip=create('span','','folio-stat-chevron'); tip.textContent='⌄'; tip.setAttribute('aria-hidden','true');
    let zoneLabel,gradeLabel;
    if(i===0){value.classList.add('folio-stat-phrase');zoneLabel=create('span','','folio-stat-zone');gradeLabel=create('span','','folio-stat-margin');value.append(zoneLabel,gradeLabel);}
    b.append(label,value,tip); b.setAttribute('aria-expanded','false');
    card.id='folio-stat-'+i; b.setAttribute('aria-controls',card.id); ribbon.append(b);
    b.addEventListener('click',()=>setStat(active===i?-1:i));
    return {b,value,zoneLabel,gradeLabel,source:$(sources[i])};
  });
  function setStat(index){active=index; grid.hidden=index<0; cards.forEach((card,i)=>{card.hidden=i!==index;controls[i].b.setAttribute('aria-expanded',String(i===index));});}
  function refreshStats(){for(const {value,source,zoneLabel,gradeLabel} of controls){
    if(zoneLabel&&gradeLabel){
      const zone=$('#defense-zone'),margin=$('#defense-margin');
      const nextZone=zone?.selectedOptions[0]?.textContent||'—',nextGrade=margin?.selectedOptions[0]?.textContent||'—';
      if(zoneLabel.textContent!==nextZone)zoneLabel.textContent=nextZone;
      if(gradeLabel.textContent!==nextGrade)gradeLabel.textContent=nextGrade;
      zoneLabel.dataset.zone=zone?.value||'';gradeLabel.dataset.grade=margin?.value||'';
      continue;
    }
    if(!source)continue;const raw=source.tagName==='INPUT'?source.value:source.textContent;const m=raw.match(/-?\d+/);const next=m?m[0]:'—';if(value.textContent!==next)value.textContent=next;
  }}
  grid.before(ribbon); setStat(-1); refreshStats();
  const observer=new MutationObserver(refreshStats);
  controls.forEach(({source})=>{if(source)observer.observe(source,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['value']});});
  main.addEventListener('input',()=>queueMicrotask(refreshStats)); main.addEventListener('change',()=>queueMicrotask(refreshStats));
  window.addEventListener('abyss:sheet-changed',refreshStats);

  window.addEventListener('abyss:view-changed',refreshStats);
})();
