// Validação simples do formulário de contato.
// Mantém o comportamento original: alertas para nome/e-mail inválidos
// e registro dos valores no console.
const btn = document.querySelector('#btnEnviar');

if (btn) {
    btn.addEventListener('click', function (e) {
        e.preventDefault(); // bloqueia o envio

        const nome = document.querySelector('#nome');
        const valorNome = nome ? nome.value.trim() : '';

        if (valorNome !== '') {
            console.log(valorNome);
        } else {
            alert('Você precisa escrever seu nome');
        }

        const email = document.querySelector('#email');
        const valorEmail = email ? email.value.trim() : '';

        if (valorEmail.includes('@') && valorEmail.includes('.com')) {
            console.log(valorEmail);
        } else {
            alert('Você precisa de um e-mail válido');
        }

        const mensagem = document.querySelector('#mensagem');
        const valorMensagem = mensagem ? mensagem.value.trim() : '';

        if (valorMensagem !== '') {
            console.log(valorMensagem);
        } else {
            alert('Você precisa escrever uma mensagem');
        }
    });
}
