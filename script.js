async function sendMessage() {
    const chatBox = document.getElementById("chat-box");
    const userInput = document.getElementById("user-input");
    const apiKey = document.getElementById("api-key").value.trim();

    if (!apiKey) {
        alert("Masukkan API Key Groq terlebih dahulu!");
        return;
    }

    const message = userInput.value.trim();
    if (!message) return;

    // Tampilkan pesan user
    chatBox.innerHTML += `<div class='message user'>${message}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
    userInput.value = "";

    // Panggil API Groq
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "llama3-8b-8192",
                messages: [{ role: "user", content: message }]
            })
        });

        const data = await response.json();
        const botReply = data.choices?.[0]?.message?.content || "Tidak ada respon.";
        
        // Tampilkan pesan AI
        chatBox.innerHTML += `<div class='message bot'>${botReply}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch (error) {
        chatBox.innerHTML += `<div class='message bot'>Error: ${error.message}</div>`;
    }
}

document.getElementById("send-btn").addEventListener("click", sendMessage);
document.getElementById("user-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});