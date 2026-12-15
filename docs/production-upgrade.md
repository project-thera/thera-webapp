# Production upgrade

Replace the web container with the image from this upgrade. Leave MariaDB 10.5.15 and its data volume in place.

The new image is Ruby 4.0.10, Rails 8.1, and Node 26. It is published for `linux/amd64` and `linux/arm64`. A 32-bit host cannot run it. That includes a Pi 1, a Pi Zero, a Pi Zero W, and an original Pi 2 (BCM2836).

GitHub publishes `ghcr.io/project-thera/thera-webapp` when a release is published. The tag is the release tag, and that run also moves `latest`. A manual run of Docker Image CI publishes only the tag you type. Until one of those runs finishes, `docker compose pull` still downloads the previous image.

## Leave these alone

- The database image stays `linuxserver/mariadb:10.5.15`. Do not change that tag and do not replace the `db_data` volume.
- There is no data migration. The schema version is still `2021_04_22_203016`.
- There is no rake task to run by hand. `docker/production/web/start.sh` runs `bundle exec rake db:migrate` and then Puma. On a database already at that version, migrate applies nothing.
- Assets are compiled into the image. The server does not run `assets:precompile`.
- Keep the current env file and the current `SECRET_KEY_BASE`. The keys are unchanged: `MAILER_*`, `MYSQL_*`, `SECRET_KEY_BASE`, and `TZ`.
- Keep the `web_uploads` and `web_log` volumes. The upload directory and the log directory are the same paths.

## Reach the app without Traefik

`docker-compose.traefik.yml` is gone. [docker-compose.production.yml](../docker-compose.production.yml) does not publish a port. Before recreating `web`, publish `3000:3000` or point the proxy you use now at that container. The README example already publishes `3000:3000`.

## Pull the published image

Use this when the server runs `ghcr.io/project-thera/thera-webapp`, as in the README.

```sh
docker compose pull web
docker compose up -d web
```

`db` stays on the running MariaDB 10.5.15 container. Pulling it again downloads that same tag.

## Build on the server

Use this when the server follows [docker-compose.production.yml](../docker-compose.production.yml). That file builds `project-thera/thera-webapp` locally, so `docker compose pull` does not fetch this upgrade.

```sh
git pull
docker compose -f docker-compose.production.yml build web
docker compose -f docker-compose.production.yml up -d web
```

The build args in that file are Ruby `4.0.10` and Node `26`. Leave the `db` service running while `web` is rebuilt.

## Confirm

- `web` has restarted and `db` is still the existing container.
- The sign-in page loads.
- The container log shows `db:migrate` and then Puma.
- An existing upload is still served from `web_uploads`.
