<template>
  <RouterView />
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>

<style>
/* Global Reset & Fonts */
:root {
  --primary-color: #42b983;
  --secondary-color: #2c3e50;
  --bg-color: #f0f2f5;
  --text-color: #333;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  line-height: 1.6;
}

* {
  box-sizing: border-box;
}
</style>