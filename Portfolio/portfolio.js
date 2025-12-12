// Button alert for all buttons
const buttons = document.querySelectorAll('.card button, .cta-btn');
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    alert('You clicked: ' + btn.textContent);
  });
});

// Highlight active nav link
const navLinks = document.querySelectorAll('nav ul li a');
const currentPage = window.location.pathname.split('/').pop();
navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// --- LOGIN SYSTEM USING LOCALSTORAGE ---
const navLogin = document.getElementById('nav-login');
const navLogout = document.getElementById('nav-logout');

// Check if user is logged in
function checkLogin() {
  const loggedIn = localStorage.getItem('loggedIn');
  if (loggedIn === 'true') {
    navLogin.style.display = 'none';
    navLogout.style.display = 'inline';
  } else {
    navLogin.style.display = 'inline';
    navLogout.style.display = 'none';
  }
}

// Logout function
navLogout.addEventListener('click', () => {
  localStorage.removeItem('loggedIn');
  alert('Logged out successfully');
  window.location.href = 'index.html';
});

// Run on page load
checkLogin();
