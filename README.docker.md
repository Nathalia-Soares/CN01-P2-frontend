# 🐳 Docker - Frontend

## Build da Imagem

```bash
docker build -t alunos-frontend .
```

## Build com URL da API customizada

```bash
docker build -t alunos-frontend \
  --build-arg REACT_APP_API_URL=http://seu-backend:3001 \
  .
```

## Executar Container

```bash
docker run -d \
  -p 3000:3000 \
  -e REACT_APP_API_URL=http://localhost:3001 \
  --name frontend \
  alunos-frontend
```

## Servidor de Desenvolvimento

Este Dockerfile usa o servidor de desenvolvimento do React:

- Node.js 18 Alpine
- Instala dependências
- Inicia com `npm start`
- Hot reload habilitado (em desenvolvimento)
- Porta 3000 (padrão do React)

## Variáveis de Ambiente

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| REACT_APP_API_URL | http://localhost:3001 | URL da API backend |

## Health Check

```bash
curl http://localhost:3000
```

## Logs

```bash
docker logs frontend -f
```

## Tamanho da Imagem

Aproximadamente **400MB**:
- Node.js 18 Alpine
- Dependências do React
- Código fonte

## Tecnologias

- Node.js 18 Alpine
- React 18
- React Development Server
