const emojis=["💚","🔥","🙌","💯","✨","❤️","👍"];
async function react(sock,jid,key,e){return sock.sendMessage(jid,{react:{text:e||emojis[Math.floor(Math.random()*emojis.length)],key}})}
module.exports={react,emojis};