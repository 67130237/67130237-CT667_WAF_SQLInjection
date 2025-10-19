FROM node:20-alpine

WORKDIR /app

# Copy only package.json first (cache-friendly)
COPY package.json ./

# ใช้ npm install เพื่อไม่ง้อ package-lock.json
RUN npm install --omit=dev

# ค่อย copy โค้ด
COPY src ./src

EXPOSE 3000
CMD ["node", "src/index.js"]
