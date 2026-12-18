# the tests are run first, the build stops if they fail
FROM node:24 AS test-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

RUN npm test

FROM test-stage AS build-stage

# has to be set before the build
ENV VITE_BACKEND_URL=/api

RUN npm run build

FROM nginx:1.29

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
