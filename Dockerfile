# syntax=docker/dockerfile:1
# ---------- Build : Hugo extended ----------
FROM alpine:3 AS build
ARG HUGO_VERSION=0.172.2
ARG TARGETARCH
RUN apk add --no-cache curl libc6-compat libstdc++ \
 && ARCH="${TARGETARCH:-amd64}" \
 && curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-${ARCH}.tar.gz" \
    | tar -xz -C /usr/local/bin hugo \
 && hugo version
WORKDIR /src
COPY . .
ENV HUGO_ENVIRONMENT=production
RUN hugo --gc --minify --destination /public

# ---------- Runtime : nginx statique ----------
FROM nginx:1-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /public /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q --spider http://127.0.0.1/healthz || exit 1
