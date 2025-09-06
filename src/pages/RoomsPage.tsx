import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RoomsApi } from "../api/rooms";
import { useAuth } from "../context/AuthContext";
import type { RoomDto } from "../types/api";

export default function RoomsPage(){
    const {token, user, logout} = useAuth();
    const [rooms, setRooms] = useState<RoomDto[]>([]);
    const [error, setError]= useState<string | null>(null);
    const [creating, setCreating] = useState(false);
    const [slug, setSlug]=useState("");
    const [title, setTitle]=useState("");
    const isAdmin = useMemo(()=>user?.role==="admin", [user?.role]);
    const nav=useNavigate();

    useEffect(()=> {
        if(!token) return;
        RoomsApi.mine(token)
        .then(setRooms)
        .catch((e)=> setError(e.message || "Failed to fetch rooms"));
    }, [token]);

    async function createRoom(){
        if(!token) return;
        try{
            const r=await RoomsApi.create(token, {slug, title});
            setRooms((prev)=> [...prev, r]);
            setCreating(false);
            setSlug(""); setTitle("");
        }
        catch(e: any){
            setError(e.message || "Failed to create room");
        }
    }

    async function join(roomId:string){
        if(!token) return;
        await RoomsApi.join(token, roomId);
        nav(`/rooms/${roomId}`);
    }


    return(
        <div style={{maxWidth:720, margin:"40px auto"}}>
            <header style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                <h2>Rooms</h2>
                <div>
                    <span style={{marginRight:12}}>Hi {user?.name ?? "there"}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            {error && <div style={{color:"red"}}>{error}</div>}

            <ul style={{listStyle:"none", padding:0}}>
                {rooms.map((r)=> (
                    <li key={r.id} style={{padding:12, border:"1px solid #eee", marginTop:8, 
                        borderRadius:8, display:"flex", gap:12, alignItems:"center"}}>

                            <div style={{flex:1}}>
                                <div><b>{r.title}</b></div>
                                <div style={{ fontSize:12, opacity:0.7}}>{r.slug}</div>
                            </div>
                            <Link to={`/rooms/${r.id}`}><button>Open</button></Link>
                            <button onClick={()=> join(r.id)}>Join</button>
                        </li>
                    
                ))}
            </ul>

            {isAdmin && (
                <div style={{marginTop:24}}>
                    {!creating ? (
                        <button onClick={()=> setCreating(true)}>Create room</button>
                    ): (
                        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr auto", gap:8}}>
                            <input placeholder="slug {e.g. math101)" value={slug} onChange={(e)=>setSlug(e.target.value)}/>
                            <input placeholder="title" value={title} onChange={(e)=> setTitle(e.target.value)}/>
                            <button onClick={createRoom}>Save</button>
                        </div>
                    )
                    }
                </div>
            )}
        </div>
    );
}