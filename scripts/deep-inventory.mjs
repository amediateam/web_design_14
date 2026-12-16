// Bounded public metadata inspection. No original code/media is saved or executed.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const origin='https://hashtagpaid.com', routes=JSON.parse(await readFile(new URL('../src/config/routes.json',import.meta.url),'utf8'));
const historical=JSON.parse(await readFile(new URL('../evidence/v2/v1-inventory.json',import.meta.url),'utf8'));
const hosts=new Set(['hashtagpaid.com','www.hashtagpaid.com','framerusercontent.com']);
const docs=[],scripts=[],edges=[],seen=new Set(),queue=[];let stopped=null,requests=0;
function safe(raw,base=origin){try{const u=new URL(raw,base);if(u.protocol!=='https:'||!hosts.has(u.hostname)||u.username||u.password||u.search)return null;u.hash='';return u.href;}catch{return null;}}
function add(raw,base){const u=safe(raw,base);if(u&&new URL(u).hostname==='framerusercontent.com'&&/\.m?js$/.test(new URL(u).pathname)&&!queue.includes(u))queue.push(u);}
async function get(url){if(stopped||requests>=32||seen.has(url))return null;seen.add(url);requests++;const meta={url};try{const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'Public frontend inventory/2.0'}});meta.status=r.status;meta.type=r.headers.get('content-type');if([401,403,429].includes(r.status)){stopped='HTTP_'+r.status;await r.body?.cancel();return{meta};}if(!r.ok){await r.body?.cancel();return{meta};}const reader=r.body.getReader(),parts=[];let bytes=0;for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>4*1024*1024){await reader.cancel();meta.result='SIZE_LIMIT';return{meta};}parts.push(value);}const b=Buffer.concat(parts);meta.bytes=b.length;meta.sha256=createHash('sha256').update(b).digest('hex');return{meta,body:b.toString('utf8')};}catch(e){meta.error=String(e.cause?.code??e.name);return{meta};}}
for(const r of routes){const x=await get(origin+r.path);if(!x)break;const {meta,body}=x;const row={...meta,path:r.path};docs.push(row);if(!body||!/text\/html/i.test(meta.type??''))continue;
 row.framerMarkers={generator:/<meta[^>]+(?:name=["']generator["'][^>]+content=["'][^"']*framer|content=["'][^"']*framer[^>]+name=["']generator)/i.test(body),dataFramerName:/data-framer-name=/i.test(body),dataFramerHydrate:/data-framer-hydrate/i.test(body)};
 row.tagCounts=Object.fromEntries(['h1','h2','nav','main','footer','form','button','details'].map(t=>[t,(body.match(new RegExp('<'+t+'\\b','gi'))??[]).length]));
 row.cssWidthConditions=[...new Set([...body.matchAll(/\(\s*(?:min|max)-width\s*:\s*\d+(?:\.\d+)?px\s*\)/gi)].map(m=>m[0].replace(/\s+/g,'')))].sort().slice(0,60);
 row.internalPaths=[...new Set([...body.matchAll(/\bhref\s*=\s*["']([^"'<>]+)["']/gi)].map(m=>safe(m[1],meta.url)).filter(u=>u&&new URL(u).hostname==='hashtagpaid.com').map(u=>new URL(u).pathname))].sort().slice(0,300);
 row.scriptRefs=[];for(const m of body.matchAll(/<(?:script|link)\b[^>]*>/gi)){const tag=m[0];if(/^<link/i.test(tag)&&!/modulepreload/i.test(tag))continue;const a=tag.match(/\b(?:src|href)\s*=\s*["']([^"']+)["']/i);if(a){const u=safe(a[1],meta.url);if(u&&/\.m?js$/.test(new URL(u).pathname)&&new URL(u).hostname==='framerusercontent.com'){row.scriptRefs.push(u);add(u,meta.url);}}}row.scriptRefs=[...new Set(row.scriptRefs)];
}
for(const r of historical.records.filter(r=>r.kind==='script'))add(r.url,origin);
for(const url of queue){if(scripts.length>=18||stopped||requests>=32)break;const x=await get(url);if(!x)continue;const {meta,body}=x;scripts.push(meta);if(!body||!/(javascript|ecmascript)/i.test(meta.type??''))continue;
 // Lexical candidates only, not an AST or executed dependency graph.
 for(const m of body.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)["']([^"'\n]+\.m?js)["']/g)){const target=safe(m[1],url);if(target&&new URL(target).hostname==='framerusercontent.com'){if(!edges.some(e=>e.from===url&&e.to===target))edges.push({from:url,to:target,confidence:'LEXICAL_CANDIDATE'});add(target,url);}}
}
await mkdir('audit-output',{recursive:true});await writeFile('audit-output/deep-inventory.json',JSON.stringify({date:new Date().toISOString(),requests,stopped,docs,scripts,edges},null,2));console.log(JSON.stringify({requests,stopped,documents:docs.length,documents200:docs.filter(d=>d.status===200).length,scripts:scripts.length,scripts200:scripts.filter(d=>d.status===200).length,lexicalEdges:edges.length}));
