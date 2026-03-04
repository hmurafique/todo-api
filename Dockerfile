# Base image — Node.js LTS Alpine (chota size ~180MB)
FROM node:20-alpine

# Container ke andar working directory
WORKDIR /app

# Pehle sirf package files copy karo (Docker cache optimization)
COPY package*.json ./

# Dependencies install karo
RUN npm install --production

# Baaki saara code copy karo
COPY . .

# Port expose karo
EXPOSE 3000

# App start karo
CMD ["node", "src/index.js"]

