<template>
  <div class="page">
    <h1>Contact Me</h1>
    <div class="form-container">
      <form @submit.prevent="submitForm" class="contact-form">
        <label>Name:</label>
        <input v-model="form.name" type="text" required placeholder="Your Name" />
        
        <label>Email:</label>
        <input v-model="form.email" type="email" required placeholder="Your Email" />
        
        <label>Message:</label>
        <textarea v-model="form.message" required placeholder="How can I help you?"></textarea>
        
        <button type="submit">Send Message</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({ name: '', email: '', message: '' })

const submitForm = () => {
  alert(`Thank you ${form.name}! Your message has been received.`)
  // Reset form
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<style scoped>
.page {
  max-width: 600px;
  margin: 0 auto;
}

.form-container {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #2c3e50;
}

input, textarea {
  width: 100%;
  padding: 12px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-family: inherit;
  font-size: 1rem;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #42b983;
}

button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  transition: background 0.2s;
  width: 100%;
}

button:hover {
  background-color: #3aa876;
}
</style>