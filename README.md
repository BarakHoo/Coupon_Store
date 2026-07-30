# Coupon Store

A full-stack coupon management application.

- **backend/** - Spring Boot 3 (Java 17) REST API with MySQL, JWT auth, and Swagger/OpenAPI.
- **frontend/** - React + TypeScript SPA (MUI, Redux Toolkit, React Router) served by Nginx.

## Run with Docker (recommended)

Requires Docker Desktop.

```bash
docker compose up --build
```

This starts three containers:

| Service  | URL                              | Notes                    |
|----------|----------------------------------|--------------------------|
| Frontend | http://localhost:3000            | React SPA (Nginx)        |
| Backend  | http://localhost:8080            | REST API                 |
| Swagger  | http://localhost:8080/swagger-ui.html | Interactive API docs |
| MySQL    | localhost:3307                   | user root / pass 1234    |

Stop the stack:

```bash
docker compose down
```

Stop and wipe the database volume:

```bash
docker compose down -v
```

### Configuration

Override defaults via environment variables (see docker-compose.yml):

- `MYSQL_ROOT_PASSWORD` (default `1234`)
- `MYSQL_DATABASE` (default `John_Coupon_Part2`)

## Local development (without Docker)

**Backend**

```bash
cd backend
./mvnw spring-boot:run
```

**Frontend**

```bash
cd frontend
npm install
npm start
```

The frontend expects the backend at `http://localhost:8080`.
