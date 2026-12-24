# The image contains the finished, seeded site, so a new container always starts from the same content.

# Everything here runs on the build machine's own processor, even when building for another one.
FROM --platform=$BUILDPLATFORM node:24.24.0-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run seed
RUN STANDALONE=1 npm run build

# sharp and libsql ship a separate binary for each processor, so fetch the ones the image will run on.
FROM --platform=$BUILDPLATFORM node:24.24.0-slim AS binaries
ARG TARGETARCH
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --os=linux --libc=glibc \
  --cpu="$([ "$TARGETARCH" = amd64 ] && echo x64 || echo "$TARGETARCH")"

FROM node:24.24.0-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/data ./data
COPY --from=binaries --chown=node:node /app/node_modules/@img ./node_modules/@img
COPY --from=binaries --chown=node:node /app/node_modules/@libsql ./node_modules/@libsql
USER node
EXPOSE 3000
CMD ["node", "server.js"]
