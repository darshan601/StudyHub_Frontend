import * as signalR from "@microsoft/signalr";
import type { ChatMessageDto } from "../types/api";

export class ChatClient{

    private connection: signalR.HubConnection | null = null;
    private baseUrl: string;
    private getToken: () => string | null;

    constructor(baseUrl: string, getToken: () => string | null){
        this.baseUrl = baseUrl;
        this.getToken = getToken;
        this.connection = null;
    }

    async start():Promise<void>{
        if(this.connection && this.connection.state  === signalR.HubConnectionState.Connected) return;

        this.connection = new signalR.HubConnectionBuilder()
        .withUrl(`${this.baseUrl}chat`, {
            accessTokenFactory: ()=>this.getToken() ?? "",
        })
        .withAutomaticReconnect()
        .build();

        await this.connection.start();
    }

    onReceiveMessage(handler:( m:ChatMessageDto)=>void){
        this.connection?.on("ReceiveMessage", handler);
    }

    onSystemMessage(handler: (test:string)=> void){
        this.connection?.on("SystemMessage", handler);
    }

    async joinRoom(roomId:string){
        await this.connection?.invoke("JoinRoom", roomId);
    }

    async leaveRoom(roomId:string){
        await this.connection?.invoke("LeaveRoom", roomId);
    }

    async sendMessage(roomId:string, content:string){
        await this.connection?.invoke("SendMessage", roomId, content);
    }

    async getHistory(roomId:string, count=50){
        await this.connection?.invoke("GetHistory", roomId, count);
    }

    stop(){
        this.connection?.stop();
    }

}