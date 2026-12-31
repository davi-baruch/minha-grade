import './ui/grade.js';
import './exportar.js';
import {$} from './dom.js';
import {matriz} from './ui/matriz.js';

function vista(){
 const m=location.hash=='#matriz';
 $('grade').hidden=m;$('vmatriz').hidden=!m;
 $('nav-grade').className=m?'':'go';$('nav-matriz').className=m?'go':'';
 if(m)matriz();
}
$('nav-grade').onclick=()=>{location.hash='grade';vista()};
$('nav-matriz').onclick=()=>{location.hash='matriz';vista()};
addEventListener('hashchange',vista);
vista();
