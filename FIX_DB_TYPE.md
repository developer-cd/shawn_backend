# Fix: MongoDB Connection Error

## Problem
Registration API test karte waqt error aa raha hai:
```
Operation `users.findOne()` buffering timed out after 10000ms
```

## Reason
`DB_TYPE` environment variable set nahi hai, isliye code MongoDB use kar raha hai instead of MySQL.

## Solution

### Step 1: `.env` File Check/Update Karein

Project root mein `.env` file open karein (agar nahi hai to create karein).

### Step 2: Add/Update Ye Line

`.env` file mein ye line add/update karein:

```env
DB_TYPE=sql
```

### Step 3: Complete `.env` File Example

Agar `.env` file nahi hai, to ye complete content add karein:

```env
# Database Configuration - IMPORTANT!
DB_TYPE=sql
SQL_DIALECT=mysql
SQL_HOST=localhost
SQL_PORT=3306
SQL_USER=root
SQL_PASS=
SQL_DB=appdb

# JWT Configuration
JWT_ACCESS_SECRET=your_secret_key_here_change_this
JWT_REFRESH_SECRET=your_refresh_secret_here_change_this
ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_EXPIRES=30d

# Server Configuration
PORT=4000
NODE_ENV=development
APP_URL=http://localhost:4000

# Optional
SYNC_MODELS=true
```

### Step 4: Server Restart Karein

`.env` file save karne ke baad:
1. Server stop karein (Ctrl+C)
2. Server restart karein: `npm run dev`

### Step 5: Test Karein

Ab registration API test karein - error nahi aayega!

---

## Quick Fix Command

Agar aap command line se add karna chahte hain:

**PowerShell:**
```powershell
Add-Content -Path .env -Value "DB_TYPE=sql"
```

**Ya manually:**
1. `.env` file open karein
2. `DB_TYPE=sql` add karein
3. Save karein
4. Server restart karein

---

## Verify

Server restart ke baad, logs mein ye dikhna chahiye:
```
Connected to MySQL DB
Database tables synced successfully
Server running on 4000
```

Agar abhi bhi MongoDB error aa raha hai, to:
1. `.env` file properly save hui hai ya nahi check karein
2. Server completely restart karein
3. Environment variables load ho rahe hain ya nahi check karein

