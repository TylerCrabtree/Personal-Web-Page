  function showError() {
    const errorBox = document.getElementById('error-message');
    errorBox.classList.remove('hidden');

    setTimeout(() => {
      errorBox.classList.add('hidden');
    }, 3000); // disappears after 3 seconds
  }