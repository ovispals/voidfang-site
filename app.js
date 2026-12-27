
const loginStatus = document.getElementById('loginStatus');

document.getElementById('xLogin').addEventListener('click', () => {
  loginStatus.textContent = 'X sign-in requires OAuth setup.';
});

document.getElementById('googleLogin').addEventListener('click', () => {
  loginStatus.textContent = 'Google sign-in requires OAuth setup.';
});

document.getElementById('applicationForm').addEventListener('submit', async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formStatus = document.getElementById('formStatus');
  const submitButton = form.querySelector('[type="submit"]');

  const formData = new FormData(form);

  const data = {
    wallet_address: formData.get('wallet_address'),
    email: formData.get('email'),
    twitter_username: formData.get('twitter_username'),
    discord_username: formData.get('discord_username')
  };

  formStatus.textContent = 'Submitting...';
  if (submitButton) submitButton.disabled = true;

  try {
    const response = await fetch('https://voidfang-api.YOUR-SUBDOMAIN.workers.dev/api/whitelist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Submission failed');
    }

    formStatus.textContent = 'Successfully submitted!';
    form.reset();

  } catch (error) {
    formStatus.textContent = 'Submission failed. Please try again.';
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
