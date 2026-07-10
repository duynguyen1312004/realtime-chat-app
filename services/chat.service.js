
const userStore = require("../stores/user.store");
exports.sendMessage = (socket, io, data) => {
  //Nếu có ai gửi Event tên send-message thì gọi hàm này.
  const username = userStore.getUser(socket.id);
  if (!username) {
    return;
  }
  console.log("Nhận được tin nhắn mới");
  io.emit("chat-message", {
    username,
    message: data.message,
  }); //phát lại cho tất cả client biết có sự kiện mới
};

exports.typing = (socket, io, ) => {
  const username = userStore.getUser(socket.id);
  if (!username) {
    return;
  }
  socket.broadcast.emit("typing", {
    username,
  });
};
