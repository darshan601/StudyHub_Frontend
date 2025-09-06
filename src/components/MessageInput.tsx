import { useState } from "react";

export default function MessageInput({onSend}: {onSend: (text:string) => void}){
    const [text, setText] = useState("");

    return (

        <form 
            onSubmit={(e)=> {
                e.preventDefault();
                if(!text.trim()) return;
                onSend(text.trim());
                setText("");
            }}
            style={{display:"flex", gap:8, marginTop:12}}
            >
                <input 
                    value={text}
                    onChange={(e)=> setText(e.target.value)}
                    placeholder="Type a message..."
                    style={{flex:1, padding:8}}
                />

            </form>

    );
}
