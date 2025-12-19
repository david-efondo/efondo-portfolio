<template>
  <div class="login-container">
    <div class="login-card">
      <h2>David's Portfolio</h2>
      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <input v-model="username" type="text" placeholder="Username" required />
        </div>
        <div class="input-group">
          <input v-model="password" type="password" placeholder="Password" required />
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit">Login</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

const handleLogin = () => {
  if (username.value === 'david' && password.value === 'efondo123') {
    localStorage.setItem('userAuthenticated', true)
    router.push('/portfolio/profile')
  } else {
    error.value = 'Invalid username or password'
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #2c3e50 0%, #42b983 100%);
}

.login-card {
  background: white;
  /* Increased padding for a spacious look */
  padding: 4rem 3rem; 
  border-radius: 16px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.25);
  width: 100%;
  
  /* CHANGE THIS: Increased max-width from 350px to 500px */
  max-width: 500px; 
  text-align: center;
}

h2 {
  /* Larger font size */
  font-size: 2rem; 
  margin-bottom: 2rem;
  color: #2c3e50;
  font-weight: 700;
}

.input-group {
  margin-bottom: 20px;
}

input {
  width: 100%;
  /* Chunkier inputs */
  padding: 16px; 
  font-size: 1.1rem;
  border: 2px solid #e0e0e0; /* Slightly thicker border */
  border-radius: 8px;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

input:focus {
  border-color: #42b983;
  background: #fff;
  outline: none;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

button {
  width: 100%;
  /* Bigger button area */
  padding: 16px; 
  margin-top: 10px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem; /* Larger text */
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s, transform 0.1s;
}

button:hover {
  background-color: #3aa876;
}

button:active {
  transform: scale(0.98);
}

.error {
  color: #e74c3c;
  font-size: 1rem;
  margin-bottom: 15px;
  font-weight: 600;
}
</style>