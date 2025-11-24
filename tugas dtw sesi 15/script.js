const sendBtn = document.getElementById("sendBtn");
const modal = new bootstrap.Modal(document.getElementById("successModal"));

sendBtn.addEventListener("click", () => {
    modal.show();
});
