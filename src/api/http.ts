const API= import.meta.env.VITE_API_BASE_URL as string;

export async function http<T>(path:string, options: RequestInit = {}, token?:string):Promise<T>{
    const headers: HeadersInit ={
        "Content-Type": "application/json",
        ...(options.headers || {}),
        ...(token ? {Authorization : `Bearer ${token}`} : {}),
    };
    const res=await fetch(`${API}${path}`, {...options, headers });
    if(!res.ok) throw new Error(`${res.status} ${res.statusText}`);

    // some endpoints[204] have no contents
    if(res.status===204) return {} as T;
    return (await res.json()) as T;

}