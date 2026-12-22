import {buildQuery} from './src/query.js';
const $=id=>document.getElementById(id);
const template=$('filters').firstElementChild.cloneNode(true);
$('add').addEventListener('click',()=>{
 const row=template.cloneNode(true);
 row.querySelector('[data-field="field"]').value='';
 row.querySelector('[data-field="value"]').value='';
 $('filters').append(row);
 row.querySelector('input').focus();
});
$('filters').addEventListener('click',e=>{
 if(e.target.matches('[data-remove]')){
  e.target.closest('fieldset').remove();
  $('add').focus();
 }
});
function readFilter(row){
 const get=key=>row.querySelector('[data-field="'+key+'"]').value;
 const field=get('field').trim();
 if(!field)return null;
 let value=get('value');const type=get('type');
 if(type==='number'){if(!value.trim())throw Error('Enter a number');value=Number(value);}
 if(type==='boolean'){if(!['true','false'].includes(value.trim().toLowerCase()))throw Error('Enter true or false');value=value.trim().toLowerCase()==='true';}
 if(type==='null')value=null;
 return {field,operator:get('operator'),value,type:type==='guid'?'guid':undefined};
}
$('form').addEventListener('submit',e=>{
 e.preventDefault();$('error').textContent='';
 try{
 const sort=$('sort').value.trim();
 $('output').textContent=buildQuery({table:$('table').value.trim(),select:$('select').value.split(',').map(x=>x.trim()).filter(Boolean),filters:[...$('filters').querySelectorAll('fieldset')].map(readFilter).filter(Boolean),orderBy:sort?[{field:sort,direction:$('direction').value}]:[],top:$('top').value});
 }catch(err){$('output').textContent='';$('error').textContent=err.message;}
});
$('copy').addEventListener('click',async()=>{try{if(!$('output').textContent)throw Error('Generate a query first');await navigator.clipboard.writeText($('output').textContent);$('error').textContent='Copied';}catch(err){$('error').textContent=err.message;}});
