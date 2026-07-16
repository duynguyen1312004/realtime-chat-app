const roomStore = require("../stores/room.store");
const userStore = require("../stores/user.store");
const messageStore = require("../stores/message.store");

function getUsernamesInRoom(roomName) {
  const usernames = [];
  const members = roomStore.getMembers(roomName);
  for (const socketId of members) {
    const username = userStore.getUser(socketId);
    if (username) {
      usernames.push(username);
    }
  }
  return usernames;
}

exports.joinRoom = (socket, io, data) => {
  const { roomName } = data;
  if (!roomName) {
    return;
  }
  const room = roomStore.getRoom(roomName);
  if (!room) {
    roomStore.addRoom(roomName);
  }

  socket.join(roomName);

  console.log(socket.rooms);
  roomStore.addMember(roomName, socket.id);

  const history = messageStore.getMessages(roomName);
  socket.emit("message-history", history.slice(-20));

  const usernames = getUsernamesInRoom(roomName);
  io.to(roomName).emit("room-members", usernames);
  const currentUsername = userStore.getUser(socket.id);
  socket.to(roomName).emit("user-joined", {
    username: currentUsername,
  });
};

function leaveCurrentRoom(socket, io) {
  //Đang tìm room hiện tại, chưa kiểm tra số thành viên.
  const roomName = [...socket.rooms].find((room) => room !== socket.id);
  if (!roomName) {
    return roomName;
  }
  roomStore.removeMember(roomName, socket.id);

  const members = roomStore.getMembers(roomName);
  if (members.length === 0) {
    roomStore.removeRoom(roomName);
    socket.leave(roomName);
    return roomName;
  }

  socket.leave(roomName); //socket không thuộc về room này nữa
  //cập nhật lại tên trong nhóm
  const usernames = getUsernamesInRoom(roomName);
  io.to(roomName).emit("room-members", usernames);
  return roomName;
}

exports.leaveRoom = (socket, io) => {
  const roomName = leaveCurrentRoom(socket, io);
  if (!roomName) {
    return;
  }
  const currentUsername = userStore.getUser(socket.id);
  socket.to(roomName).emit("user-left", {
    username: currentUsername,
  });
};
