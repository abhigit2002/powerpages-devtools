const NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
const OPS = new Set(['eq','ne','gt','ge','lt','le']);
export function assertName(value, field='name') {
 if(typeof value !== 'string' || !NAME.test(value)) throw new TypeError(field+' must be a Dataverse logical name');
 return value;
}
export function odataLiteral(value, type) {
 if(type==='guid') {
  if(typeof value!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) throw new TypeError('Invalid GUID');
  return value.toLowerCase();
 }
 if(type!==undefined) throw new TypeError('Unsupported literal type');
 if(value===null) return 'null';
 if(typeof value==='boolean'||(typeof value==='number'&&Number.isFinite(value))) return String(value);
 if(typeof value!=='string') throw new TypeError('Invalid filter value');
 return "'"+value.replaceAll("'","''")+"'";
}
export function buildQuery({table,select=[],filters=[],top,orderBy=[]}={}) {
 assertName(table,'table');
 if(!Array.isArray(select)||!Array.isArray(filters)) throw new TypeError('select and filters must be arrays');
 const params=new URLSearchParams();
 if(select.length) params.set('$select',select.map(x=>assertName(x)).join(','));
 if(filters.length) params.set('$filter',filters.map(({field,operator,value,type})=>{
 assertName(field); if(!OPS.has(operator)) throw new TypeError('Unsupported operator');
 return [field,operator,odataLiteral(value,type)].join(' ');
 }).join(' and '));
 if(!Array.isArray(orderBy)) throw new TypeError('orderBy must be an array');
 if(orderBy.length) params.set('$orderby',orderBy.map(({field,direction='asc'})=>{assertName(field);if(!['asc','desc'].includes(direction)) throw new TypeError('Invalid order direction');return field+' '+direction;}).join(','));
 if(top!==undefined&&top!==null&&top!==''){const n=Number(top);if(!Number.isSafeInteger(n)||n<1||n>5000) throw new RangeError('Invalid top');params.set('$top',String(n));}
 const encoded=params.toString().replaceAll('+','%20');
 return '/_api/'+table+(encoded?'?'+encoded:'');
}
