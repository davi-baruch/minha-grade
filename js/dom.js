export const $=i=>document.getElementById(i);
export const el=(tag,txt,pai)=>{const e=document.createElement(tag);e.textContent=txt;pai.append(e);return e};
