const {normalizeJid,numberFromJid,isGroup}=require("./functions"),config=require("../config");
function isOwner(j){return numberFromJid(j)===config.ownerNumber}
async function isAdmin(sock,jid,p){if(!isGroup(jid))return false;const m=await sock.groupMetadata(jid),t=normalizeJid(p);return m.participants.some(x=>normalizeJid(x.id)===t&&(x.admin==="admin"||x.admin==="superadmin"))}
async function isBotAdmin(sock,jid){return isAdmin(sock,jid,sock.user?.id||"")}
module.exports={isOwner,isAdmin,isBotAdmin};