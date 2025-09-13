# Usa a imagem oficial do Node.js
FROM node:18

# Cria e define o diretório de trabalho
WORKDIR /usr/src/app

# Copia package.json e package-lock.json
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante do código
COPY . .

# Expõe a porta em que o aplicativo está rodando
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["npm", "run", "start:prod"]
