<template>
  <div class="dashboard-container">
    <aside class="sidebar">
      <div class="logo">MyPortfolio</div>
      <nav>
        <RouterLink to="/portfolio/profile">Profile</RouterLink>
        <RouterLink to="/portfolio/showcase">Showcase</RouterLink>
        <RouterLink to="/portfolio/creative">Rubber Duck v1.0</RouterLink>
        <RouterLink to="/portfolio/contact">Contact</RouterLink>
      </nav>
      <button @click="logout" class="logout-btn">Logout</button>
    </aside>

    <main class="content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  localStorage.removeItem('userAuthenticated')
  router.push('/login')
}
</script>

<style scoped>
/* Polished CSS Styles */
.dashboard-container {
  display: flex;
  min-height: 100vh;
}

/* Sidebar Styles */
.sidebar {
  width: 260px;
  background-color: #2c3e50;
  color: #ecf0f1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #42b983;
  margin-bottom: 40px;
  text-align: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #34495e;
}

nav a {
  color: #bdc3c7;
  text-decoration: none;
  padding: 12px 15px;
  margin-bottom: 8px;
  border-radius: 6px;
  display: block;
  transition: all 0.3s;
}

nav a:hover {
  background-color: #34495e;
  color: white;
  padding-left: 20px; /* Slide effect */
}

nav a.router-link-active {
  background-color: #42b983;
  color: white;
}

.logout-btn {
  margin-top: auto;
  padding: 12px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s;
}

.logout-btn:hover {
  background-color: #c0392b;
}

/* Content Area */
.content {
  flex: 1;
  padding: 40px;
  background-color: #f0f2f5;
  overflow-y: auto;
}

/* Page Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>