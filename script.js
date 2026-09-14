const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

function atualizarControleDeTema() {
  const temaClaroAtivo = body.classList.contains('light-mode');
  themeToggleBtn.setAttribute('aria-pressed', String(temaClaroAtivo));
  themeToggleBtn.setAttribute(
    'aria-label',
    temaClaroAtivo ? 'Mudar o site para o tema preto' : 'Mudar o site para o tema branco'
  );
  themeToggleBtn.textContent = temaClaroAtivo ? 'Tema preto' : 'Tema branco';
}

const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
  body.classList.add('light-mode');
}

atualizarControleDeTema();

themeToggleBtn.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
  atualizarControleDeTema();
});