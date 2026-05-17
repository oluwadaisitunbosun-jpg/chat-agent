const express=require("express");
const cors=require("cors");
const app=express();
const PORT=process.env.PORT||3000;
const API_KEY=process.env.RETELL_API_KEY||"key_a2149bf76d96f785ad85b8daa2de";
const AGENT_ID=process.env.AGENT_ID||"agent_357d8da5898a8f44909ab10a09";
const BASE="https://api.retellai.com";
app.use(cors());app.use(express.json());app.use(express.static("public"));
app.post("/api/start",async(req,res)=>{
  try{
    const r=await fetch(BASE+"/create-chat",{method:"POST",headers:{"Authorization":"Bearer "+API_KEY,"Content-Type":"application/json"},body:JSON.stringify({agent_id:AGENT_ID})});
    const d=await r.json();
    if(!r.ok)return res.status(r.status).json({error:d?.message||"Failed"});
    console.log("Chat started:",d.chat_id);
    res.json({chat_id:d.chat_id});
  }catch(e){res.status(500).json({error:e.message});}
});
app.post("/api/message",async(req,res)=>{
  const{chat_id,content}=req.body;
  try{
    const r=await fetch(BASE+"/create-chat-completion",{method:"POST",headers:{"Authorization":"Bearer "+API_KEY,"Content-Type":"application/json"},body:JSON.stringify({chat_id,role:"user",content})});
    const d=await r.json();
    if(!r.ok)return res.status(r.status).json({error:d?.message||"Failed"});
    const reply=(d.messages||[]).filter(m=>m.role==="agent").pop()?.content||"";
    res.json({reply});
  }catch(e){res.status(500).json({error:e.message});}
});
app.listen(PORT,()=>console.log("Running at http://localhost:"+PORT));
