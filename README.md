const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'adiós': '¡Adiós! Que tengas un buen día.',
    'cómo estás': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo decirte la hora, saludar o despedirme.'
};

// Lista de respuestas aleatorias para cuando el bot no entiende
const fallbackResponses = [
    "No estoy seguro de qué dices, ¿puedes repetirlo?",
    "¡Ups! Mi procesador no reconoce esa frase.",
    "¿Podrías preguntar de otra forma? Aún estoy aprendiendo.",
    "Interesante... pero no tengo una respuesta para eso todavía.",
    "¡Me has dejado sin palabras! Intenta con 'hola' o 'qué hora es'."
];

const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatMessages = document.getElementById('chat-messages');

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// NUEVA LÓGICA DE RESPUESTA
function getBotResponse(message) {
    const input = message.toLowerCase().trim();

    // 1. Verificación de la HORA
    if (input.includes('hora') || input.includes('qué hora es')) {
        const ahora = new Date();
        const horaString = ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `Claro, ahora mismo son las ${horaString}.`;
    }

    // 2. Verificación en el objeto de respuestas fijas
    if (responses[input]) {
        return responses[input];
    }

    // 3. Respuesta aleatoria (Fallback)
    const randomIndex = Math.floor(Math.random() * fallbackResponses.length);
    return fallbackResponses[randomIndex];
}

function handleSendMessage() {
    const message = userInput.value;
    if (message.trim() === "") return;

    addMessage(message, 'user');
    userInput.value = "";

    setTimeout(() => {
        const botReply = getBotResponse(message);
        addMessage(botReply, 'bot');
    }, 600);
}

sendBtn.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
});
