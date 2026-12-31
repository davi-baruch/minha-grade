const [{DB,HORAS},MAT]=await Promise.all(['dados/horarios.json','dados/matriz.json'].map(u=>fetch(u).then(r=>r.json())));
const DIAS=['Segunda','Terça','Quarta','Quinta','Sexta'];
export {DB,HORAS,MAT,DIAS};
