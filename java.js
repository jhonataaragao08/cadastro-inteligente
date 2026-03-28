const form = document.getElementById('cadastroForm');

const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const confirmarSenha = document.getElementById('confirmarSenha');

const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

const successMessage = document.getElementById('successMessage');

// Regex email
function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Força da senha
senha.addEventListener('input', () => {
    const valor = senha.value;
    let forca = 0;

    if (valor.length >= 6) forca++;
    if (/[A-Z]/.test(valor)) forca++;
    if (/[0-9]/.test(valor)) forca++;
    if (/[^A-Za-z0-9]/.test(valor)) forca++;

    const cores = ['red', 'orange', 'yellow', 'green'];
    const textos = ['Fraca', 'Média', 'Boa', 'Forte'];

    if (valor.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.innerText = '';
        return;
    }

    strengthBar.style.width = (forca * 25) + '%';
    strengthBar.style.background = cores[forca - 1];
    strengthText.innerText = textos[forca - 1];
});

// Submit
form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valido = true;

    // Nome
    if (nome.value.trim() === '') {
        document.getElementById('nome-error').innerText = 'Digite seu nome';
        valido = false;
    } else {
        document.getElementById('nome-error').innerText = '';
    }

    // Email
    if (!emailValido(email.value)) {
        document.getElementById('email-error').innerText = 'Email inválido';
        valido = false;
    } else {
        document.getElementById('email-error').innerText = '';
    }

    // Senha
    if (senha.value.length < 6) {
        document.getElementById('senha-error').innerText = 'Mínimo 6 caracteres';
        valido = false;
    } else {
        document.getElementById('senha-error').innerText = '';
    }

    // Confirmar senha
    if (senha.value !== confirmarSenha.value) {
        document.getElementById('confirmarSenha-error').innerText = 'As senhas não coincidem';
        valido = false;
    } else {
        document.getElementById('confirmarSenha-error').innerText = '';
    }

    // Sucesso
    if (valido) {
        successMessage.classList.remove('hidden');
        form.reset();
        strengthBar.style.width = '0%';
        strengthText.innerText = '';
    }
});