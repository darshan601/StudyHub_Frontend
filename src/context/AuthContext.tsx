import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { isExpired, parseJwt, type JwtPayload } from "../lib/jwt";
import { AuthApi } from "../api/auth";


type AuthState = {
    token: string | null;
    user : JwtPayload | null;
    login: (u:string, p:string)=>Promise<void>;
    register: (u:string, p:string)=>Promise<void>;
    logout: ()=>void;
}

const AuthCtx= createContext<AuthState | undefined>(undefined);

export const AuthProvider:React.FC<{children: React.ReactNode}> = ({children}) => {

    const [token, setToken] = useState<string | null>(()=> localStorage.getItem("token"));
    const [user, setUser] = useState<JwtPayload | null>(() => {
        const parsed = parseJwt(localStorage.getItem("token"));
        console.log(parsed);
        return parsed;
    });

    useEffect(()=> {
        if(token && isExpired(token)){
            localStorage.removeItem("token");
            setToken(null);
            setUser(null);
        }
    }, [token]);

    const login=useCallback(async (username:string, password:string) => {
        const res=await AuthApi.login({username,password});
        localStorage.setItem("token", res.token);
        setToken(res.token);
        setUser(parseJwt(res.token));

    }, []);

    const register=useCallback(async (username:string, password:string) => {
        const res= await AuthApi.register({username, password});
        localStorage.setItem("token", res.token);
        setToken(res.token);
        setUser(parseJwt(res.token));
    }, []);

    const logout=useCallback(()=> {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    }, []);

    const value= useMemo(()=> ({token, user, login, register, logout}), [token, user, login, register, logout]);

    return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;

};

export function useAuth(){
    const ctx=useContext(AuthCtx);
    if(!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}