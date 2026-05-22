const togglePassword = document.getElementById("togglePassword");
const passwordField = document.getElementById("password");
const loginForm = document.getElementById("loginForm");
const loginBtn = document.getElementById("loginBtn");

// Toggle contraseña
togglePassword.addEventListener("click", () => {
  if (passwordField.type === "password") {
    passwordField.type = "text";
    togglePassword.classList.remove("fa-eye");
    togglePassword.classList.add("fa-eye-slash");
  } else {
    passwordField.type = "password";
    togglePassword.classList.remove("fa-eye-slash");
    togglePassword.classList.add("fa-eye");
  }
});

// Simulación de envío (puedes conectar después con backend)
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const originalText = loginBtn.textContent;
  loginBtn.innerHTML = `
    <i class="fas fa-spinner fa-spin"></i> INGRESANDO...
  `;
  loginBtn.disabled = true;

  // Simulación de carga
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1800);
});
