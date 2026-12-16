import {mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const origin='https://hashtagpaid.com';
const allowed=new Set(['hashtagpaid.com','www.hashtagpaid.com','framerusercontent.com']);
const records=[];const seen=new Set();let stopped=false;
const permitted=u=>u.protocol==='https:'&&allowed.has(u.hostname)&&!u.username&&!u.password;
async function inspect(raw,kind){
 const url=new URL(raw,origin);if(!permitted(url)||seen.has(url.href)||stopped||seen.size>=26)return;
 seen.add(url.href);const record={url:url.href,kind};records.push(record);
 try{
 const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'Public frontend inventory/1.0'}});
 record.status=r.status;record.contentType=r.headers.get('content-type');
 if([401,403,429].includes(r.status)){stopped=true;record.result='ACCESS_RESTRICTED_STOP';await r.body?.cancel();return;}
 if(!r.ok){await r.body?.cancel();return;}
 const reader=r.body.getReader();const chunks=[];let size=0;
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4*1024*1024){await reader.cancel();record.result='SIZE_LIMIT';return;}chunks.push(value);}
 const buf=Buffer.concat(chunks);record.bytes=buf.length;record.sha256=createHash('sha256').update(buf).digest('hex');const body=buf.toString('utf8');
 if(kind==='map'){try{const m=JSON.parse(body);record.validMap=m.version===3&&(Array.isArray(m.sources)||Array.isArray(m.sections));record.sourceCount=Array.isArray(m.sources)?m.sources.length:null;record.embeddedSourceCount=Array.isArray(m.sourcesContent)?m.sourcesContent.filter(x=>typeof x==='string').length:null;}catch{record.validMap=false;}return;}
 if(kind==='document'){
 const links=[];for(const tag of body.matchAll(/<(?:script|link)\b[^>]*>/gi)){const s=tag[0];if(/^<link/i.test(s)&&!/modulepreload/i.test(s))continue;const m=s.match(/\b(?:src|href)\s*=\s*["']([^"']+)["']/i);if(m)links.push(new URL(m[1],url).href);}
 for(const link of [...new Set(links)].slice(0,8)){await inspect(link,'script');if(stopped)break;}
 }else if(kind==='script'){
 if(!/javascript|ecmascript/i.test(record.contentType??'')&&!/\.(?:m?js)$/i.test(url.pathname))return;
 if(/text\/html/i.test(record.contentType??'')||/^\s*</.test(body))return;
 const declared=r.headers.get('sourcemap')??r.headers.get('x-sourcemap')??[...body.matchAll(/sourceMappingURL\s*=\s*([^\s*]+)/g)].at(-1)?.[1];
 if(declared?.startsWith('data:')){record.inlineMapDeclared=true;return;}
 if(declared){try{await inspect(new URL(declared,url).href,'map');}catch{record.invalidMapReference=true;}}
 else if(/\.(?:m?js)$/i.test(url.pathname)){const candidate=new URL(url);candidate.pathname+='.map';await inspect(candidate.href,'map');}
 }
 }catch(e){record.error=String(e.cause?.code??e.name);if(kind==='document')stopped=true;}
}
await inspect(origin,'document');
await mkdir('audit-output',{recursive:true});
await writeFile('audit-output/inventory.json',JSON.stringify({timestamp:new Date().toISOString(),stopped,records},null,2));
console.log(JSON.stringify({records:records.length,validatedMaps:records.filter(r=>r.validMap).length,stopped}));
