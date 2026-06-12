async function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value;

    if (message === "") return;

    let chatBox = document.querySelector(".chat-box");

    // User Message
    chatBox.innerHTML += `
        <div class="message" style="margin-top:10px; margin-left:auto; background:#cdb4ff;">
            ${message}
        </div>
    `;

    input.value = "";

    // Typing
    chatBox.innerHTML += `
        <div class="message" id="typing" style="margin-top:10px;">
            🤖 Neura is typing...
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        document.getElementById("typing").remove();

        chatBox.innerHTML += `
            <div class="message" style="margin-top:10px;">
                ${data.reply.replace(/\n/g, "<br>")}

                <br><br>

                <button class="copy-btn" onclick="copyText('${data.reply.replace(/'/g, "\\'")}')">
                    📋 Copy
                </button>

            </div>
        `;

    } catch (error) {

        document.getElementById("typing").remove();

        chatBox.innerHTML += `
            <div class="message" style="margin-top:10px;">
                Unable to connect to Neura AI server.
            </div>
        `;

    }

    chatBox.scrollTop = chatBox.scrollHeight;
    input.focus();
}

// Enter key support
document.getElementById("userInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// Copy button
function copyText(text) {

    navigator.clipboard.writeText(text);

    alert("✅ Copied to clipboard!");

}

// Clear chat
function clearChat() {

    document.querySelector(".chat-box").innerHTML = `
        <div class="message">
            Hi! How are you feeling today?
        </div>
    `;

}
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

}
