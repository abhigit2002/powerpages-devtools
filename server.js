import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const routes=new Map([['/','index.html'],['/app.js','app.js'],['/src/query.js','src/query.js']]);
createServer(async(req,res)=>{const path=routes.get(req.url?.split('?')[0]);if(!path||req.method!=='GET'){res.writeHead(404);res.end('Not found');return;}try{const body=await readFile(new URL(path,import.meta.url));res.writeHead(200,{'Content-Type':path.endsWith('.js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; style-src 'unsafe-inline'"});res.end(body);}catch{res.writeHead(500);res.end('Unable to load file');}}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
