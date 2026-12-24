FROM node:bookworm

WORKDIR /app

COPY . .

RUN npm i -g pnpm@10 --allow-scripts=pnpm && pnpm i --dangerously-allow-all-builds

EXPOSE 8080

CMD ["pnpm", "start"]
