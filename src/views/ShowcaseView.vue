<template>
  <div class="page">
    <h1>My Projects</h1>
    <div class="gallery">
      <div v-for="project in projects" :key="project.id" class="card">
        <h3>{{ project.title }}</h3>
        <p class="tech-stack"><strong>Tech:</strong> {{ project.tech }}</p>
        <p>{{ project.description }}</p>
        
        <a :href="project.githubLink" target="_blank" class="github-btn">
          View Code on GitHub
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const projects = ref([
  { 
    id: 1, 
    title: 'WristCraft', 
    tech: 'HTML, CSS, JavaScript, PHP, MySQL (No Frameworks)',
    description: 'An E-Commerce website for selling watches featuring a full admin dashboard for user, product, and order management.',
    githubLink: 'https://github.com/david-efondo/WristCraft' 
  },
  { 
    id: 2, 
    title: 'CWOP Patient Management System', 
    tech: 'HTML, CSS, JS, PHP, MySQL, Bootstrap',
    description: 'A database system for tracking patient information used during medical missions.',
    githubLink: 'https://github.com/david-efondo/cwopdb' 
  },
  { 
    id: 3, 
    title: 'Leave Management System', 
    tech: 'Java, JSP, MySQL, Bootstrap',
    description: 'A web-based system allowing users to register, log in, and manage their leave requests efficiently.',
    githubLink: 'https://github.com/david-efondo/Leave-Management-System' 
  },
  { 
    id: 4, 
    title: 'Mobile Trash Bin System', 
    tech: 'Arduino C/C++, RemoteXY',
    description: 'Autonomous navigation system using line sensors and ultrasonic triggers for a servo-controlled lid.',
    githubLink: 'https://github.com/david-efondo/Mobile-Trash-Bin-System' 
  }
])
</script>

<style scoped>
.page {
  max-width: 1000px;
  margin: 0 auto;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
  margin-top: 20px;
}

.card {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  transition: transform 0.3s, box-shadow 0.3s;
  border-top: 4px solid #42b983;
  display: flex;
  flex-direction: column;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.card h3 {
  margin-top: 0;
  margin-bottom: 10px;
  color: #2c3e50;
}

.tech-stack {
  font-size: 0.9rem;
  color: #42b983;
  margin-bottom: 10px;
  font-style: italic;
}

.card p {
  color: #7f8c8d;
  flex-grow: 1;
  margin-bottom: 20px;
  line-height: 1.5;
}

/* Button Styling */
.github-btn {
  display: inline-block;
  text-align: center;
  background-color: #24292e;
  color: white;
  padding: 10px 15px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.2s;
}

.github-btn:hover {
  background-color: #444d56;
}
</style>