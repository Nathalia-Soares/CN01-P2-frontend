# Dockerfile para Frontend - React (Development Server)
FROM node:18-alpine

# Informações do container
LABEL maintainer="Sistema de Cadastro de Alunos"
LABEL description="Frontend - React Application"

# Criar diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências (usar npm install ao invés de npm ci para mais compatibilidade)
RUN npm install --legacy-peer-deps

# Copiar código fonte
COPY . .

# Argumento para URL da API (pode ser sobrescrito no build)
ARG REACT_APP_API_URL=http://localhost:3001
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Variável para porta (Azure usa 8080)
ENV PORT=8080

# Expor porta 8080 para Azure
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8080', (res) => { process.exit(res.statusCode === 200 ? 0 : 1); })"

# Comando para iniciar o servidor de desenvolvimento
CMD ["npm", "start"]
