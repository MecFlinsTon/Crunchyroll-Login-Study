const formularioCadastro = document.querySelector("#cadastro-form");

const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoSenha = document.querySelector("#senha");
const campoConfirmarSenha = document.querySelector("#confirmar-senha");
const campoTermos = document.querySelector("#termos");

const botaoMostrarSenha = document.querySelector("#mostrar-senha");
const botaoMostrarConfirmacao = document.querySelector(
    "#mostrar-confirmacao"
);

const mensagem = document.querySelector("#mensagem");

botaoMostrarSenha.addEventListener("click", function () {
    alternarVisibilidadeSenha(
        campoSenha,
        botaoMostrarSenha
    );
});

botaoMostrarConfirmacao.addEventListener("click", function () {
    alternarVisibilidadeSenha(
        campoConfirmarSenha,
        botaoMostrarConfirmacao
    );
});

formularioCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    limparErros();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const senha = campoSenha.value;
    const confirmarSenha = campoConfirmarSenha.value;

    if (
        nome === "" ||
        email === "" ||
        senha === "" ||
        confirmarSenha === ""
    ) {
        exibirMensagem(
            "Preencha todos os campos obrigatórios.",
            "erro"
        );

        marcarCamposVazios();

        return;
    }

    if (nome.length < 3) {
        exibirMensagem(
            "Digite um nome com pelo menos 3 caracteres.",
            "erro"
        );

        campoNome.classList.add("campo-invalido");
        campoNome.focus();

        return;
    }

    if (!validarEmail(email)) {
        exibirMensagem(
            "Digite um endereço de e-mail válido.",
            "erro"
        );

        campoEmail.classList.add("campo-invalido");
        campoEmail.focus();

        return;
    }

    if (senha.length < 6) {
        exibirMensagem(
            "A senha deve possuir pelo menos 6 caracteres.",
            "erro"
        );

        campoSenha.classList.add("campo-invalido");
        campoSenha.focus();

        return;
    }

    if (senha !== confirmarSenha) {
        exibirMensagem(
            "As senhas digitadas não são iguais.",
            "erro"
        );

        campoSenha.classList.add("campo-invalido");
        campoConfirmarSenha.classList.add("campo-invalido");
        campoConfirmarSenha.focus();

        return;
    }

    if (!campoTermos.checked) {
        exibirMensagem(
            "Você precisa aceitar os termos para continuar.",
            "erro"
        );

        campoTermos.focus();

        return;
    }

    exibirMensagem(
        "Conta criada para demonstração! Nenhum dado foi armazenado.",
        "sucesso"
    );

    formularioCadastro.reset();

    campoSenha.type = "password";
    campoConfirmarSenha.type = "password";

    botaoMostrarSenha.textContent = "Mostrar";
    botaoMostrarConfirmacao.textContent = "Mostrar";
});

function validarEmail(email) {
    const expressaoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expressaoEmail.test(email);
}

function alternarVisibilidadeSenha(campo, botao) {
    const senhaEstaVisivel = campo.type === "text";

    campo.type = senhaEstaVisivel
        ? "password"
        : "text";

    botao.textContent = senhaEstaVisivel
        ? "Mostrar"
        : "Ocultar";
}

function exibirMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = "mensagem";
    mensagem.classList.add(tipo);
}

function limparErros() {
    mensagem.textContent = "";
    mensagem.className = "mensagem";

    campoNome.classList.remove("campo-invalido");
    campoEmail.classList.remove("campo-invalido");
    campoSenha.classList.remove("campo-invalido");
    campoConfirmarSenha.classList.remove("campo-invalido");
}

function marcarCamposVazios() {
    const campos = [
        campoNome,
        campoEmail,
        campoSenha,
        campoConfirmarSenha
    ];

    campos.forEach(function (campo) {
        if (campo.value.trim() === "") {
            campo.classList.add("campo-invalido");
        }
    });
}