const config=require("../config");
async function api(params){const u=new URL(config.tempMailApi);for(const[k,v]of Object.entries(params))u.searchParams.set(k,v);const r=await fetch(u);if(!r.ok)throw new Error(`Temp mail HTTP ${r.status}`);return r.json()}
async function create(){const ds=await api({action:"getDomainList"});if(!ds?.length)throw new Error("No temporary-mail domain.");let login="";const c="abcdefghijklmnopqrstuvwxyz0123456789";for(let i=0;i<10;i++)login+=c[Math.floor(Math.random()*c.length)];return{login,domain:ds[0]}}
async function messages(login,domain){return api({action:"getMessages",login,domain})}
async function read(login,domain,id){return api({action:"readMessage",login,domain,id})}
module.exports={create,messages,read};