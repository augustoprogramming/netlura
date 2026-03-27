document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Verifica se há um tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = '☀️'; // Sol para modo claro
    } else {
        themeToggle.textContent = '🌙'; // Lua para modo escuro
    }

    // Alterna o tema ao clicar no botão
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        themeToggle.textContent = isLight ? '☀️' : '🌙';
        // Salva a preferência no localStorage
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // Armazena perfil ativo (nome + imagem) ao selecionar um perfil
    const profileCards = document.querySelectorAll('.profile');
    profileCards.forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');
            const name = card.querySelector('figcaption');
            if (img && name) {
                localStorage.setItem('perfilAtivoNome', name.textContent.trim());
                localStorage.setItem('perfilAtivoImagem', img.src);
            }
        });
    });
});