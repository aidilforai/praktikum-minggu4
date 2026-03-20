const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

darkToggleBtn.addEventListener('click', function() {
  // Toggle class dark-mode di body
  body.classList.toggle('dark-mode');

  // Cek apakah dark mode sekarang aktif
  const isDarkMode = body.classList.contains('dark-mode');

  // Update teks tombol
  if (isDarkMode) {
    darkToggleBtn.textContent = '☀️ Light Mode';
  } else {
    darkToggleBtn.textContent = '🌙 Dark Mode';
  }
});
