const userStore = require("../stores/user.store");

function updateOnlineUsers(io) {
  const onlineUsers = userStore.getOnlineUsers();; //lấy tên của các socket có trong map khi kết nối và mất kết nối
  io.emit("online-users", onlineUsers);
}
exports.join = (socket, io, data) => {
  //socket chính là client vừa kết nối
    userStore.addUser(socket.id, data.username);
    updateOnlineUsers(io);
    console.log(`${data.username} vừa truy cập`);
    // console.log(socket.id, data.username);

    socket.broadcast.emit("user-joined", {
      username: data.username,
    });
};

exports.disconnect = (socket, io, data) => {
    const username = userStore.getUser(socket.id);
    if (!username) {
      return;
    }
    userStore.removeUser(socket.id);

    updateOnlineUsers(io);
    socket.broadcast.emit("user-left", {
      username,
    });
};
