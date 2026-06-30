FROM node:20-alpine AS build

WORKDIR /app
COPY package.json .
RUN npm install

COPY src/ ./src/
COPY public/ ./public/

ARG REACT_APP_API_URL=http://courses.local/api
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
