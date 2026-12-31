import {HORAS,MAT,DIAS} from './dados.js';

export const id=o=>o.d+'|'+o.t;
export const turma=o=>o.t=='U'?'Turma única':'Turma '+o.t;
export const cor=n=>[...n].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,0);
// junta aulas seguidas do mesmo dia em uma faixa; o intervalo não quebra a faixa
export function faixas(o){
 const ordem=Object.keys(HORAS);
 return DIAS.flatMap((dia,j)=>{
  const g=[];
  o.h.filter(h=>h[1]==j).map(h=>h[0]).sort((a,b)=>ordem.indexOf(a)-ordem.indexOf(b)).forEach(c=>{
   const u=g[g.length-1];
   if(u&&ordem.indexOf(c)==ordem.indexOf(u[u.length-1])+1&&c[0]==u[0][0])u.push(c);else g.push([c]);
  });
  return g.map(u=>dia+': '+HORAS[u[0]].split('–')[0]+' às '+HORAS[u[u.length-1]].split('–')[1]+' ('+u.length+(u.length>1?' aulas)':' aula)'));
 });
}
export const porCod=c=>MAT.find(m=>m[0]==c);
export const abre=c=>MAT.filter(m=>m[3].includes(c)).map(m=>m[0]);
// percorre o grafo até o fim, visitando cada disciplina uma vez
export function cadeia(c,prox,visto=new Set()){prox(c).forEach(x=>{if(!visto.has(x)){visto.add(x);cadeia(x,prox,visto)}});return visto}
export const conflitos=(o,outras)=>outras.filter(x=>x.h.some(a=>o.h.some(b=>a[0]==b[0]&&a[1]==b[1])));
