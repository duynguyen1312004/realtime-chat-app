const roomService = require("../services/room.service");

exports.handleJoinRoom = (socket, io, data) =>{
    roomService.joinRoom(socket,io,data);
};
