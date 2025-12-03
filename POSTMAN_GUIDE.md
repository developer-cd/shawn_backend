# Postman API Testing Guide

## Setup

### 1. Server Start Karein
```bash
npm run dev
```

Server `http://localhost:4000` par chalega.

---

## API Endpoints

### Base URL
```
http://localhost:4000/api
```

---

## 1. Health Check

**GET** `http://localhost:4000/health`

**Headers:** None required

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-12-01T11:00:00.000Z"
}
```

---

## 2. User Registration

**POST** `http://localhost:4000/api/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "password123",
  "name": "Test User"
}
```

**Ya Phone se:**
```json
{
  "phone": "+1234567890",
  "password": "password123",
  "name": "Test User"
}
```

**Expected Response (201):**
```json
{
  "message": "Registration successful",
  "user": {
    "id": "uuid-here",
    "email": "test@example.com",
    "name": "Test User",
    "roles": ["user"],
    "isEmailVerified": false,
    "authMethod": "email"
  },
  "tokens": {
    "access": "jwt_access_token_here",
    "refresh": "jwt_refresh_token_here"
  }
}
```

**Important:** `access` token ko save karein - baaki APIs ke liye chahiye!

---

## 3. Login

**POST** `http://localhost:4000/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "message": "Login successful",
  "user": { /* user object */ },
  "tokens": {
    "access": "jwt_access_token",
    "refresh": "jwt_refresh_token"
  }
}
```

---

## 4. Get Friends List (Protected)

**GET** `http://localhost:4000/api/friends/list`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "count": 0,
  "friends": []
}
```

---

## 5. Send Friend Request (Protected)

**POST** `http://localhost:4000/api/friends/request`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "addresseeId": "target-user-uuid-here"
}
```

**Expected Response (201):**
```json
{
  "message": "Friend request sent successfully",
  "friendRequest": {
    "id": "uuid",
    "requesterId": "your-uuid",
    "addresseeId": "target-uuid",
    "status": "pending",
    "requestedAt": "2024-12-01T11:00:00.000Z"
  }
}
```

---

## 6. Get Pending Friend Requests (Protected)

**GET** `http://localhost:4000/api/friends/pending`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
```

**Expected Response (200):**
```json
{
  "count": 1,
  "requests": [
    {
      "id": "uuid",
      "requesterId": "user-uuid",
      "addresseeId": "your-uuid",
      "status": "pending",
      "requester": {
        "id": "user-uuid",
        "name": "Friend Name",
        "email": "friend@example.com"
      }
    }
  ]
}
```

---

## 7. Accept Friend Request (Protected)

**POST** `http://localhost:4000/api/friends/request/:requestId/accept`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
```

**URL Parameter:** `requestId` (pending request ka ID)

**Expected Response (200):**
```json
{
  "message": "Friend request accepted",
  "friendRequest": {
    "id": "uuid",
    "status": "accepted",
    "acceptedAt": "2024-12-01T11:00:00.000Z"
  }
}
```

---

## 8. Get Friendship Status (Protected)

**GET** `http://localhost:4000/api/friends/status/:targetUserId`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN_HERE
```

**URL Parameter:** `targetUserId`

**Expected Response (200):**
```json
{
  "status": "none",
  "isRequester": false
}
```

**Possible status values:**
- `none` - No relationship
- `pending` - Friend request pending
- `accepted` - Friends
- `blocked` - Blocked
- `self` - Same user

---

## Postman Setup Steps

### Step 1: Environment Variables Setup

1. Postman open karein
2. Top right corner mein **"Environments"** click karein
3. **"+"** button se new environment create karein
4. Name: `FreeTime Local`
5. Variables add karein:

| Variable | Initial Value | Current Value |
|---------|--------------|---------------|
| `base_url` | `http://localhost:4000` | `http://localhost:4000` |
| `access_token` | (empty) | (empty) |
| `user_id` | (empty) | (empty) |

6. **Save** karein
7. Top right corner se environment select karein: `FreeTime Local`

### Step 2: Collection Create Karein

1. **"Collections"** tab click karein
2. **"+"** button se new collection create karein
3. Name: `FreeTime API`
4. Collection ke andar requests add karein

### Step 3: Requests Create Karein

#### Request 1: Health Check
- Method: `GET`
- URL: `{{base_url}}/health`
- Save karein collection mein

#### Request 2: Register
- Method: `POST`
- URL: `{{base_url}}/api/auth/register`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "password123",
  "name": "Test User"
}
```
- **Tests** tab mein yeh script add karein (token auto-save ke liye):
```javascript
if (pm.response.code === 201) {
    const jsonData = pm.response.json();
    pm.environment.set("access_token", jsonData.tokens.access);
    pm.environment.set("user_id", jsonData.user.id);
}
```

#### Request 3: Login
- Method: `POST`
- URL: `{{base_url}}/api/auth/login`
- Headers: `Content-Type: application/json`
- Body:
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```
- **Tests** tab mein same script (token save ke liye)

#### Request 4: Get Friends
- Method: `GET`
- URL: `{{base_url}}/api/friends/list`
- Headers:
  - `Authorization: Bearer {{access_token}}`
  - `Content-Type: application/json`

#### Request 5: Send Friend Request
- Method: `POST`
- URL: `{{base_url}}/api/friends/request`
- Headers:
  - `Authorization: Bearer {{access_token}}`
  - `Content-Type: application/json`
- Body:
```json
{
  "addresseeId": "target-user-id-here"
}
```

---

## Quick Test Flow

1. ✅ **Health Check** - Server running hai ya nahi
2. ✅ **Register** - Naya user create karein (token save hoga automatically)
3. ✅ **Login** - Login karein (token update hoga)
4. ✅ **Get Friends** - Friends list dekhein (empty hoga initially)
5. ✅ **Send Friend Request** - Friend request bhejein (dusre user ka ID chahiye)

---

## Common Issues

### Error: "No token"
**Solution:** Authorization header mein `Bearer {{access_token}}` add karein

### Error: "Invalid token"
**Solution:** 
- Token expire ho gaya ho sakta hai
- Login/Register karke naya token lein
- Environment variable check karein

### Error: "User not found"
**Solution:** 
- Pehle user register karein
- Correct user ID use karein

---

## Postman Collection Import

Agar aap Postman collection file import karna chahte hain, to main ek JSON file bhi bana sakta hoon. Bataiye agar chahiye!

---

## Tips

1. **Environment Variables** use karein - tokens automatically save honge
2. **Tests** tab mein scripts add karein - response validation ke liye
3. **Pre-request Scripts** use karein - dynamic values ke liye
4. **Collection Runner** use karein - multiple requests ek saath run karne ke liye

Happy Testing! 🚀

