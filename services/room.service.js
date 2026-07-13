const roomStore = require("../stores/room.store");
const userStore = require("../stores/user.store");
exports.joinRoom = (socket, io, data) =>{
    const { roomName } = data;
    if (!roomName) {
        return;
    }
    const room = roomStore.getRoom(roomName);
    if(!room){
        roomStore.addRoom(roomName);
    }
    roomStore.addMember(roomName,socket.id);
    socket.join(roomName);
    const members = roomStore.getMembers(roomName);
    const usernames = [];
    for (const socketId of members){
        const username = userStore.getUser(socketId);
        if(username){
            usernames.push(username);
        }
    }
    io.to(roomName).emit("room-members", usernames);
    const currentUsername = userStore.getUser(socket.id);
    socket.to(roomName).emit("user-joined", {
    username: currentUsername
    });
}