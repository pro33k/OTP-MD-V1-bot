const {jidNormalizedUser}=require("@whiskeysockets/baileys");
const normalizeJid=j=>{try{return jidNormalizedUser(j||"")}catch{return String(j||"").split(":")[0]}};
const numberFromJid=j=>normalizeJid(j).split("@")[0].replace(/\D/g,"");
const isGroup=j=>String(j).endsWith("@g.us");
const formatUptime=s=>{s=Math.floor(s);const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);return `${d}d ${h}h ${m}m ${s%60}s`};
module.exports={normalizeJid,numberFromJid,isGroup,formatUptime};