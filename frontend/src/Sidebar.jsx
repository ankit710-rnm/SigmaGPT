
import blacklogo from "./assets/blacklogo.png";
import "./Sidebar.css";
import { useContext, useEffect } from "react";
import userContext from "./MyContext";
import { v4 as uuidv4 } from "uuid";

export default function Sidebar() {
    const {
        allThread,
        reply,
        currThreadId,
        setAllThread,
        setNewChat,
        setThreadId,
        setPrompt,
        setReply,
        setPrevChats
    } = useContext(userContext);

    // Get all saved threads
    const getAllThread = async () => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/thread`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch threads");
            }

            const res = await response.json();

            const filteredData = res.map(thread => ({
                threadId: thread.threadId,
                title: thread.title
            }));

            setAllThread(filteredData);

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getAllThread();
    }, [reply]);

    // Create a new chat
    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setThreadId(uuidv4());
        setPrevChats([]);
    };

    // Open an existing chat
    const changeThread = async (newThreadId) => {
        setThreadId(newThreadId);

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/thread/${newThreadId}`
            );

            if (!response.ok) {
                throw new Error("Failed to open thread");
            }

            const res = await response.json();

            setPrevChats(res);
            setNewChat(false);
            setReply(null);

        } catch (err) {
            console.log(err);
        }
    };

    // Delete a chat
    const deleteThread = async (threadId) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/thread/${threadId}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete thread");
            }

            setAllThread(prev =>
                prev.filter(thread => thread.threadId !== threadId)
            );

            if (threadId === currThreadId) {
                createNewChat();
            }

        } catch (err) {
            console.log(err);
        }
    };

    return (
        <section className="sidebar">

            <button className="btn1">
                <div className="logoname">
                    <img
                        className="logo"
                        src={blacklogo}
                        alt="gpt logo"
                    />
                    <h2>GPT — Sora</h2>
                </div>

                <i
                    className="fa-solid fa-pen-to-square icon"
                    onClick={createNewChat}
                ></i>
            </button>

            <ul className="history">
                {allThread?.map((thread, idx) => (
                    <li
                        key={thread.threadId}
                        onClick={() => changeThread(thread.threadId)}
                        className={
                            thread.threadId === currThreadId
                                ? "highlight"
                                : ""
                        }
                    >
                        {thread.title}

                        <i
                            className="fa-regular fa-trash-can"
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteThread(thread.threadId);
                            }}
                        ></i>
                    </li>
                ))}
            </ul>

            <div className="sign">
                <p>Made by ANKIT</p>
            </div>

        </section>
    );
}
