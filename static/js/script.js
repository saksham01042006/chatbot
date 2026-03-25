async function sendMessage() {
    let inputField = document.getElementById("userInput");
    let message = inputField.value.trim();

    if (message === "") return;

    let chatBox = document.getElementById("chat-box");

    // Add user message
    chatBox.innerHTML += `<p class="user-message"><b>You</b> ${message}</p>`;
    
    // Add loading indicator
    let loadingId = "loading-" + Date.now();
    chatBox.innerHTML += `<p class="loading bot-message" id="${loadingId}">Thinking...</p>`;
    
    inputField.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        let response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        let data = await response.json();

        // Remove loading indicator
        document.getElementById(loadingId).remove();

        // Add bot message
        chatBox.innerHTML += `<p class="bot-message"><b>Krish</b> ${data.response}</p>`;
    } catch (error) {
        document.getElementById(loadingId).remove();
        chatBox.innerHTML += `<p class="bot-message" style="color: red;"><b>Error</b> Something went wrong. Please try again.</p>`;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

function toggleChat() {
    let chatContainer = document.getElementById("chat-container");
    let chatBtn = document.getElementById("chat-widget-btn");
    let chatIcon = document.getElementById("chat-icon");
    
    // Reset display from inline style if it exists
    if (chatContainer.style.display === "none") {
        chatContainer.style.display = "";
    }

    chatContainer.classList.toggle("active");
    chatBtn.classList.toggle("active");

    if (chatContainer.classList.contains("active")) {
        chatIcon.innerText = "✖";
    } else {
        chatIcon.innerText = "💬";
    }
}