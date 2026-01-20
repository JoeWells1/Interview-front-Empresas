<template>
  <div :class="['login-bg', theme]">
    <!-- Toggle tema -->
    <button class="theme-toggle" @click="toggleTheme">
      {{ theme === 'dark' ? '☀️' : '🌙' }}
    </button>

    <div class="login-card">
      <!-- Logo animado -->
      <div class="logo">
        🍽️
      </div>

      <h1>OfSystem</h1>
      <p class="subtitle">Gestión inteligente para restaurantes</p>

      <!-- SVG gastronómico -->
      <svg
        class="food-svg"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M32 4C20 4 10 14 10 26c0 14 22 34 22 34s22-20 22-34C54 14 44 4 32 4z"
          fill="currentColor"
          opacity="0.15"
        />
      </svg>

      <form @submit.prevent="login">
        <div class="field">
          <input
            v-model="email"
            type="email"
            placeholder="Correo electrónico"
          />
        </div>

        <div class="field">
          <input
            v-model="password"
            type="password"
            placeholder="Contraseña"
          />
        </div>

        <button type="submit" :disabled="loading">
          <span v-if="!loading">Ingresar</span>
          <span v-else class="spinner"></span>
        </button>

        <p v-if="error" class="error">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";

const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);
const theme = ref("dark");

const router = useRouter();

const toggleTheme = () => {
  theme.value = theme.value === "dark" ? "light" : "dark";
};

const login = async () => {
  error.value = "";
  loading.value = true;

  try {
    const res = await api.post("/login", {
      email: email.value,
      password: password.value
    });

    localStorage.setItem("token", res.data.data.token);
    router.push("/empresas");
  } catch (e) {
    error.value = "Credenciales incorrectas";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
/* =====================
   FONDOS
===================== */
.login-bg {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.4s;
}

.login-bg.dark {
  background: linear-gradient(135deg, #1a0f0a, #3b1d12, #7c2d12);
}

.login-bg.light {
  background: linear-gradient(135deg, #fff7ed, #ffedd5, #fed7aa);
}

/* =====================
   TOGGLE TEMA
===================== */
.theme-toggle {
  position: absolute;
  top: 20px;
  right: 20px;
  border: none;
  background: rgba(255,255,255,0.2);
  padding: 8px 10px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
}

/* =====================
   CARD
===================== */
.login-card {
  position: relative;
  width: 380px;
  padding: 34px;
  border-radius: 18px;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(14px);
  box-shadow: 0 0 45px rgba(249, 115, 22, 0.35);
  color: #fff;
  text-align: center;
  overflow: hidden;
}

/* =====================
   LOGO ANIMADO
===================== */
.logo {
  font-size: 42px;
  margin-bottom: 6px;
  animation: pulse 2.2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

/* =====================
   TEXTO
===================== */
h1 {
  margin: 0;
  font-size: 28px;
  color: #ffedd5;
}

.subtitle {
  font-size: 14px;
  margin-bottom: 20px;
  color: #fed7aa;
}

/* =====================
   SVG
===================== */
.food-svg {
  position: absolute;
  bottom: -10px;
  right: -10px;
  width: 120px;
  color: #f59e0b;
}

/* =====================
   CAMPOS
===================== */
.field {
  margin-bottom: 16px;
}

input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  border: none;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

input::placeholder {
  color: #fde68a;
}

input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.18);
}

/* =====================
   BOTÓN
===================== */
button[type="submit"] {
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  font-weight: 600;
  background: linear-gradient(135deg, #f59e0b, #f97316);
  color: #1a0f0a;
  cursor: pointer;
  box-shadow: 0 0 18px rgba(249, 115, 22, 0.8);
}

button:disabled {
  opacity: 0.8;
  cursor: not-allowed;
}

/* =====================
   SPINNER
===================== */
.spinner {
  width: 18px;
  height: 18px;
  border: 3px solid rgba(0,0,0,0.2);
  border-top: 3px solid #1a0f0a;
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* =====================
   ERROR
===================== */
.error {
  margin-top: 14px;
  font-size: 13px;
  color: #fecaca;
}
</style>
