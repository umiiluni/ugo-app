FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

# React defaults to port 3000, but we'll use 3001 to avoid conflict with backend
ENV PORT=3001

CMD ["npm", "start"]
