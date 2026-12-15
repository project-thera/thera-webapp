ARG RUBY_VERSION=4.0.10
ARG NODE_VERSION=26

FROM node:${NODE_VERSION}-alpine AS node

FROM ruby:${RUBY_VERSION}-alpine

ARG NODE_VERSION
ARG RAILS_VERSION=8.1
ARG USR=appuser
ARG GRP=appgroup
ARG UID=1000
ARG GID=1000
ARG RAILS_APP=/usr/local/app

RUN apk update && apk add --no-cache \
  build-base \
  git \
  mariadb-dev \
  shared-mime-info \
  sudo \
  tzdata \
  gcompat \
  libstdc++ \
  python3 \
  graphviz \
  font-noto \
  fontconfig \
  yaml-dev \
  zlib-dev \
  libffi-dev

COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -sf ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
 && ln -sf ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
 && npm install -g yarn@1.22.22

RUN fc-cache -f

RUN addgroup --gid "${GID}" -S "${GRP}"

RUN adduser \
  --home "/home/${USR}" \
  --gecos "" \
  --shell "/bin/sh" \
  --ingroup "${GRP}" \
  --disabled-password \
  --uid "${UID}" \
  "${USR}"

RUN echo "${USR} ALL=(ALL) NOPASSWD: ALL" > /etc/sudoers
RUN mkdir -p ${RAILS_APP} && chown "${USR}:${GRP}" ${RAILS_APP} -R

USER ${UID}:${GID}

RUN echo 'gem: --no-document' >> ~/.gemrc

WORKDIR ${RAILS_APP}

CMD ["sh", "-c", "./docker/development/web/start.sh"]
