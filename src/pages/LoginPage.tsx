import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage(){
    const {login, register} = useAuth();
    const [username, setU]=useState("");
    const [password, setP]=useState("");
    const [mode, setMode] = useState<"login" | "register">("login");
    const [err, setErr]=useState<string | null>(null);
    const nav=useNavigate();

    async function submit(){
        try {
            setErr(null);
            if(mode==="login") await login(username, password);
            else await register(username, password);
            nav("/rooms");
        } catch (e:any) {
            setErr(e.message || "Failed");
            
        }
    }

    return (
        <div style={{ maxWidth:360, margin: "72px auto"}}>
            <h2>{mode==="login" ? "Login" : "Register"}</h2>
            <input placeholder="Username" value={username} onChange={(e)=> setU(e.target.value)} 
            style={{ width:"100%", padding:8, marginTop:12}}/>
            <input placeholder="Password" type="password" value={password} onChange={(e)=>setP(e.target.value)}
            style={{ width:"100%", padding:8, marginTop:8}}/>

            {err && <div style={{ color:"red", marginTop:8}}>{err}</div>}

            <button onClick={submit} style={{marginTop:12, width:"100%"}}>
                {mode==="login" ? "Login" : "Register"}
            </button>

            <div style={{marginTop:8, fontSize:12}}>
                {mode==="login" ? (
                    <>No account? <button onClick={()=> setMode("register")}>Register</button></>

                ) : (
                    <> Have an account? <button onClick={()=> setMode("login")}>Login</button></>
                )}

            </div>
        </div>
    );
}