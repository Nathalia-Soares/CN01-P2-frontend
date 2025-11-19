# Frontend - Sistema de Cadastro de Alunos

Este é um aplicativo React para cadastro de alunos com validação de formulário do lado do cliente.

## Funcionalidades

- Formulário intuitivo para cadastro de alunos
- Validações em tempo real:
  - **Nome Completo**: obrigatório, mínimo 3 caracteres
  - **Usuário de Acesso**: obrigatório, mínimo 4 caracteres, apenas letras, números e underscore
  - **Senha**: obrigatória, mínimo 6 caracteres
  - **E-mail**: obrigatório, formato válido de e-mail
  - **Observação**: campo opcional
- Feedback visual para erros
- Mensagens de sucesso/erro após submissão
- Design responsivo e moderno

## Instalação

1. Instale as dependências:
```bash
npm install
```

## Executar a aplicação

Para iniciar o servidor de desenvolvimento:

```bash
npm start
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StudentForm.js      # Componente do formulário
│   │   └── StudentForm.css     # Estilos do formulário
│   ├── App.js                  # Componente principal
│   ├── App.css                 # Estilos da aplicação
│   ├── index.js                # Ponto de entrada
│   └── index.css               # Estilos globais
├── package.json
└── README.md
```

## Campos do Formulário

- **Nome Completo** (obrigatório)
- **Usuário de Acesso** (obrigatório)
- **Senha** (obrigatório)
- **E-mail** (obrigatório)
- **Observação** (opcional)

## Integração com Backend

O frontend está configurado para se conectar com a API backend em `http://localhost:3001`.

A URL da API pode ser configurada no arquivo `.env`:

```env
REACT_APP_API_URL=http://localhost:3001
```

### Funcionalidades Integradas:

- ✅ Envio de dados para o backend via POST
- ✅ Validação dupla (frontend + backend)
- ✅ Tratamento de erros do servidor
- ✅ Feedback visual de sucesso/erro
- ✅ Mensagens claras para o usuário

## Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```
