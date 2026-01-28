// Objeto con respuestas predefinidas
const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'adiós': '¡Adiós! Que tengas un buen día.',
    'cómo estás': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas.'
};

// Referencias a elementos del DOM
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatMessages = document.getElementById('chat-messages');

// Función para agregar mensajes al chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;

    chatMessages.appendChild(messageDiv);

    // Auto-scroll al final
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para generar la respuesta del bot
function getBotResponse(message) {
    // Convertimos a minúsculas para que la búsqueda sea más flexible
    const input = message.toLowerCase().trim();

    // Si la respuesta existe en nuestro objeto, la devuelve; si no, da un mensaje por defecto
    return responses[input] || "Lo siento, no entiendo esa pregunta. Prueba con 'hola' o 'qué puedes hacer'.";
}

// Función principal al hacer clic
function handleSendMessage() {
    const message = userInput.value;

    if (message.trim() === "") return; // No enviar mensajes vacíos

    // 1. Mostrar mensaje del usuario
    addMessage(message, 'user');
    userInput.value = ""; // Limpiar el campo

    // 2. Generar y mostrar respuesta del bot tras un pequeño retraso
    setTimeout(() => {
        const botReply = getBotResponse(message);
        addMessage(botReply, 'bot');
    }, 500);
}

// Evento de clic en el botón
sendBtn.addEventListener('click', handleSendMessage);

// Evento opcional: Enviar con la tecla "Enter"
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSendMessage();
    }
});