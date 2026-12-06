FROM node:22-alpine
WORKDIR /app
COPY server.js mcp-stdio.js skill.json package.json ecosystem.config.cjs ./
COPY lib ./lib
COPY data ./data
ENV NODE_ENV=production
# Inside a container the service must listen on every interface (the default is this computer only).
ENV SKILL_HOST=0.0.0.0
EXPOSE 8100
# 容器生产环境请通过 -e 注入 SKILL_API_KEYS 与 CORS_ORIGINS
CMD ["node", "server.js"]
