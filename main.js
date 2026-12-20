/* abertura: some depois de desenhar a logo */
if (document.documentElement.classList.contains('intro-on')){
  setTimeout(()=>{ document.documentElement.classList.remove('intro-on'); try{sessionStorage.setItem('japa-intro','1')}catch(e){} }, 3300);
}

/* Aberto agora? (horário de Brasília) */
const HORAS = {0:[9,22],1:[14,22],2:[9,22],3:[9,22],4:[9,23],5:[9,24],6:[9,24]};
const DIAS = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
(function status(){
  const now = new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));
  const d = now.getDay(), h = now.getHours() + now.getMinutes()/60;
  const [a,f] = HORAS[d];
  const el = document.getElementById('status'), dot = document.getElementById('status-dot');
  const fmt = x => x===24 ? 'meia-noite' : x+'h';
  if (h>=a && h<f){
    const falta = f-h;
    el.textContent = falta<1 ? `Aberto agora · fecha em ${Math.round(falta*60)} min` : `Aberto agora · hoje até ${fmt(f)}`;
    dot.classList.add('on');
  } else {
    let nd = h<a ? d : (d+1)%7;
    el.textContent = `Fechado agora · abre ${nd===d?'hoje':DIAS[nd]} às ${HORAS[nd][0]}h`;
  }
  document.querySelectorAll('.horas tr').forEach(tr=>{ if(tr.dataset.d.split(',').includes(String(d))) tr.classList.add('hoje'); });
})();

/* Monte o rolê */
const form = document.getElementById('role-form');
const list = document.getElementById('cupom-list');
const note = document.getElementById('cupom-note');
const btn = document.getElementById('cupom-btn');
const PERFIS = {
  churrasco:{nome:'churrasco', itens:(p,h)=>[
    ['Cerveja (latão)', Math.ceil(p*h*1.2/12)*12, 'un.'],
    ['Refri 2 L', Math.ceil(p/4), 'un.'],
    ['Água 1,5 L', Math.ceil(p/5), 'un.'],
    ['Gelo 5 kg', Math.ceil(p*h/18), 'sacos'],
    ['Carvão 5 kg', Math.ceil(p/6), 'sacos']]},
  resenha:{nome:'resenha em casa', itens:(p,h)=>[
    ['Cerveja (latão)', Math.ceil(p*h*1/12)*12, 'un.'],
    ['Destilado 1 L', Math.ceil(p/8), 'garrafas'],
    ['Energético', Math.ceil(p/3), 'un.'],
    ['Refri 2 L', Math.ceil(p/4), 'un.'],
    ['Gelo 5 kg', Math.ceil(p*h/20), 'sacos']]},
  jogo:{nome:'dia de jogo', itens:(p,h)=>[
    ['Cerveja (latão)', Math.ceil(p*h*1.4/12)*12, 'un.'],
    ['Refri 2 L', Math.ceil(p/5), 'un.'],
    ['Salgadinho', Math.ceil(p/3), 'pacotes'],
    ['Gelo 5 kg', Math.ceil(p*h/20), 'sacos']]},
  narguile:{nome:'narguile', itens:(p,h)=>[
    ['Essência', Math.max(1,Math.ceil(p*h/8)), 'pacotes'],
    ['Carvão de narguile', Math.max(1,Math.ceil(h/3)), 'caixas'],
    ['Energético', Math.ceil(p/2), 'un.'],
    ['Água 1,5 L', Math.ceil(p/3), 'un.'],
    ['Gelo 5 kg', Math.max(1,Math.ceil(p/8)), 'sacos']]}
};
let antes = {};
function calc(){
  const p = clamp(+form.pessoas.value||10,2,80), h = clamp(+form.horas.value||5,1,12);
  const t = PERFIS[form.tipo.value];
  const itens = t.itens(p,h);
  list.innerHTML = itens.map(([n,q,u])=>`<li class="${antes[n]!==q?'pop':''}"><span>${n}</span><b>${q} ${u}</b></li>`).join('');
  antes = Object.fromEntries(itens.map(([n,q])=>[n,q]));
  note.textContent = `Conta média para ${p} pessoas em ${h} ${h>1?'horas':'hora'}. Ajuste na conversa.`;
  const msg = `Oi, Japa! Vou fazer um ${t.nome} com ${p} pessoas, umas ${h}h. Queria:\n` + itens.map(([n,q,u])=>`• ${q} ${u} de ${n}`).join('\n') + `\nVocês entregam? Qual fica o total?`;
  btn.href = 'https://wa.me/5519993035097?text=' + encodeURIComponent(msg);
}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
form.addEventListener('input',calc);
form.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{
  const i = document.getElementById(b.dataset.for);
  i.value = clamp(+i.value + +b.dataset.step, +i.min, +i.max); calc();
}));
calc();

/* entradas ao rolar */
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>{
  const sib = [...el.parentElement.children].filter(c=>c.classList.contains('rv'));
  el.style.setProperty('--d', (sib.indexOf(el)*80)+'ms');
  io.observe(el);
});
