export type JwtPayload = {
    sub?: string; //userId (guid)
    name?: string; //username
    unique_name?:string,
    preferred_username?:string
    role?: string; //admin | student
    exp?: number;
    [key:string]:any
}

function base64UrlDecode(segment:string){
    // base64 url -> base64

    let s=segment.replace(/-/g, "+").replace(/_/g, "/");
    const pad=s.length%4;
    if(pad) s+="=".repeat(4-pad);
    try{
        return atob(s);
    }
    catch{
        // atob might throw on malformed input
        return "";
    }
}

/**
 * parseJwt(token) -> JwtPayload|null
 * - reads many common claim names and URIs and returns an object with .name normalized when possible
 */
export function parseJwt(token:string | null ): JwtPayload | null {

    if(!token) return null;

    // try{
    //     const [, payload] = token.split('.');
    //     const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    //     return JSON.parse(json);
    // }catch{
    //     return null;
    // }

    try{
        const parts = token.split(".");
        if(parts.length<2) return null;
        const payload=JSON.parse(base64UrlDecode(parts[1]) || "{}") as JwtPayload;


        if(!payload.name){
            // candidate keys to check(short+common)
            const candidates=[
                payload.unique_name,
                payload.preferred_username,
                payload["username"],
                payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"],
                payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"],
                payload["http://schemas.microsoft.com/identity/claims/objectidentifier"]
            ];

            for(const candidate of candidates){
                if(candidate && String(candidate).trim()){
                    payload.name=String(candidate);
                    break;
                }
            }
        }
        

        // also normalize role if it is empty
        if(Array.isArray(payload.role)){
            payload.role =(payload.role as string[]).join(",");
        }

        return payload;
    }
    catch(err){
        console.log("parse jwt error", err);
        return null;
    }

}

export function isExpired(token: string | null):boolean {
    const p=parseJwt(token);

    if(!p?.exp) return false;

    const now = Math.floor(Date.now()/1000);
    return p.exp<=now;
}

export function displayNameFromToken(token:string | null): string | null {
    const p=parseJwt(token);
    if(!p) return null;

    if(p.name && String(p.name).trim()) return String(p.name).trim();
    if(p.sub && String(p.sub).trim()) return String(p.sub).slice(0,8);
    return null;
}