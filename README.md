# Projeto_FullStack

Projeto didatico com HTML, CSS e JavaScript no Front-end, Node.js e Express no Back-end e MySQL no banco de dados (XAMPP).

## Requisitos

- Node.js instalado
- XAMPP instalado (Apache e MySQL)
- Navegador atualizado
- Visual Studio Code

## Como executar o projeto

1. Inicie o **Apache** e o **MySQL** no painel do XAMPP.
2. Abra o **phpMyAdmin**, crie o banco e importe o arquivo `database/loja.sql`.
3. Configure o arquivo `.env` na raiz do projeto com os dados do banco:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=loja
PORT=3000
```

4. Instale as dependencias no terminal:

```bash
npm install
```

5. Inicie o servidor:

```bash
npm start
```

6. Acesse no navegador: `http://localhost:3000`

## Prints da Entrega

### 1. Requisicoes de Login e API (Insomnia)
![Requisicao 1](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132340.png)
![Requisicao 2](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132530.png)
![Requisicao 3](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132619.png)
![Requisicao 4](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132656.png)
![Requisicao 5](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132732.png)
![Requisicao 6](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132802.png)
![Requisicao 7](Prints/Aquisições/Captura%20de%20tela%202026-12-08%20132840.png)

### 2. Tela de Login
![Tela de Login](Prints/Telas/Captura%20de%20tela%202026-12-08%20133130.png)

### 3. Validacao no Front-end
![Validacao Front-end](Prints/Validacao/Captura%20de%20tela%202026-12-08%20133226.png)

### 4. Tabela de Usuarios no Banco de Dados (MySQL)
![Tabela Usuarios](Prints/Banco_de_Dados/Captura%20de%20tela%202026-12-08%20133622.png)
