const fs=require("fs"),path=require("path"),dir=path.join(__dirname,"..","database");fs.mkdirSync(dir,{recursive:true});
for(const n of["users","groups","settings","warnings","afk","stats"]){const p=path.join(dir,n+".json");if(!fs.existsSync(p))fs.writeFileSync(p,"{}")}
function read(n){try{return JSON.parse(fs.readFileSync(path.join(dir,n+".json"),"utf8")||"{}")}catch{return {}}}
function write(n,d){const p=path.join(dir,n+".json"),t=p+".tmp";fs.writeFileSync(t,JSON.stringify(d,null,2));fs.renameSync(t,p)}
function get(n,k,f=null){return read(n)[k]??f}function set(n,k,v){const d=read(n);d[k]=v;write(n,d);return v}
module.exports={read,write,get,set};