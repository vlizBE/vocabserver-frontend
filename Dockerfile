# Note, this version doesn't need to match the ember-source version we are using, though it should
# be at least as high. What is also important is the node version included, in this case node v20.
FROM madnificent/ember:5.12.0 AS builder

LABEL maintainer="info@redpencil.io"

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN ember build -prod

FROM semtech/static-file-service:0.2.0
COPY --from=builder /app/dist /data