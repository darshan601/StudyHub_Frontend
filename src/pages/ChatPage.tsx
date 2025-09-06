import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useMemo, useRef, useState, useEffect } from "react";
import { ChatClient } from "../services/signalr";
import type { ChatMessageDto } from "../types/api";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";

const API=import.meta.env.VITE_API_BASE_URL as string;

export default function ChatPage(){
    const {id:roomId}=useParams<{id:string}>();
    const {token, user} = useAuth();
    const clientRef=useRef<ChatClient | null>(null);
    const [messages, setMessages]=useState<ChatMessageDto[]>([]);
    const [system, setSystem]=useState<string[]>([]);

    const client=useMemo(
        ()=> new ChatClient(API, ()=> token),
        [token]
    );

    useEffect(()=> {
        clientRef.current = client;

        async function run(){
            if(!token || !roomId) return;
            await client.start();

            client.onReceiveMessage((m)=> {
                setMessages((prev)=>[...prev, m]);
            });

            client.onSystemMessage((text)=> {
                setSystem((prev)=> [...prev, `[${new Date().toLocaleTimeString()}] ${text}`]);
            });

            await client.joinRoom(roomId);

            // Optional: request history if Hub implements it:
            try{await client.getHistory(roomId, 50);} catch{}
        }

        run();

        return ()=>{clientRef.current?.leaveRoom(roomId || ""); clientRef.current?.stop();};
    }, [client, token, roomId]);

    async function send(text:string){
        if(!roomId) return;
        await clientRef.current?.sendMessage(roomId, text);
    }

    return (
        <div style={{ maxWidth:800, margin:"32px auto"}}>
            <div style={{display:"flex", justifyContent:"space-between"}}>
                <h3>Room</h3>
                <Link to="/rooms">- Back to rooms</Link>
            </div>

            <div style={{fontSize:12, opacity:0.7, marginBottom:8}}>
                Signed in as <b> {user?.name}</b> {user?.role}
            </div>

            <MessageList messages={messages}/>
            <MessageInput onSend={send}/>

            {system.length>0 && (
                <div style={{marginTop:16}}>
                    <div style={{fontWeight:600}}>System</div>
                    <pre style={{background: "#fafafa", padding:8, borderRadius:8}}>
                        {system.join("\n")}
                    </pre>
                </div>
            )}
        </div>
    );
}