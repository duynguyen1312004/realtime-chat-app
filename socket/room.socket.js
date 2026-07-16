
const roomController = require("../controllers/room.controller");

const registerRoomEvents = (socket, io) =>{
    socket.on("join-room",(data) =>{
        roomController.handleJoinRoom(socket,io,data);
    });
}


module.exports = registerRoomEvents;