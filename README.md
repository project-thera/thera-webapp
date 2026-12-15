# Thera Webapp

## Quick reference
* **Maintained by** [daniffig](https://github.com/daniffig/) and Matías Arrech
* **Where to get help?** You can [submit your ticket](https://github.com/project-thera/thera-webapp/issues) as an issue.
* **Live app** at [Proyecto: Thera App](https://app.proyectothera.com.ar)

## What is Proyecto: Thera?

## How to setup this application

### Requirements
* MariaDB 12.3
* an email account

### Docker Compose
The easiest way to get this app working is to setup its environment with Docker Compose. The database image is the official MariaDB 12.3 image, for `linux/amd64` and `linux/arm64`.

```yaml
# docker-compose.yml

version: '3'

services:
  db:
    image: mariadb:12.3.4
    env_file: production.env
    volumes:
      - db_data_12:/var/lib/mysql
    restart: unless-stopped

  web:
    image: ghcr.io/project-thera/thera-webapp
    env_file: production.env
    ports:
      - 3000:3000/tcp
    volumes:
      - web_log:/usr/local/app/log
      - web_uploads:/usr/local/app/private/web_uploads
    restart: unless-stopped
    depends_on:
      - db

volumes:
  db_data_12:
  web_log:
  web_uploads:
```

As you may observe we define three volumes: *db_data_12* to persist the data saved in our database instance, *web_log* to save the logs generate by the web app and *web_uploads* to persist the files uploaded to the web app.

To move a running server onto the Ruby 4.0.10, Rails 8.1, and Node 26 image, follow [docs/production-upgrade.md](docs/production-upgrade.md).

We also make use of a *production.env* file that we share between our *db* and *web* containers. You *MUST* set the following env variables among others.

```
# production.env

MAILER_PROTOCOL=
MAILER_HOST=
MAILER_USER_NAME=
MAILER_PASSWORD=
MYSQL_ROOT_PASSWORD=
MYSQL_HOST=
MYSQL_DATABASE="thera-webapp"
MYSQL_USER="thera-webapp_user"
MYSQL_PASSWORD=
SECRET_KEY_BASE=
TZ="America/Argentina/Buenos_Aires"
```