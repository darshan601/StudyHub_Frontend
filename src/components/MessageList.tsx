import { useEffect, useRef } from "react";
import type { ChatMessageDto } from "../types/api";


export default function MessageList({messages} : 
    {messages:ChatMessageDto[] | { content:string; timestamp:string; userId: string}[] }){

        const ref=useRef<HTMLDivElement>(null);
        useEffect(()=>{ref.current?.scrollTo({top:ref.current.scrollHeight, behavior:"smooth"}); }, [messages]);

        return (
            <div ref={ref} style={{height:320, overflow:"auto", border:"1px solid #eee", padding:12, borderRadius:8}}>

                {messages.map((m:any) => (
                    <div key={m.id ?? `${m.timestamp}-${m.userId}`} style={{marginBottom:8}}>
                        <div style={{ fontSize:12, opacity:0.7}}>{new Date(m.timestamp).toLocaleTimeString()}</div>
                        <div><b>{m.userId}</b>: {m.content}</div>
                    </div>
                ))}

            </div>
        );
}