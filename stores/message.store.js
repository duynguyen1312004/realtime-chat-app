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

exports.updateMessage = (roomName, messageId, newMessage) => {
  if (!roomName) {
    return null;
  }
  const message = exports.getMessageById(roomName, messageId);
  if (!message) {
    return null;
  }
  message.message = newMessage;
  message.edited = true;
  return message;
};

exports.getMessageById = (roomName, messageId) => {
  if (!roomName) {
    return null;
  }
  if (!messages[roomName]) {
    return null;
  }
  const roomMessages = messages[roomName];

  const message = roomMessages.find(
    (t) => t.id.toString() === messageId.toString(),
  );
  if (!message) {
    return null;
  }
  return message;
};
