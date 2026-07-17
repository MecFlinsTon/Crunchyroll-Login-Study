const formulario = document.querySelector("#login-form");
const campoEmail = document.querySelector("#email");
const campoSenha = document.querySelector("#senha");
const botaoMostrarSenha = document.querySelector("#mostrar-senha");
const mensagem = document.querySelector("#mensagem");

botaoMostrarSenha.addEventListener("click", function () {
    const senhaEstaVisivel = campoSenha.type === "text";

    campoSenha.type = senhaEstaVisivel ? "password" : "text";

    botaoMostrarSenha.textContent = senhaEstaVisivel
        ? "Mostrar"
        : "Ocultar";
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const email = campoEmail.value.trim();
    const senha = campoSenha.value.trim();

    mensagem.className = "mensagem";

    if (email === "" || senha === "") {
        exibirMensagem(
            "Preencha todos os campos.",
            "erro"
        );

        return;
    }

    if (!validarEmail(email)) {
        exibirMensagem(
            "Digite um endereço de e-mail válido.",
            "erro"
        );

        return;
    }

    if (senha.length < 6) {
        exibirMensagem(
            "A senha precisa ter pelo menos 6 caracteres.",
            "erro"
        );

        return;
    }

    exibirMensagem(
        "Formulário validado! Este projeto não realiza login real.",
        "sucesso"
    );

    formulario.reset();

    campoSenha.type = "password";
    botaoMostrarSenha.textContent = "Mostrar";
});

function validarEmail(email) {
    const expressaoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expressaoEmail.test(email);
}

function exibirMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.classList.add(tipo);
}