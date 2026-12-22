# syntax=docker/dockerfile:1.6
#
# Build with the kickside repo as the context:
#   DOCKER_BUILDKIT=1 docker build --platform linux/amd64 -t wippy-kickside:dev .
#
# The image ships app/ at the current git SHA using the published versions in
# the application's single app/wippy.lock.

# The web-build stage mirrors the repo layout: the main app aliases
# @widgets to ../../../../platform/widgets/ui/src (vite.config), so that
# subtree must sit at the same relative position as in the monorepo.
FROM docker.io/node:22-bookworm-slim AS web-build
WORKDIR /src
COPY app/frontend/applications/main/package.json app/frontend/applications/main/package-lock.json ./app/frontend/applications/main/
# app-main consumes @kickside/ui-kit through a `./.wippy/npm/@*/*` workspaces
# glob, and its lockfile pins that workspace, so the package has to be in place
# before `npm ci` can link it. `make ui-kit` materializes it from the published
# .wapp; here the identical tree is copied straight out of the monorepo, which
# keeps the web build free of a hub token.
COPY platform/ui-kit/package/ ./app/frontend/applications/main/.wippy/npm/@kickside/ui-kit/
RUN --mount=type=cache,target=/root/.npm \
    cd app/frontend/applications/main && npm ci
COPY app/frontend/ ./app/frontend/
COPY app/templates/plugin/ui/web-host.import-map.snapshot.json ./app/templates/plugin/ui/
COPY platform/widgets/ui/ ./platform/widgets/ui/
RUN cd app/frontend/applications/main \
    && npm run build -- --outDir /src/static-dist --emptyOutDir

FROM docker.io/ubuntu:24.04 AS wippy-dl
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends ca-certificates curl jq \
    && rm -rf /var/lib/apt/lists/*
# Match the runtime used by CI, release packing, and app deployment.
ARG WIPPY_VERSION=0.3.77a
ARG WIPPY_CHANNEL=stable
ARG WIPPY_HUB_URL=https://hub.prod.wippy.cloud
RUN meta=$(curl --proto '=https' --tlsv1.2 -fsSL --retry 3 "$WIPPY_HUB_URL/api/v1/releases/$WIPPY_VERSION?channel=$WIPPY_CHANNEL") \
    && expected=$(printf '%s' "$meta" | jq -r '.assets[] | select(.platform=="linux" and .arch=="amd64") | .sha256' | head -n1) \
    && test -n "$expected" \
    && curl --proto '=https' --tlsv1.2 -fsSL --retry 3 -o /usr/local/bin/wippy \
        "$WIPPY_HUB_URL/api/v1/releases/$WIPPY_VERSION/download/linux/amd64?channel=$WIPPY_CHANNEL" \
    && actual=$(sha256sum /usr/local/bin/wippy | cut -d' ' -f1) \
    && test "$actual" = "$expected" \
    && chmod +x /usr/local/bin/wippy

FROM docker.io/node:22-bookworm-slim AS app-check
WORKDIR /app
COPY app/package.json app/package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts --no-audit --no-fund
COPY app/ ./
RUN node scripts/check-dependency-pins.mjs --app-dir . && touch /dependency-pins.ok

FROM docker.io/ubuntu:24.04 AS app-validate
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY --from=wippy-dl /usr/local/bin/wippy /usr/local/bin/wippy
COPY --from=app-check /dependency-pins.ok /dependency-pins.ok
WORKDIR /app
COPY app/ ./
FROM app-validate AS app-install
# The kickside/* hub modules are private: wippy install authenticates with a
# hub token passed as a BuildKit secret (never written to a layer; login and
# logout happen inside a single RUN).
# `update` also materializes build-time artifacts under /app/.wippy/npm. The
# web-build stage owns these artifacts. Leaving the directory in the runtime
# image blocks activation because rename cannot replace a lower-layer directory.
RUN --mount=type=secret,id=wippy_token \
    wippy auth login --token "$(cat /run/secrets/wippy_token)" \
    && wippy init \
    && wippy update \
    && wippy auth logout \
    && mkdir -p /app/.wippy/uploads \
    && rm -rf /app/.wippy/npm

FROM docker.io/ubuntu:24.04
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY --from=wippy-dl /usr/local/bin/wippy /usr/local/bin/wippy
RUN useradd -m -u 10001 kickside \
    && mkdir -p /data \
    && chown kickside:kickside /data
WORKDIR /app
COPY --from=app-install --chown=kickside:kickside /app ./
COPY --from=web-build --chown=kickside:kickside /src/static-dist ./static/app/main
USER kickside
ENV HOME=/home/kickside
VOLUME ["/data"]
EXPOSE 8085
ENTRYPOINT ["wippy"]
CMD ["run", "-c", "--profile", "postgres", "--set", "vars.instance_data_dir=/data"]
