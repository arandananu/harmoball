// script.js

// Importar las funciones necesarias
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA8SVJXOKyxUvnQMJ5s53NNehf77dnwaiQ",
  authDomain: "harmoball-50750.firebaseapp.com",
  projectId: "harmoball-50750",
  storageBucket: "harmoball-50750.firebasestorage.app",
  messagingSenderId: "419607576071",
  appId: "1:419607576071:web:b87d33b687c678900034a2"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Evento de envío del formulario
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const level = document.getElementById("level").value.trim();

  try {
    await addDoc(collection(db, "players"), {
      name,
      level,
      date: new Date()
    });

    alert("Jugador registrado correctamente 🎶");
    document.getElementById("registerForm").reset();

  } catch (error) {
    console.error("Error al registrar jugador:", error);
    alert("Hubo un error al registrar 😅");
  }
});
