const loginStatus = document.getElementById('loginStatus');
document.getElementById('xLogin').addEventListener('click', () => {
  loginStatus.textContent = 'X sign-in is a visual preview. OAuth setup is required before it can authenticate users.';
});
document.getElementById('googleLogin').addEventListener('click', () => {
  loginStatus.textContent = 'Google sign-in is a visual preview. OAuth setup is required before it can authenticate users.';
});
document.getElementById('applicationForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('formStatus').textContent = 'Preview only: the form has not been sent or saved yet. We will connect the database after the page is online.';
});
