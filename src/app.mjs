import {compare} from './engine.mjs';
const $=id=>document.getElementById(id);
try {
const response=await fetch('./api/v1/fixtures.json');if(!response.ok)throw Error('Fixture load failed');const fixtures=await response.json();
for(const f of fixtures){const o=document.createElement('option');o.value=f.id;o.textContent=f.id;$('cases').append(o);}
let current;
function render(){const f=fixtures.find(x=>x.id===$('cases').value);const b=compare(f),e=compare(f,'editorial');current={fixture:f,baseline:b,editorial:e};$('question').textContent=f.question;$('baseline').textContent=b.response;$('editorial').textContent=e.response;$('report').replaceChildren();$('report').hidden=!$('audit').checked;const p=document.createElement('p');p.textContent=e.findings.join(' · ');$('report').append(p);['Scope fidelity','Agency recognition','Accountability fidelity'].forEach((name,i)=>{const label=document.createElement('p');label.textContent=name+': '+e.scores[i]+'% (illustrative)';const m=document.createElement('meter');m.max=100;m.value=e.scores[i];label.append(m);$('report').append(label);});}
$('cases').onchange=render;$('audit').onchange=render;$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(current,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='gaas-comparison.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};render();
}catch(e){$('status').textContent=e.message;}
