export type AuthResponse = {token:string; refreshToken:string};
export type LoginRequest = {username:string; password:string};
export type RegisterRequest = {username:string; password:string};

export type RoomDto = {id:string; slug:string; title:string; ownerId:string};

export type ChatMessageDto = {
    id:string;
    roomId:string;
    userId:string;
    content:string;
    timestamp:string; //ISO
};

export type Health = {status:string};