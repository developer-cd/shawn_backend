# MySQL Connection Setup Guide

## Step 1: Create .env File

Project root mein `.env` file create karein aur yeh content add karein:

```env
# Database Configuration
DB_TYPE=sql
SQL_DIALECT=mysql
SQL_HOST=localhost
SQL_PORT=3306
SQL_USER=appuser
SQL_PASS=apppassword
SQL_DB=appdb

# JWT Configuration
JWT_ACCESS_SECRET=your_super_secret_access_key_change_this
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this
ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_EXPIRES=30d

# OAuth Encryption Key (32 bytes hex) - generate karne ke liye: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
OAUTH_ENCRYPTION_KEY=your_32_byte_hex_encryption_key_here

# Server Configuration
PORT=4000
NODE_ENV=development
APP_URL=http://localhost:4000

# Optional: Auto-sync models in development (tables automatically create hongi)
SYNC_MODELS=true
```

---

## Step 2: MySQL Start Karein (Docker se)

### Option A: Docker Compose se (Recommended)

```bash
# MySQL container start karein
docker-compose up -d mysql

# Check karein ki MySQL running hai
docker-compose ps
```

### Option B: Sirf MySQL container

```bash
docker run -d \
  --name mysql-freetime \
  -e MYSQL_ROOT_PASSWORD=rootpassword \
  -e MYSQL_DATABASE=appdb \
  -e MYSQL_USER=appuser \
  -e MYSQL_PASSWORD=apppassword \
  -p 3306:3306 \
  mysql:8.0 \
  --default-authentication-plugin=mysql_native_password
```

### Option C: Local MySQL (agar already installed hai)

Agar aapke system pe MySQL already installed hai:
1. MySQL service start karein
2. `.env` file mein apne MySQL credentials add karein

---

## Step 3: MySQL Connection Verify Karein

### Docker se check karein:
```bash
# MySQL logs check karein
docker-compose logs mysql

# MySQL container mein jao
docker exec -it backend-starter-mysql-1 mysql -u appuser -papppassword appdb
```

### Ya MySQL client se:
```bash
mysql -h localhost -P 3306 -u appuser -papppassword appdb
```

---

## Step 4: Server Start Karein

```bash
# Dependencies install (agar nahi kiye)
npm install

# Server start karein
npm run dev
```

**Expected Output:**
```
Connected to MySQL DB
Database models synced (if SYNC_MODELS=true)
Server running on 4000
```

---

## Step 5: Test Karein

### Health Check:
```bash
curl http://localhost:4000/health
```

### Register User:
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

---

## Troubleshooting

### Error: `ECONNREFUSED ::1:3306`
**Solution:** 
- MySQL container check karein: `docker-compose ps`
- Agar nahi chal raha: `docker-compose up -d mysql`
- Port 3306 check karein: `netstat -an | findstr 3306`

### Error: `Access denied for user`
**Solution:**
- `.env` file mein credentials verify karein
- Docker compose mein set kiye credentials se match karein

### Error: `Unknown database 'appdb'`
**Solution:**
- Database automatically create honi chahiye
- Ya manually create karein:
```sql
CREATE DATABASE appdb;
```

### Tables nahi bani
**Solution:**
- `.env` file mein `SYNC_MODELS=true` set karein
- Ya manually sync karein:
```javascript
// src/models/index.js se
const { syncModels } = require('./src/models');
await syncModels(false);
```

---

## MySQL Credentials (Docker Compose)

- **Host:** localhost
- **Port:** 3306
- **Database:** appdb
- **Username:** appuser
- **Password:** apppassword
- **Root Password:** rootpassword

---

## Quick Commands

```bash
# MySQL start
docker-compose up -d mysql

# MySQL stop
docker-compose stop mysql

# MySQL restart
docker-compose restart mysql

# MySQL logs
docker-compose logs -f mysql

# MySQL container remove
docker-compose down -v mysql
```

---

## Next Steps

1. ✅ `.env` file create karein
2. ✅ MySQL start karein (`docker-compose up -d mysql`)
3. ✅ Server start karein (`npm run dev`)
4. ✅ API test karein

Agar koi issue ho to bataiye!

