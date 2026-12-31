import {DB,HORAS,DIAS} from '../dados.js';
import {$,el} from '../dom.js';
import {id,turma,cor,faixas,conflitos} from '../regras.js';
import {carregar,gravar} from '../persistencia.js';

let {sel,per}=carregar(k=>DB.o.some(o=>id(o)==k));
const salvar=()=>gravar(sel,per);
const escolhidas=()=>DB.o.filter(o=>sel.includes(id(o)));
export const aulas=(hora,dia)=>escolhidas().flatMap(o=>o.h.filter(h=>h[0]==hora&&h[1]==dia).map(h=>({o,prof:h[2],sala:h[3]})));
export const turnosUsados=()=>Object.keys(HORAS).filter(h=>h[0]!='N'||escolhidas().some(o=>o.h.some(x=>x[0][0]=='N')));

function alternar(o){
 $('msg').textContent='';
 if(sel.includes(id(o)))sel=sel.filter(k=>k!=id(o));
 else{
  const outras=escolhidas().filter(x=>x.d!=o.d);
  const choque=conflitos(o,outras);
  if(choque.length){$('msg').textContent='Choque de horário: '+o.d+' ('+turma(o)+') bate com '+choque.map(x=>x.d).join(', ')+'. Remova a outra ou escolha outra turma.';return}
  sel=[...outras.map(id),id(o)];
 }
 salvar();desenhar();
}
const abertas=new Set();
function desenhar(){
 const L=$('lista');L.textContent='';
 const nomes=Object.keys(DB.m).filter(n=>DB.m[n][0]==per);
 if(per=='Outras')nomes.push(...new Set(DB.o.filter(o=>!DB.m[o.d]).map(o=>o.d)));
 nomes.forEach(n=>{
  const d=el('details','',L);d.className='d';d.open=abertas.has(n);
  d.ontoggle=()=>d.open?abertas.add(n):abertas.delete(n);
  const ofs=DB.o.filter(o=>o.d==n),marcada=ofs.find(o=>sel.includes(id(o)));
  el('summary',n+(marcada?' ✓':''),d);
  if(!ofs.length){el('p','Sem horário publicado em 2027.1',d);return}
  ofs.forEach(o=>{
   const box=el('div','',d),on=sel.includes(id(o));box.className='turma';
   el('strong',turma(o),box);
   const ul=el('ul','',box);
   faixas(o).forEach(x=>el('li',x,ul));
   const b=el('button',on?'Remover da grade':'Adicionar à grade',box);if(!on)b.className='go';b.onclick=()=>alternar(o);
  });
 });
 const t=$('t');t.textContent='';
 const top=el('tr','',t);['Horário',...DIAS].forEach(x=>el('th',x,top));
 turnosUsados().forEach(h=>{
  const tr=el('tr','',t),th=el('th',h,tr);el('small',HORAS[h],th);
  DIAS.forEach((_,j)=>{const td=el('td','',tr);aulas(h,j).forEach(a=>{
   const c=el('div','',td);c.className='a';c.style.setProperty('--c',cor(a.o.d));
   el('b',a.o.d+(a.o.t=='U'?'':' - '+a.o.t),c);el('span',a.prof,c);el('span',a.sala,c);
  })});
 });
 $('total').textContent=sel.length+' cadeira(s) · '+escolhidas().reduce((s,o)=>s+o.h.length,0)+' aulas por semana';
 $('pdf').disabled=$('xls').disabled=!sel.length;
}
[...Array(10)].map((_,i)=>[String(i+1),(i+1)+'º período']).concat([['Op','Optativas'],['Outras','Outras ofertas']]).forEach(([v,n])=>el('option',n,$('per')).value=v);
$('per').value=per;$('per').onchange=()=>{per=$('per').value;salvar();desenhar()};
$('limpar').onclick=()=>{
 const b=$('limpar');
 if(b.dataset.ok){sel=[];salvar();desenhar();b.textContent='Limpar';delete b.dataset.ok;return}
 b.dataset.ok=1;b.textContent='Confirmar limpeza';setTimeout(()=>{b.textContent='Limpar';delete b.dataset.ok},3000);
};
desenhar();
