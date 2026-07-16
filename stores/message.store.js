//lưu lại lịch sử tin nhắn

const messages = {};
exports.addMessage = (roomName, messageData) => {
  if (!roomName) {
    return;
  }
  if (!messageData) {
    return;
  }

  //kiểm tra nếu thiếu mảng thì tạo mảng. mà thật ra không cần dùng if
  if (!messages[roomName]) {
    messages[roomName] = [];
  }
  messages[roomName].push(messageData);
};

exports.getMessages = (roomName) => {
  if (!messages[roomName]) {
    messages[roomName] = [];
  }
  return messages[roomName] || [];
};

exports.clearMessages = (roomName) => {};
