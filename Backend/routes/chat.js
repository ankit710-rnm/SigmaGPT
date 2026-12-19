import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIApiResponse from "../utils/openai.js";
const router=express.Router();


router.post("/test",async(req,res)=>{
    try{
        const newThread=new Thread({
            threadId:"xyz",
            title:"Testing Thread"
        })
        const response=await newThread.save();
        res.send(response)
    }catch(err){
        console.log(err);
        res.status(500).json({error:"failed to save in db"});
    }
})
//get all threads
router.get("/thread",async (req,res)=>{
    try{
        const threads=await Thread.find({}).sort({updatedAt:-1})
        //sort them in descending order according to updatedat
        res.json(threads);

    }catch(err){
         console.log(err);
        res.status(500).send({err:"Failed to fetch threads"});
    }
})
//single chat
router.get("/thread/:threadId", async(req,res)=>{
    const {threadId} = req.params;
    try{
     let thread = await Thread.findOne({ threadId });
       if(!thread){
        return res.status(404).json({error:"Thread not found"});
       }
       res.json(thread.messages);
    }catch(err){
        console.log(err);
        res.status(500).json({err:"Failed to fetch chat"});
    }
});
//delete single chat
router.delete("/thread/:threadId",async (req,res)=>{
    const {threadId}=req.params;
    try{
        const deletedThread=await Thread.findOneAndDelete({threadId:threadId});
        if(!deletedThread){
             return res.status(404).json({error:"thread not found"});
        }
        res.status(200).json({success:"Thread deleted successfully"});
    }catch(err){
        console.log(err);
        res.status(500).json({err:"failed to delete the thread"})
    }
})

//message with its answer showing
router.post("/chat",async(req,res)=>{
    const {threadId,message}=req.body;
    if(!threadId||!message){
        return res.status(400).json({error:"missing request fields"});
    }
    try{
       let thread = await Thread.findOne({ threadId: threadId });
        if(!thread){
            thread=new Thread({
                threadId,
                title:message,
                messages:[{role:"user",content:message}]
            });
        }else{
            thread.messages.push({role:"user",content:message})
        }
        const AssistantRes=await getOpenAIApiResponse(message);
        thread.messages.push({role:"assistant",content:AssistantRes});
        thread.updatedAt=new Date();
        await thread.save();
        res.json({reply:AssistantRes});
    }catch(err){
        console.log(err);
    }
})



export default router;


