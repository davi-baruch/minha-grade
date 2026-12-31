import {DB,MAT} from '../dados.js';
import {$,el} from '../dom.js';
import {turma,faixas,porCod,abre,cadeia} from '../regras.js';

let foco=0;
export function matriz(){
 const G=$('mgrid');G.textContent='';
 const pre=foco?cadeia(foco,c=>porCod(c)[3]):new Set(),pos=foco?cadeia(foco,abre):new Set();
 for(let p=1;p<=10;p++){
  const col=el('div','',G);el('h2',p+'º período',col);
  MAT.filter(m=>Math.floor(m[0]/10)==p).forEach(m=>{
   const b=el('button',m[1],col);el('small',m[0]+' · '+m[2]+'h',b);
   if(foco)b.className=m[0]==foco?'foco':pre.has(m[0])?'pre':pos.has(m[0])?'pos':'fora';
   b.setAttribute('aria-pressed',m[0]==foco);
   b.onclick=()=>{foco=foco==m[0]?0:m[0];matriz();const n=[...G.querySelectorAll('button')].find(x=>x.getAttribute('aria-pressed')=='true');if(n)n.focus({preventScroll:true})};
  });
  if(p>8)el('p',p==9?'+ Optativa 1':'+ Optativas 2 e 3',col);
 }
 const I=$('info');I.textContent='';
 if(!foco){el('p','Clique em uma disciplina para ver os pré-requisitos e o que ela libera.',I);return}
 const m=porCod(foco);
 el('h2',m[1],I);el('p',Math.floor(foco/10)+'º período · código '+foco+' · '+m[2]+' horas',I);
 const lista=(titulo,cods)=>{el('strong',titulo,I);el('p',cods.length?cods.map(c=>porCod(c)[1]).join(', '):'Nenhuma',I)};
 lista('Pré-requisitos diretos',m[3]);
 lista('Precisa ter cursado antes (indiretos)',[...pre].filter(c=>!m[3].includes(c)).sort((a,b)=>a-b));
 lista('Libera diretamente',abre(foco));
 lista('Abre caminho depois',[...pos].filter(c=>!abre(foco).includes(c)).sort((a,b)=>a-b));
 el('strong','Turmas em 2027.1',I);
 const ofs=DB.o.filter(o=>o.d==m[4]);
 if(!ofs.length)el('p','Sem horário publicado',I);
 ofs.forEach(o=>el('p',turma(o)+' ('+[...new Set(o.h.map(h=>h[2]))].join(', ')+'): '+faixas(o).join('; '),I));
}
