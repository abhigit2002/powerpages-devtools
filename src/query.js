const NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
const OPS = new Set(['eq','ne','gt','ge','lt','le']);
export function assertName(value, field='name') {
 if(typeof value !== 'string' || !NAME.test(value)) throw new TypeError(field+' must be a Dataverse logical name');
 return value;
}
export function odataLiteral(value) {
 if(value===null) return 'null';
 if(typeof value==='boolean'||(typeof value==='number'&&Number.isFinite(value))) return String(value);
 if(typeof value!=='string') throw new TypeError('Invalid filter value');
 return "'"+value.replaceAll("'","''")+"'";
}
export function buildQuery({table,select=[],filters=[],top}={}) {
 assertName(table,'table');
 if(!Array.isArray(select)||!Array.isArray(filters)) throw new TypeError('select and filters must be arrays');
 const params=new URLSearchParams();
 if(select.length) params.set('$select',select.map(x=>assertName(x)).join(','));
 if(filters.length) params.set('$filter',filters.map(({field,operator,value})=>{
 assertName(field); if(!OPS.has(operator)) throw new TypeError('Unsupported operator');
 return [field,operator,odataLiteral(value)].join(' ');
 }).join(' and '));
 if(top!==undefined&&top!==null&&top!==''){const n=Number(top);if(!Number.isSafeInteger(n)||n<1||n>5000) throw new RangeError('Invalid top');params.set('$top',String(n));}
 const encoded=params.toString().replaceAll('+','%20');
 return '/_api/'+table+(encoded?'?'+encoded:'');
}
