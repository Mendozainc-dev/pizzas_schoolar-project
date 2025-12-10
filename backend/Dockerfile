# Imagen base de Node LTS
FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiamos los archivos de dependencias primero (para aprovechar la cache de Docker)
COPY package*.json ./

# Instalamos dependencias de producción
RUN npm install --omit=dev

# Copiamos el resto del código del backend
COPY . .

# Puerto en el que escucha la app (por defecto 3000)
ENV PORT=3000
EXPOSE 3000

# Comando de arranque
CMD ["npm", "start"]
