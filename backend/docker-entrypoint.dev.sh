#!/bin/bash
set -e

# Host-mounted ./backend keeps a stale Puma pid across container recreates.
rm -f /app/tmp/pids/server.pid

if [ "${RUN_DB_PREPARE}" = "true" ]; then
  echo "Preparing database..."
  bundle exec rails db:prepare
  echo "Seeding database..."
  bundle exec rails db:seed
fi

exec "$@"
