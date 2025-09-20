document.addEventListener("DOMContentLoaded", () => {
  let displayContainer = document.querySelector(".display");
  displayContainer.innerHTML = `Chat Application`;
  const messageField = document.getElementById("text-field");
  const messageDisplayDiv = document.getElementById("display-messages");
  const socket = io("http://localhost:8000/");
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let message = messageField.value;
    socket.emit("message", message);
  });
  socket.on("to-all", (m) => {
    let p = document.createElement("p");
    p.innerText = m;
    messageDisplayDiv.appendChild(p);
  });
});
