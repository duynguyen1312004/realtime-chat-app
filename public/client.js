const socket = io();

const joinScreen = document.getElementById("join-screen");
const joinBtn = document.getElementById("joinBtn");
const usernameInput = document.getElementById("username");

const chatScreen = document.getElementById("chat-screen");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");
const messagesList = document.getElementById("messages");
// const displayUsername = document.getElementById("display-username");
const displayRoom = document.getElementById("display-room");

const onlineList = document.getElementById("online-users");

const typingStatus = document.getElementById("typing-status");

const leaveBtn = document.getElementById("leaveBtn");

// --- XỬ LÝ CHUYỂN MÀN HÌNH ---
// Khi nhấn nút "Vào Chat"
let username = "";
joinBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim();

  if (!name) {
    return;
  }
  username = name;
  // Gửi tên người dùng lên server (nếu cần)
  socket.emit("join", {
    username: name,
  });
  const roomName = roomSelect.value;
  if (!roomName) {
    return;
  }
  socket.emit("join-room", {
    roomName,
  });
  // Hiển thị tên lên giao diện chat
  displayRoom.innerText = roomName;

  // ẨN màn hình Join, HIỆN màn hình Chat
  joinScreen.style.display = "none";
  chatScreen.style.display = "block";
});

messageInput.value = "";
messageInput.focus();

socket.on("online-users", (onlineUsers) => {
  // console.log(onlineUsers);

  onlineList.innerHTML = "";
  for (const username of onlineUsers) {
    const li = document.createElement("li");

    li.textContent = `${username} đang online`;

    onlineList.appendChild(li);
  }
});

socket.on("user-joined", (data) => {
  const li = document.createElement("li");

  li.textContent = `${data.username} vừa tham gia phòng chat`;

  li.classList.add("system-message");

  messagesList.appendChild(li);
});

// --- XỬ LÝ CHAT NHƯ BÌNH THƯỜNG ---
sendBtn.addEventListener("click", () => {
  const message = messageInput.value.trim();
  if (!message) {
    return;
  }
  socket.emit("chat-message", {
    message,
  });
  messageInput.value = "";
});

function addMessage(data) {
  const li = document.createElement("li");
  li.dataset.messageId = data.id;
  li.classList.add("user-message");
  //tạo các span
  const usernameSpan = document.createElement("span");
  const messageSpan = document.createElement("span");
  const editedSpan = document.createElement("span");

  //gán class
  usernameSpan.classList.add("username");
  messageSpan.classList.add("message");
  editedSpan.classList.add("edited");
  //gán nội dung
  usernameSpan.textContent = data.username;
  messageSpan.textContent = data.message;
  if (data.edited) {
    editedSpan.textContent = "(đã chỉnh sửa)";
  }
  const separator = document.createTextNode(": ");
  li.appendChild(usernameSpan);
  li.appendChild(separator);
  li.appendChild(messageSpan);
  li.appendChild(editedSpan);
  if (data.username === username) {
    const editBtn = document.createElement("button");
    editBtn.textContent = "Sửa";
    editBtn.addEventListener("click", () => {
      const newMessage = prompt("Nhập nội dung mới:", data.message);
      if (newMessage === null) {
        return;
      }
      if (!newMessage.trim()) {
        return;
      }
      socket.emit("edit-message", {
        messageId: li.dataset.messageId,
        message: newMessage.trim(),
      });
    });
    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "xóa";
    deleteBtn.addEventListener("click", () => {
      const confirmDelete = confirm("Bạn có chắc muốn xóa tin nhắn này?");
      if (!confirmDelete) {
        return;
      }
      console.log("Đã bấm nút xóa", li.dataset.messageId);
      socket.emit("delete-message", {
        messageId: li.dataset.messageId,
      });
    });
    li.appendChild(deleteBtn);
  }
  messagesList.appendChild(li);
}

socket.on("message-deleted", (data) => {
  const li = document.querySelector(`[data-message-id="${data.messageId}"]`);
  if (!li) {
    return;
  }
  li.remove();
});

socket.on("chat-message", (data) => {
  addMessage(data);
});

socket.on("user-left", (data) => {
  const li = document.createElement("li");

  li.textContent = `${data.username} vừa rời khỏi phòng`;

  li.classList.add("system-message");

  messagesList.appendChild(li);
});

messageInput.addEventListener("input", () => {
  socket.emit("typing");
});

let typingTimer;
socket.on("typing", (data) => {
  typingStatus.textContent = `${data.username} đang soạn tin...`;
  // Hủy timer cũ
  clearTimeout(typingTimer);

  // Tạo timer mới
  typingTimer = setTimeout(() => {
    typingStatus.textContent = "";
  }, 1000);
});

// Khi nhấn nút "Thoát" (để quay lại màn hình cũ)
leaveBtn.addEventListener("click", () => {
  location.reload(); // Cách nhanh nhất là load lại trang
});

function clearMessage() {
  messagesList.innerHTML = "";
}

socket.on("message-history", (history) => {
  clearMessage();
  for (const message of history) {
    addMessage(message);
  }
});
socket.on("message-updated", (data) => {
  const li = document.querySelector(`[data-message-id="${data.id}"]`);
  if (!li) {
    return;
  }
  const messageSpan = li.querySelector(".message");
  const editedSpan = li.querySelector(".edited");
  messageSpan.textContent = data.message;
  editedSpan.textContent = data.edited ? "(đã chỉnh sửa)" : "";
});
