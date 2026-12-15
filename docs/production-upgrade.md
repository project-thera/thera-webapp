# Production upgrade

Replace the web container with the image from this upgrade, and move MariaDB from 10.5.15 to 12.3.4 by dump and import. Do not mount the old data volume on the new image.

The new web image is Ruby 4.0.10, Rails 8.1, and Node 26. It is published for `linux/amd64` and `linux/arm64`. A 32-bit host cannot run it. That includes a Pi 1, a Pi Zero, a Pi Zero W, and an original Pi 2 (BCM2836).

A push to `main` publishes `ghcr.io/project-thera/thera-webapp` tagged with that commit's SHA and leaves `latest` in place. Release Please opens a pull request when a `feat`, `fix`, or breaking commit lands on `main`. The current version is `0.5.0`, and commits already on `main` are not part of that pull request. Merging it publishes the next semantic version, tags the image with that version, and moves `latest`. A manual run of Docker Image CI publishes only the tag you type. `docker compose pull` follows `latest`, so it keeps the previous release until that pull request is merged.

The database image is `mariadb:12.3.4`. Its data directory is `/var/lib/mysql`. The LinuxServer 10.5 image stored data under `/config`, so the old `db_data` volume cannot be attached to the new container. MariaDB 12.3 is supported until 12 June 2029.

## Leave these alone

- There is no schema migration. The schema version is still `2021_04_22_203016`.
- There is no rake task to run by hand. `docker/production/web/start.sh` runs `bundle exec rake db:migrate` and then Puma. On a database already at that version, migrate applies nothing.
- Assets are compiled into the image. The server does not run `assets:precompile`.
- Keep the current env file and the current `SECRET_KEY_BASE`. The keys are unchanged: `MAILER_*`, `MYSQL_*`, `SECRET_KEY_BASE`, and `TZ`. The official MariaDB image reads `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER`, and `MYSQL_PASSWORD` the first time the data directory is empty.
- Keep the `web_uploads` and `web_log` volumes. The upload directory and the log directory are the same paths.
- Keep the old `db_data` volume until the new database has been checked. Delete it only after that.

## Move the database

Dump the running 10.5 database before changing the Compose file. The password stays in the container.

```sh
docker exec app.proyectothera.com.ar_db sh -c 'mysqldump -uroot -p"$MYSQL_ROOT_PASSWORD" --single-transaction --routines --triggers "$MYSQL_DATABASE"' > thera-webapp.sql
```

Point `db` at `mariadb:12.3.4` and a new volume, `db_data_12:/var/lib/mysql`. Start that service and wait until the log says `ready for connections`. The first start creates the database and user from the env file. Import into that database:

```sh
docker exec -i app.proyectothera.com.ar_db sh -c 'mariadb -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE"' < thera-webapp.sql
```

## Reach the app without Traefik

`docker-compose.traefik.yml` is gone. [docker-compose.production.yml](../docker-compose.production.yml) does not publish a port. Before recreating `web`, publish `3000:3000` or point the proxy you use now at that container. The README example already publishes `3000:3000`.

## Pull the published image

Use this when the server runs `ghcr.io/project-thera/thera-webapp`, as in the README.

```sh
docker compose pull web
docker compose up -d web
```

`db` is the MariaDB 12.3.4 container from the section above. Pulling `web` does not replace it.

## Build on the server

Use this when the server follows [docker-compose.production.yml](../docker-compose.production.yml). That file builds `project-thera/thera-webapp` locally, so `docker compose pull` does not fetch this upgrade.

```sh
git pull
docker compose -f docker-compose.production.yml build web
docker compose -f docker-compose.production.yml up -d web
```

The build args in that file are Ruby `4.0.10` and Node `26`.

## Confirm

- `web` has restarted and `db` is `mariadb:12.3.4`.
- The sign-in page loads.
- The container log shows `db:migrate` and then Puma.
- An existing upload is still served from `web_uploads`.
- A row you know from the old database is present in the new one.
