// Define o endereco base da API de usuarios.
const API_USUARIOS = 'http://localhost:3000/api/usuarios';

// Guarda referencias dos elementos HTML que serao utilizados.
const formLogin = document.getElementById('formLogin');
const tituloAcesso = document.getElementById('tituloAcesso');
const campoNome = document.getElementById('campoNome');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');
const btnEntrar = document.getElementById('btnEntrar');
const btnAlternar = document.getElementById('btnAlternar');

// Controla se o formulario esta em modo login ou cadastro.
let modoCadastro = false;

// Exibe uma mensagem na pagina e aplica uma classe visual.
function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// Alterna entre a tela de login e a tela de cadastro de usuario.
btnAlternar.addEventListener('click', () => {
    modoCadastro = !modoCadastro;
    formLogin.reset();
    mostrarMensagem('');

    if (modoCadastro) {
        tituloAcesso.textContent = 'Cadastrar usuario';
        campoNome.hidden = false;
        nome.required = true;
        btnEntrar.textContent = 'Cadastrar';
        btnAlternar.textContent = 'Voltar para login';
    } else {
        tituloAcesso.textContent = 'Entrar';
        campoNome.hidden = true;
        nome.required = false;
        btnEntrar.textContent = 'Entrar';
        btnAlternar.textContent = 'Criar conta';
    }
});

// Envia os dados de login ou cadastro para a API.
formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // Impede o recarregamento da pagina.

    const rota = modoCadastro ? `${API_USUARIOS}/cadastrar` : `${API_USUARIOS}/login`;

    const dados = {
        email: email.value.trim(),
        senha: senha.value
    };

    if (modoCadastro) {
        dados.nome = nome.value.trim();
    }

    try {
        const resposta = await fetch(rota, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.info || 'Erro ao realizar acesso.');
        }

        // Salva os dados do usuario logado no navegador.
        localStorage.setItem('usuarioLogado', JSON.stringify(resultado));

        mostrarMensagem('Acesso realizado com sucesso! Redirecionando...');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 800);
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});
