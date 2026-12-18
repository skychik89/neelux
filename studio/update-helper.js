(()=>{
 if(!('serviceWorker'in navigator))return;
 const sw=navigator.serviceWorker;
 let previous=sw.controller,requested=false,box,changed=false;
 const show=reg=>{
  if(box||(!reg.waiting&&!changed)||!previous)return;
  box=document.createElement('dialog');box.className='nx-update-gate';box.setAttribute('aria-labelledby','nx-update-title');
  box.innerHTML='<div class="ng-symbol" aria-hidden="true">↓</div><div class="ng-brand">NEELUX STUDIO</div><h2 id="nx-update-title">Обновите Studio</h2><p>Новая версия готова. Чтобы продолжить работу, обновите приложение.</p><p class="ng-note" role="status">Страница перезагрузится. Сохранённые данные останутся в базе. Несохранённые изменения могут пропасть.</p><button class="ng-go" type="button">Обновить</button>';
  const apply=box.querySelector('button');
  apply.onclick=()=>{
   if(!confirm('Обновить Studio? Несохранённые изменения и черновики на этом экране будут закрыты.'))return;
   window.NeeluxConfirmReload?.();
   requested=true;apply.disabled=true;
   const retry=()=>{requested=false;apply.disabled=false;box.querySelector('.ng-note').textContent='Если версия не сменилась, закройте все окна Studio и откройте приложение снова.'};
   setTimeout(retry,9000);
   if(changed||!reg.waiting)location.reload();
   else try{reg.waiting.postMessage({type:'ACTIVATE_UPDATE'})}catch{retry()}
  };
  box.addEventListener('cancel',e=>e.preventDefault());
  box.addEventListener('close',()=>{if(!box.open)box.showModal()});
  document.body.append(box);box.showModal();
 };
 sw.addEventListener('controllerchange',()=>{
  if(!previous){previous=sw.controller;return}
  if(!sw.controller||previous===sw.controller)return;
  changed=true;if(requested)location.reload();else sw.ready.then(show);
 });
 sw.ready.then(reg=>{
  const watch=worker=>worker?.addEventListener('statechange',()=>{if(worker.state==='installed')setTimeout(()=>show(reg),0)});
  watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
  let last=0;
  const check=()=>{show(reg);if(navigator.onLine&&Date.now()-last>60000){last=Date.now();reg.update().catch(()=>{})}};
  check();window.addEventListener('online',check);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
  setInterval(()=>{if(!document.hidden)check()},900000);
 }).catch(()=>{});
})();
