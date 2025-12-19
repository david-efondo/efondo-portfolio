<template>
  <div class="page">
    <h1>Profile</h1>
    <div class="profile-card">
      <img src="@/assets/profile.png" alt="Profile Photo" class="avatar" />
      <h2>David Efondo</h2>
      <p class="bio">
        Motivated and detail-oriented Computer Engineer with hands-on experience in building applications through academic projects, internships, and
        personal initiatives. Passionate about clean code, performance optimization, and learning new technologies.
      </p>
      <div class="socials">
        <a href="https://github.com/david-efondo">GitHub</a> | <a href="https://www.linkedin.com/in/david-efondo/">LinkedIn</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 800px;
  margin: 0 auto;
}

.profile-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  text-align: center;
}

.avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #42b983;
  margin-bottom: 20px;
}

h2 {
  margin: 10px 0;
  color: #2c3e50;
}

.bio {
  color: #7f8c8d;
  font-size: 1.1rem;
  margin-bottom: 20px;
  line-height: 1.6;
}

.socials a {
  color: #42b983;
  text-decoration: none;
  margin: 0 10px;
  font-weight: bold;
}

.socials a:hover {
  text-decoration: underline;
}
</style>