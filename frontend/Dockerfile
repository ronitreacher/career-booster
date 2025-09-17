# --- STAGE 1: Build the React Application ---
FROM node:18-alpine AS build
WORKDIR /app
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# --- STAGE 2: Serve the Application with Nginx ---
FROM nginx:1.25-alpine

ENV PORT 8080
EXPOSE 8080

COPY --from=build /app/build /usr/share/nginx/html
COPY ./nginx.conf.template /etc/nginx/conf.d/nginx.conf.template
COPY ./start-nginx.sh /start-nginx.sh

# ---- THE FIX IS HERE ----
# Add a step to make the script executable from within the Linux container
RUN chmod +x /start-nginx.sh

# The command to run when the container starts
CMD ["/start-nginx.sh"]
