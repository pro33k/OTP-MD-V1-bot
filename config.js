require("dotenv").config();
const digits=v=>String(v||"").replace(/\D/g,"");
module.exports={
 botName:process.env.BOT_NAME||"OTP MD V1",
 ownerNumber:digits(process.env.OWNER_NUMBER||"255765050916"),
 pairingNumber:digits(process.env.PAIRING_NUMBER||process.env.OWNER_NUMBER||"255765050916"),
 prefix:process.env.PREFIX||".",
 menuImage:process.env.MENU_IMAGE||"https://i.ibb.co/nNdWMJ1H/IMG-20260902-WA8395.jpg",
 features:{
  antiDelete:String(process.env.ANTI_DELETE??"true").toLowerCase()==="true",
  antiLink:String(process.env.ANTI_LINK??"false").toLowerCase()==="true",
  antiLinkMode:process.env.ANTI_LINK_MODE||"delete",
  alwaysOnline:String(process.env.ALWAYS_ONLINE??"true").toLowerCase()==="true",
  autoRead:String(process.env.AUTO_READ??"false").toLowerCase()==="true",
  autoTyping:String(process.env.AUTO_TYPING??"false").toLowerCase()==="true",
  autoRecording:String(process.env.AUTO_RECORDING??"false").toLowerCase()==="true",
  autoStatusView:String(process.env.AUTO_STATUS_VIEW??"false").toLowerCase()==="true",
  autoStatusLike:String(process.env.AUTO_STATUS_LIKE??"false").toLowerCase()==="true",
  autoStatusReact:String(process.env.AUTO_STATUS_REACT??"false").toLowerCase()==="true",
  publicMode:String(process.env.PUBLIC_MODE??"true").toLowerCase()==="true"
 },
 tempMailApi:process.env.TEMPMAIL_API||"https://www.1secmail.com/api/v1/",
 limits:{messageCache:2000,commandWindowMs:5000,maxCommandsPerWindow:15}
};