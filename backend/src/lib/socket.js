import {Server} from 'socket.io'
import http from 'http'
import express from 'express'

const app = express()
const server = http.createServer(app)

// socket.io format

const io = new Server (server,{
    cors : {
        origin : process.env.CLIENT_URL,
    },
});

// handler function for return socket ID using userID
export function getReceiverSocketID(userId) {
    return userSocketMap[userId]; // this return socket ID
}
// used to store online Users

const userSocketMap = {} // {userId : SocketId}


io.on("connection",(socket)=>{
    console.log("A user connected", socket.id)

    const userId = socket.handshake.query.userId
    // add to mpa
    if(userId) userSocketMap[userId] = socket.id

    io.emit("getOnlineUsers",Object.keys(userSocketMap))
    socket.on("disconnect",()=>{
    console.log("A user is dissconnected", socket.id)
        // delete map
    delete userSocketMap[userId]
    io.emit("getOnlineUsers",Object.keys(userSocketMap))

    })
})

export {io, app, server};
