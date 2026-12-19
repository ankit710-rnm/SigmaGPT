import "./App.css";
import MyContext from "./MyContext.jsx";
import ChatWindow from "./ChatWindow.jsx";
import Sidebar from "./Sidebar.jsx";
import { v4 as uuidv4 } from 'uuid';
import { useEffect, useState } from "react";



export default function App() {
  const [prompt,setPrompt]=useState("");//for input value by user we need this
  const [reply,setReply]=useState(null);// reply given by the gpt api
  const [currThreadId,setThreadId]=useState(uuidv4())//Stores the ID of the currently active 
  //conversation.
  const [prevChats,setPrevChats]=useState([]);//Stores the list of previously created conversations.
  const [newChat,setNewChat]=useState(true);//Keeps track of whether the user is currently starting
  // a new conversation.
  const [allThread,setAllThread]=useState([]);//for history of chats



  const providerValues={
    prompt,reply,
    setPrompt,setReply,
    currThreadId,setThreadId,
    prevChats,setPrevChats,
    newChat,setNewChat,
    allThread,setAllThread
  };

  return (
    <div className="main">
      <MyContext.Provider value={providerValues}>
        <Sidebar />
        <ChatWindow/>
      </MyContext.Provider>
    </div>
  ) ;
}