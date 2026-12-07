const db=require("./database"),{numberFromJid}=require("./functions");
function setAfk(j,r){const d=db.read("afk");d[numberFromJid(j)]={reason:r,since:Date.now()};db.write("afk",d)}
function getAfk(j){return db.get("afk",numberFromJid(j))}
function removeAfk(j){const d=db.read("afk");delete d[numberFromJid(j)];db.write("afk",d)}
module.exports={setAfk,getAfk,removeAfk};