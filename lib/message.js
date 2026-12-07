function unwrapMessage(m){while(m?.ephemeralMessage?.message)m=m.ephemeralMessage.message;while(m?.viewOnceMessage?.message)m=m.viewOnceMessage.message;while(m?.viewOnceMessageV2?.message)m=m.viewOnceMessageV2.message;return m||{}}
function getText(m){m=unwrapMessage(m);return m.conversation||m.extendedTextMessage?.text||m.imageMessage?.caption||m.videoMessage?.caption||m.documentMessage?.caption||""}
function getContextInfo(m){m=unwrapMessage(m);for(const k of Object.keys(m))if(m[k]?.contextInfo)return m[k].contextInfo;return null}
function getQuotedMessage(m){const c=getContextInfo(m);return c?.quotedMessage?{key:{remoteJid:null,id:c.stanzaId,participant:c.participant},message:c.quotedMessage}:null}
module.exports={unwrapMessage,getText,getContextInfo,getQuotedMessage};