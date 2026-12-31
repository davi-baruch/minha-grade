export function carregar(existe){
 let sel=[],per='1';
 try{const s=JSON.parse(localStorage.getItem('gradeEC'));sel=s.sel.filter(existe);per=s.per}catch(e){}
 return {sel,per};
}
export const gravar=(sel,per)=>{try{localStorage.setItem('gradeEC',JSON.stringify({sel,per}))}catch(e){}};
