// ===== FIREBASE CONFIG =====
const firebaseConfig = {
  apiKey: "AIzaSyCoWumtsqwtRa8GSBw_hw3M6UibtLu5QxM",
  authDomain: "desain-web-9c785.firebaseapp.com",
  projectId: "desain-web-9c785",
  storageBucket: "desain-web-9c785.firebasestorage.app",
  messagingSenderId: "1019832535506",
  appId: "1:1019832535506:web:0db9d2edc3adf344ece00b",
  measurementId: "G-VFRC7SH3CJ",
};

// ===== IMPORT =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ===== INIT =====
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const googleBtnWrap = document.getElementById("googleBtn");
const authNote = document.getElementById("authNote");
const guestBtn = document.getElementById("guestBtn");

// ===== KALAU SUDAH LOGIN, LANGSUNG KE INDEX =====
onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "index.html";
  }
});

// ===== RENDER TOMBOL GOOGLE =====
googleBtnWrap.innerHTML = `
  <button id="googleLoginBtn" class="google-btn">
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.6 39.6 16.3 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
    Masuk dengan Google
  </button>
`;

// ===== KLIK GOOGLE =====
document.getElementById("googleLoginBtn").addEventListener("click", async () => {
  try {
    authNote.textContent = "Membuka popup Google...";
    authNote.style.color = "var(--dim)";

    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    localStorage.setItem("atha_user", JSON.stringify({
      name: user.displayName,
      email: user.email,
      picture: user.photoURL,
      uid: user.uid,
    }));

    window.location.href = "index.html";
  } catch (error) {
    console.error("Login gagal:", error);
    authNote.textContent = "Login gagal: " + error.message;
    authNote.style.color = "#ff6b6b";
  }
});

// ===== GUEST =====
guestBtn.addEventListener("click", () => {
  localStorage.setItem("atha_user", JSON.stringify({
    name: "Tamu",
    email: "",
    picture: "",
    uid: "guest",
    guest: true,
  }));
  window.location.href = "index.html";
});