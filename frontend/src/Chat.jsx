
import "highlight.js/styles/github-dark.css";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { useContext, useEffect, useState } from "react";
import userContext from "./MyContext";
import "./Chat.css";

export default function Chat() {

    let { newChat, prevChats, reply } = useContext(userContext);

    let [latestReply, setLatestReply] = useState(null);

    // Typing animation for latest GPT response
    useEffect(() => {

        if (reply === null) {
            setLatestReply(null);
            return;
        }

        if (!prevChats?.length || !reply) return;

        setLatestReply("");

        const content = reply.split(" ");
        let idx = 0;

        const interval = setInterval(() => {

            setLatestReply(content.slice(0, idx + 1).join(" "));

            idx++;

            if (idx >= content.length) {
                clearInterval(interval);
            }

        }, 30);

        return () => clearInterval(interval);

    }, [prevChats, reply]);


    return (
        <>
            {newChat && (
                <h1 style={{ display: "flex", justifyContent: "center" }}>
                    Start A New Chat
                </h1>
            )}

            <div className="chats">

                {/* Display previous messages */}

                {
                    prevChats?.slice(0, -1).map((chat, ind) => {

                        return (
                            <div
                                className={chat.role === "user" ? "userDiv" : "gptDiv"}
                                key={ind}
                            >

                                {
                                    chat.role === "user" ? (

                                        <p className="userMessage">
                                            {chat.content}
                                        </p>

                                    ) : (

                                        <div className="gptMessage">
                                            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                                                {chat.content}
                                            </ReactMarkdown>
                                        </div>

                                    )
                                }

                            </div>
                        );
                    })
                }

                {/* Display latest message */}

                {
                    prevChats?.length > 0 && (
                        <>
                            {
                                latestReply === null ? (

                                    <div className="gptDiv">
                                        <div className="gptMessage">
                                            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                                                {prevChats[prevChats.length - 1].content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>

                                ) : (

                                    <div className="gptDiv">

                                        <div className="gptMessage">
                                            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                                                {latestReply}
                                            </ReactMarkdown>
                                        </div>

                                    </div>

                                )
                            }
                        </>
                    )
                }

            </div>
        </>
    );
}
