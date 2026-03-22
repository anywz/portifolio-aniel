// Seleção dos elementos do DOM para manipulação
const btnMobile = document.getElementById('btn-mobile');
const menu = document.getElementById('menu');
const btnTema = document.getElementById('btn-tema');
const linksNav = document.querySelectorAll('.link-nav');

// Lógica para abrir e fechar o menu hambúrguer no celular
function toggleMenu() {
    menu.classList.toggle('active');
}

btnMobile.addEventListener('click', toggleMenu);

// Garante que o menu feche ao clicar em um link de âncora
linksNav.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
    });
});

// Evento para alternar a classe de tema escuro
btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Tratamento do formulário de contato com validação simples
document.getElementById('formContato').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validação de preenchimento e conferência básica de formato de e-mail
    if (nome && email.includes('@') && mensagem) {
        alert("Mensagem enviada com sucesso!"); 
        this.reset(); // Limpa os campos após o "envio"
    } else {
        alert("Por favor, preencha todos os campos corretamente.");
    }
});