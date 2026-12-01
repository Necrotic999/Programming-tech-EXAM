FROM alpine:3.20 AS build
RUN apk add --no-cache nodejs npm
WORKDIR /app
COPY package*.json ./

RUN npm install
COPY tsconfig*.json nest-cli.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM alpine:3.20
RUN apk add --no-cache nodejs
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./

RUN adduser -D appuser
USER appuser
EXPOSE 3000
CMD ["node", "dist/main.js"]
