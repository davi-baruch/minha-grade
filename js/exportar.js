import {DIAS,HORAS} from './dados.js';
import {$} from './dom.js';
import {turma} from './regras.js';
import {aulas,turnosUsados} from './ui/grade.js';

const linhas=()=>turnosUsados().map(h=>[h+'\n'+HORAS[h],...DIAS.map((_,j)=>aulas(h,j).map(a=>[a.o.d+' ('+turma(a.o)+')',a.prof,a.sala].join('\n')).join('\n'))]);

let downloads;
if(window.claude&&window.claude.use)window.claude.use('downloads').then(d=>downloads=d);
async function baixar(filename,data){
 try{
  if(downloads)await downloads.save({filename,data});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click()}
 }catch(e){$('msg').textContent='O arquivo não foi salvo. Tente exportar novamente.'}
}
$('pdf').onclick=()=>{
 try{
  const doc=new jspdf.jsPDF({orientation:'landscape'});
  doc.text('Grade 2027.1 - Engenharia de Computação',14,12);
  doc.autoTable({startY:17,head:[['Horário',...DIAS]],body:linhas(),theme:'grid',styles:{fontSize:6,cellPadding:1,valign:'middle',halign:'center'},headStyles:{fillColor:[15,107,64]}});
  baixar('grade-2027-1.pdf',doc.output('blob'));
 }catch(e){$('msg').textContent='Não foi possível gerar o PDF. Recarregue a página.'}
};
$('xls').onclick=()=>{
 try{
  const ws=XLSX.utils.aoa_to_sheet([['Horário',...DIAS],...linhas()]);
  ws['!cols']=[{wch:14},...DIAS.map(()=>({wch:36}))];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Grade');
  baixar('grade-2027-1.xlsx',new Blob([XLSX.write(wb,{type:'array',bookType:'xlsx'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
 }catch(e){$('msg').textContent='Não foi possível gerar o Excel. Recarregue a página.'}
};
