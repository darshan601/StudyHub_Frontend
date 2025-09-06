import type { RoomDto } from "../types/api";
import { http } from "./http";

export const RoomsApi = {
    mine: (token: string) => http<RoomDto[]>("api/rooms/mine", {}, token),
    create: (token:string, body:{ slug:string; title:string}) =>
        http<RoomDto>("api/rooms",{
            method: "POST",
            body: JSON.stringify(body)
        }, token),
    join: (token:string, roomId:string)=>
        http<void>(`api/rooms/${roomId}/join`, {method: "POST"}, token),
    leave: (token:string, roomId:string)=> 
        http<void>(`api/rooms/${roomId}/leave`, {method:"POST"}, token),
};