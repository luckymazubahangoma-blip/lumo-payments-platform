document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.primary-nav');
  if(toggle&&nav){
    const close=()=>{toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');nav.classList.remove('open')};
    toggle.addEventListener('click',()=>{
      const opening=toggle.getAttribute('aria-expanded')!=='true';
      toggle.setAttribute('aria-expanded',String(opening));
      toggle.setAttribute('aria-label',opening?'Close navigation':'Open navigation');
      nav.classList.toggle('open',opening);
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('click',e=>{if(toggle.getAttribute('aria-expanded')==='true'&&!nav.contains(e.target)&&!toggle.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus()}});
    window.addEventListener('resize',()=>{if(window.innerWidth>760)close()});
  }
  const reveal=document.querySelectorAll('.reveal');
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
    reveal.forEach(el=>observer.observe(el));
  }else reveal.forEach(el=>el.classList.add('visible'));
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const pricing=document.querySelector('[data-volume]');
  if(pricing){
    const output=document.querySelector('[data-fees]');
    const keep=document.querySelector('[data-keep]');
    const rate=document.querySelector('[data-rate]');
    const update=()=>{const v=Number(pricing.value),fees=v*(.6*.015+.3*.029+.1*.008)+v*.3*.30;output.textContent='$'+Math.round(fees).toLocaleString();keep.textContent='$'+Math.round(v-fees).toLocaleString();rate.textContent=(fees/v*100).toFixed(2)+'%';document.querySelector('[data-volume-label]').textContent='$'+v.toLocaleString()};
    pricing.addEventListener('input',update);update();
  }
  document.querySelectorAll('[data-method]').forEach(tab=>tab.addEventListener('click',()=>{
    document.querySelectorAll('[data-method]').forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));
    const method=tab.dataset.method;
    document.querySelectorAll('[data-payment-field]').forEach(field=>field.hidden=field.dataset.paymentField!==method);
    const label=document.querySelector('[data-pay-label]');if(label)label.textContent='Pay $48.00 with '+tab.textContent;
  }));
  const checkout=document.querySelector('[data-checkout-form]');
  if(checkout)checkout.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('[data-checkout-status]');status.textContent='Demo only: your test payment request has been simulated. No money moves.';});
  document.querySelectorAll('[data-demo-action]').forEach(btn=>btn.addEventListener('click',()=>{const status=document.querySelector('[data-demo-status]');if(status)status.textContent='Demo interaction complete. This concept does not connect to a live payment service.'}));
});