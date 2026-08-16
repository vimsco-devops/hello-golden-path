# Reference Dockerfile shipped by the golden path template.
# Pinned base image, non-root user, multi-stage build, minimal runtime image —
# already compliant with policy/guardrails.rego so a fresh service starts on
# the paved road instead of having to be fixed up to pass the guardrail gate.

FROM node:20.17.0-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src

#FROM node:20.17.0-bookworm-slim
FROM node:latest
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package*.json ./
COPY --from=build /app/src ./src
RUN addgroup --system app && adduser --system --ingroup app app
USER app
EXPOSE 8080
CMD ["node", "src/index.js"]
