# --- Build stage ---
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# API base for the browser to reach the backend through the reverse proxy.
# Defaults to the /coupon subpath used on munkys.dev.
ARG REACT_APP_API_BASE=/coupon/api
ENV REACT_APP_API_BASE=$REACT_APP_API_BASE
ENV CI=false
RUN npm run build

# --- Runtime stage (Nginx) ---
FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
