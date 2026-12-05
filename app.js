// Self-contained client-side tool: no accounts, analytics or third-party dependencies.
function calculate(){ const v={};
const el_contacts=document.getElementById('contacts'); if(el_contacts.value.trim()==='') throw new Error('Enter contacts desired.'); v.contacts=Number(el_contacts.value);if(!Number.isFinite(v.contacts)) throw new Error('Enter a valid number for contacts desired.');
const el_weeks=document.getElementById('weeks'); if(el_weeks.value.trim()==='') throw new Error('Enter weeks planned.'); v.weeks=Number(el_weeks.value);if(!Number.isFinite(v.weeks)) throw new Error('Enter a valid number for weeks planned.');
const result=(Math.ceil(v.contacts/v.weeks));
return result;
}
const resultEl=document.getElementById('result');
const errorEl=document.getElementById('error');
function render(){ try{ const r=calculate(); if(typeof r==='number'&&!Number.isFinite(r))throw new Error('Result undefined for these inputs. Check for division by zero or unsupported values.');const format=window.APP_UNIT;let display=typeof r==='number'? new Intl.NumberFormat('en-NG',{maximumFractionDigits:3}).format(r):String(r);if(typeof r==='number') {if(format==='percent')display+=' %';else if(format==='hours')display+=' hours';else if(format==='days')display+=' days';else if(format==='months')display+=' months';else if(format==='minutes')display+=' min';else if(format==='seconds')display+=' sec';else if(format==='pixels')display+=' px';else if(format==='integer')display=String(Math.round(r));else if(format==='rem')display+=' rem';else if(format==='currency')display=''+display;}resultEl.textContent=display||'(empty)'; errorEl.textContent='';}catch(err){resultEl.textContent='—';errorEl.textContent=err.message;}}
document.getElementById('calculate').addEventListener('click',render);
document.getElementById('reset').addEventListener('click',()=>{document.querySelectorAll('input,textarea').forEach(e=>e.value='');resultEl.textContent='—';errorEl.textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(resultEl.textContent)}catch(e){errorEl.textContent='Clipboard unavailable; select the result manually.'}});
document.querySelectorAll('input,textarea').forEach(e=>e.addEventListener('input',render));
render();
