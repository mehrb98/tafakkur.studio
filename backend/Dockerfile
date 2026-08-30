# syntax=docker/dockerfile:1

FROM ruby:3.4-slim-bookworm AS os-base

RUN rm -f /etc/apt/apt.conf.d/docker-clean && \
    echo 'Binary::apt::APT::Keep-Downloaded-Packages "true";' > /etc/apt/apt.conf.d/keep-cache

FROM os-base AS build-base

ENV BUNDLE_PATH=/usr/local/bundle \
    BUNDLE_JOBS=4 \
    BUNDLE_RETRY=3 \
    DEBIAN_FRONTEND=noninteractive

RUN --mount=type=cache,target=/var/cache/apt,sharing=locked \
    --mount=type=cache,target=/var/lib/apt,sharing=locked \
    apt-get update -qq && \
    apt-get install -y --no-install-recommends \
        build-essential libpq-dev git curl libyaml-dev

WORKDIR /app

FROM build-base AS development

ENV RAILS_ENV=development

RUN --mount=type=cache,target=/var/cache/apt,sharing=locked \
    --mount=type=cache,target=/var/lib/apt,sharing=locked \
    apt-get update -qq && \
    apt-get install -y --no-install-recommends postgresql-client

COPY Gemfile Gemfile.lock ./
RUN bundle install

COPY --chmod=755 docker-entrypoint.dev.sh /usr/local/bin/docker-entrypoint

COPY config/ config/
COPY bin/ bin/
COPY lib/ lib/
COPY app/ app/
COPY db/ db/
COPY Rakefile config.ru .ruby-version ./

EXPOSE 3000
ENTRYPOINT ["docker-entrypoint"]
CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0"]

FROM build-base AS builder

COPY Gemfile Gemfile.lock ./
RUN bundle config set --local deployment true && \
    bundle config set --local without "development test" && \
    bundle install && \
    bundle clean --force

COPY . .

FROM os-base AS production

ENV BUNDLE_PATH=/usr/local/bundle \
    RAILS_ENV=production \
    DEBIAN_FRONTEND=noninteractive

RUN --mount=type=cache,target=/var/cache/apt,sharing=locked \
    --mount=type=cache,target=/var/lib/apt,sharing=locked \
    apt-get update -qq && \
    apt-get install -y --no-install-recommends libpq5 curl

RUN groupadd --system --gid 1001 rails && \
    useradd --system --uid 1001 --gid rails rails

WORKDIR /app

COPY --from=builder --chown=rails:rails /app /app
COPY --from=builder --chown=rails:rails /usr/local/bundle /usr/local/bundle

USER rails

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
    CMD curl -f http://localhost:3000/health || exit 1

CMD ["bundle", "exec", "puma", "-C", "config/puma.rb"]
