const config=require("../config"),buckets=new Map();
function allowCommand(u){const n=Date.now();let b=buckets.get(u)||{start:n,count:0};if(n-b.start>=config.limits.commandWindowMs)b={start:n,count:0};b.count++;buckets.set(u,b);return b.count<=config.limits.maxCommandsPerWindow}
module.exports={allowCommand};