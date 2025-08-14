# Doodle.io - Real-time Collaborative Whiteboard App

A modern, real-time whiteboard application built using:

- **Frontend**: Next.js (TypeScript, Tailwind CSS, Redux Toolkit)
- **Backend**: Node.js (Express.js + Prisma ORM)
- **Database**: PostgreSQL (Dockerized)
- **Cache/Session Store**: Redis
- **Authentication**: NextAuth.js (Google OAuth)
- **Real-time Communication**: WebSocket (Socket.IO)
- **Deployment**: Docker & Docker Compose

---

## Project Structure

```
/frontend            --> Next.js Application
/backend             --> Express.js API + Prisma
/docker-compose.yml  --> Combined Frontend + Backend + PostgreSQL + Redis Setup
```

---

## Quick Start (Dockerized)

1. **Clone the Repository**:

```bash
git clone https://github.com/your-org/doodlehub.git
cd doodle.io
```

2. **Set environment variables**:

- Create `.env.local` in `/frontend`
- Create `.env` in `/backend`

3. **Run with Docker Compose**:

```bash
docker-compose up --build
```

4. **Open Applications**:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api`
- PostgreSQL: Port 5434 (external access)
- Redis: Port 6380 (external access)

---

## Available Dockerized Services

| Service    | URL                    | Internal Port | External Port |
| ---------- | ---------------------- | ------------- | ------------- |
| Frontend   | http://localhost:3000  | 3000          | 3000          |
| Backend    | http://localhost:5000  | 5000          | 5000          |
| PostgreSQL | postgresql://localhost | 5432          | 5434          |
| Redis      | redis://localhost      | 6379          | 6380          |

---

## Redis Management Commands

### Check Redis Status

```bash
# Check if Redis is running on port 6379
sudo lsof -i :6379

# Check Redis service status
sudo systemctl status redis
```

### Stop Redis Service

```bash
# Stop Redis service
sudo systemctl stop redis

# Kill Redis process if needed
sudo lsof -i :6379
sudo kill -9 <PID>

# Force kill all Redis processes
sudo pkill -f redis
```

### Start Redis Service

```bash
# Start Redis service
sudo systemctl start redis

# Restart Redis service
sudo systemctl restart redis

# Enable Redis to start on boot
sudo systemctl enable redis
```

### Redis Connection & Testing

```bash
# Connect to Redis CLI (local)
redis-cli

# Connect to Redis CLI (specific host/port)
redis-cli -h localhost -p 6379

# Test Redis connection
redis-cli ping
# Should return: PONG

# Connect to Dockerized Redis
docker exec -it doodle-redis redis-cli

# Monitor Redis commands in real-time
redis-cli monitor
```

### Redis Data Management

```bash
# View all keys
redis-cli keys "*"

# View whiteboard-specific keys
redis-cli keys "room:*"

# Clear all Redis data
redis-cli flushall

# Clear specific database
redis-cli flushdb

# Get Redis info
redis-cli info

# View Redis memory usage
redis-cli info memory
```

### Docker Redis Commands

```bash
# View Redis container logs
docker logs doodle-redis

# Access Redis container shell
docker exec -it doodle-redis /bin/bash

# Restart Redis container
docker restart doodle-redis

# View Redis container stats
docker stats doodle-redis
```

## Development Commands

### Docker Operations

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v

# View all service logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f redis

# Rebuild specific service
docker-compose up --build backend

# Scale services (if needed)
docker-compose up --scale backend=2
```

### Database Operations

```bash
# Run Prisma migrations
cd backend
npx prisma generate
npx prisma migrate dev

# Reset database
npx prisma migrate reset

# View database in Prisma Studio
npx prisma studio

# Seed database (if seeding is configured)
npx prisma db seed
```

### Development (Without Docker)

#### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Redis 6+

#### Frontend:

```bash
cd frontend
npm install
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

#### Backend:

```bash
cd backend
npm install
npx prisma generate
npm run dev

# Run in production mode
npm run build
npm start
```

#### Local Services Setup

```bash
# Install and start PostgreSQL (Ubuntu/Debian)
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql

# Install and start Redis (Ubuntu/Debian)
sudo apt install redis-server
sudo systemctl start redis
sudo systemctl enable redis
```

---

## Troubleshooting

### Common Issues

#### Redis Connection Issues

```bash
# Check if Redis is running
sudo systemctl status redis

# Check Redis configuration
cat /etc/redis/redis.conf | grep -E "^(port|bind|protected-mode)"

# Test Redis connection
telnet localhost 6379
```

#### Port Conflicts

```bash
# Check what's using port 6379
sudo netstat -tulpn | grep :6379

# Kill process using the port
sudo kill -9 $(sudo lsof -t -i:6379)
```

#### Docker Issues

```bash
# Clean up Docker containers and images
docker system prune -a

# Remove specific containers
docker rm -f doodle-frontend doodle-backend doodle-db doodle-redis

# Remove Docker volumes
docker volume rm doodle_postgres_data doodle_redis_data
```

#### Memory Issues (Redis)

```bash
# Check Redis memory usage
redis-cli info memory

# Restart Redis after config changes
sudo systemctl restart redis
```

## Performance Optimization

### Redis Configuration

```bash
# Edit Redis configuration
sudo nano /etc/redis/redis.conf

```
