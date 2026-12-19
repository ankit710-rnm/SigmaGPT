import Chat from "./Chat.jsx";
import "./ChatWindow.css";
import userContext from "./MyContext.jsx"
import {useContext, useState,useEffect} from "react";
 import { ScaleLoader } from "react-spinners";


export default function ChatWindow(){
    const { prompt, reply,
    setPrompt, setReply,
    currThreadId, setThreadId,
    prevChats, setPrevChats,
    newChat, setNewChat}=useContext(userContext);
  
    let [loader,setLoader]=useState(false);

    
const getReply = async () => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: prompt,
            threadId: currThreadId
        })
    };

    try {
        console.log("Sending message:", prompt);
setLoader(true);
        const res = await fetch(
            "http://localhost:8080/api/chat",
            options
        );

        const data = await res.json();

       
        console.log("GPT Reply:", data.reply);

        if (!res.ok) {
            throw new Error(data.error || "Request failed");
        }

        setReply(data.reply);

    } catch (err) {
        console.log("Error:", err);
    }
    setLoader(false); 
};
//Append new chat to prevChats
useEffect (()=>{
if(prompt && reply) {
setPrevChats(prevChats => (
[ ... prevChats, {
role: "user",
content: prompt
},{
role: "assistant",
content: reply
}]
))
 setNewChat(false);
setPrompt("")
}
}, [reply]);

    return(
        <div className="chatWindow">
            <div className="navbar">
                <span>SIGMAGPT<i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv">
                    <span><i className="fa-solid fa-circle-user"></i></span>
                </div>
            </div>
             <div className="chatMessages">
                <Chat />
            </div>
            
           <div className="chatContainer">
                <ScaleLoader
                    color="#ffffff"
                    height={70}
                    width={10}
                    radius={2}
                    margin={3}
                    speedMultiplier={1}
                    loading={loader}
                />
            </div>
            <div className="chatInput">
               <div className="userInput">
               <input
    type="text"
    placeholder="Ask GPT"
    value={prompt}
    onChange={(e) => {
        setPrompt(e.target.value);
    }}
    onKeyDown={(e) => {
        if (e.key === "Enter") {
            getReply();
        }
    }}
/>
                <button id="submit" onClick={getReply}><i className="fa-solid fa-arrow-up"></i></button>
               </div>
               <p className="info">SIGMAGPT can make mistakes</p>
            </div>
        </div>
        
    )
}