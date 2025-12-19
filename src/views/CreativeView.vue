<script setup>
import { ref, nextTick } from 'vue';

// --- STATE ---
const userInput = ref('');
const chatContainer = ref(null);
const isTyping = ref(false);

const messages = ref([
  { 
    id: 1, 
    text: "Quack! I'm your debugging assistant. Explain the bug to me simply.", 
    sender: 'duck',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
]);

// --- DUCK LOGIC ---
const duckResponses = [
  "Quack. Have you checked the console logs?",
  "Is it possible you missed a semicolon or bracket?",
  "Have you tried turning it off and on again?",
  "What does the error message actually say?",
  "Explain the logic to me line by line.",
  "Check your variable scope. Is that variable actually defined there?",
  "Maybe it's a caching issue? Try a hard refresh.",
  "Quack! That sounds tricky. Have you checked the documentation?",
  "Are you sure the API is returning the data you expect?",
  "Take a deep breath. Now, what *should* happen vs what *is* happening?"
];

const sendMessage = async () => {
  const text = userInput.value.trim();
  if (!text) return;

  // 1. User Message
  messages.value.push({
    id: Date.now(),
    text: text,
    sender: 'user',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  userInput.value = '';
  await scrollToBottom();

  // 2. Duck Response
  isTyping.value = true;
  setTimeout(async () => {
    const randomResponse = duckResponses[Math.floor(Math.random() * duckResponses.length)];
    messages.value.push({
      id: Date.now() + 1,
      text: randomResponse,
      sender: 'duck',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    isTyping.value = false;
    await scrollToBottom();
  }, 1000 + Math.random() * 1000);
};

const scrollToBottom = async () => {
  await nextTick();
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }
};
</script>

<template>
  <div class="duck-wrapper">
    <div class="duck-card">
      
      <div class="card-header">
        <div class="header-left">
            <div class="duck-avatar">🦆</div>
            <div class="header-info">
            <h3>Rubber Duck v1.0</h3>
            <div class="status-dot"><span class="dot"></span> Online</div>
            </div>
        </div>
      </div>

      <div class="chat-window" ref="chatContainer">
        <div 
          v-for="msg in messages" 
          :key="msg.id" 
          class="message-row"
          :class="msg.sender"
        >
          <div class="bubble-group">
            <div class="bubble">{{ msg.text }}</div>
            <span class="timestamp">{{ msg.timestamp }}</span>
          </div>
        </div>

        <div v-if="isTyping" class="message-row duck">
          <div class="bubble typing">
            <span>.</span><span>.</span><span>.</span>
          </div>
        </div>
      </div>

      <div class="input-area">
        <div class="input-wrapper">
            <input 
            v-model="userInput" 
            @keyup.enter="sendMessage"
            type="text" 
            placeholder="Describe your bug..." 
            autocomplete="off"
            />
            <button @click="sendMessage" :disabled="!userInput.trim()">
            <span class="send-icon">➤</span>
            </button>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* WRAPPER: Now fills the parent container completely */
.duck-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 90vh; /* Takes full viewport height */
  background-color: #f4f4f9;
  font-family: 'Segoe UI', sans-serif;
  overflow: hidden; /* Prevents double scrollbars */
}

/* CARD UI: Now Full Size */
.duck-card {
  width: 100%;
  height: 100%;
  max-width: none; /* Removes the width limit */
  background: white;
  display: flex;
  flex-direction: column;
  box-shadow: none; /* Removed shadow since it fills screen */
  border-radius: 0; /* Removed radius for full screen feel */
}

/* HEADER */
.card-header {
  background: #FFD700;
  padding: 15px 30px; /* Increased padding */
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e6c200;
  flex-shrink: 0; /* Prevents header from shrinking */
}

.header-left {
    display: flex;
    align-items: center;
    gap: 15px;
}

.duck-avatar {
  font-size: 2rem;
  background: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-info h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #333;
  font-weight: 700;
}

.status-dot {
  font-size: 0.85rem;
  color: #555;
  display: flex;
  align-items: center;
  gap: 5px;
}

.dot {
  width: 8px;
  height: 8px;
  background: #2ecc71;
  border-radius: 50%;
  display: inline-block;
}

/* CHAT AREA */
.chat-window {
  flex: 1; /* Takes all available space */
  padding: 20px 10%; /* Adds horizontal padding for readability on wide screens */
  background: #f9f9f9;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
  scroll-behavior: smooth;
}

.message-row {
  display: flex;
  width: 100%;
}

.message-row.duck { justify-content: flex-start; }
.message-row.user { justify-content: flex-end; }

.bubble-group {
  max-width: 600px; /* Keeps text readable on huge screens */
  display: flex;
  flex-direction: column;
}

.bubble {
  padding: 15px 20px;
  border-radius: 18px;
  font-size: 1rem;
  line-height: 1.5;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.duck .bubble {
  background: white;
  color: #333;
  border-bottom-left-radius: 4px;
  border: 1px solid #eee;
}

.user .bubble {
  background: #333;
  color: white;
  border-bottom-right-radius: 4px;
}

.timestamp {
  font-size: 0.7rem;
  color: #999;
  margin-top: 4px;
  margin-left: 5px;
  margin-right: 5px;
}

/* TYPING ANIMATION */
.typing span {
  animation: blink 1.4s infinite both;
  font-size: 1.5rem;
  margin: 0 2px;
}

@keyframes blink {
  0% { opacity: 0.2; }
  20% { opacity: 1; }
  100% { opacity: 0.2; }
}

/* INPUT AREA */
.input-area {
  padding: 20px 10%; /* Matches chat window padding */
  background: white;
  border-top: 1px solid #eee;
  flex-shrink: 0;
}

.input-wrapper {
    display: flex;
    gap: 15px;
    align-items: center;
    max-width: 1000px; /* Prevents input from getting awkwardly wide */
    margin: 0 auto;
    width: 100%;
}

input {
  flex: 1;
  padding: 15px 20px;
  border: 1px solid #ddd;
  border-radius: 30px;
  font-size: 1rem;
  outline: none;
  background: #f9f9f9;
}

input:focus {
  border-color: #FFD700;
  background: #fff;
}

button {
  background: #333;
  color: white;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: transform 0.1s;
}

button:active {
  transform: scale(0.95);
}

button:disabled {
  background: #eee;
  color: #aaa;
  cursor: not-allowed;
}
</style>