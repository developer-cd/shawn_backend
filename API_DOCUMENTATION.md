# FreeTime API Documentation

## Base URL
```
http://localhost:4000/api
```

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

Register a new user with email or phone.

**Request Body:**
```json
{
  "email": "user@example.com",  // Optional if phone provided
  "phone": "+1234567890",        // Optional if email provided
  "password": "password123",
  "name": "John Doe",
  "authMethod": "email"          // Optional: "email" | "phone" | "social"
}
```

**Response (201):**
```json
{
  "message": "Registration successful",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "phone": null,
    "name": "John Doe",
    "roles": ["user"],
    "isEmailVerified": false,
    "isPhoneVerified": false,
    "authMethod": "email"
  },
  "tokens": {
    "access": "jwt_access_token",
    "refresh": "jwt_refresh_token"
  }
}
```

---

### 2. Login
**POST** `/auth/login`

Login with email or phone and password.

**Request Body:**
```json
{
  "email": "user@example.com",  // Or use "phone"
  "password": "password123"
}
```

**Response (200):**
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

### 3. Login with Email
**POST** `/auth/login/email`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

---

### 4. Login with Phone
**POST** `/auth/login/phone`

**Request Body:**
```json
{
  "phone": "+1234567890",
  "password": "password123"
}
```

---

### 5. Refresh Token
**POST** `/auth/refresh`

Refresh access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "jwt_refresh_token"
}
```

**Response (200):**
```json
{
  "message": "Token refreshed successfully",
  "tokens": {
    "access": "new_jwt_access_token",
    "refresh": "new_jwt_refresh_token"
  }
}
```

---

### 6. Social Login
**POST** `/auth/social`

Authenticate or register via social provider (Google, Facebook, Apple, Twitter).

**Request Body:**
```json
{
  "provider": "google",           // "google" | "facebook" | "apple" | "twitter"
  "providerId": "provider_user_id",
  "email": "user@example.com",   // Optional
  "name": "John Doe",
  "avatar": "https://...",       // Optional
  "accessToken": "oauth_token",   // Optional, encrypted
  "refreshToken": "oauth_refresh", // Optional, encrypted
  "expiresAt": "2024-12-31T00:00:00Z", // Optional
  "profileData": {}              // Optional, additional profile data
}
```

**Response (200):**
```json
{
  "message": "Social login successful",
  "user": { /* user object */ },
  "tokens": {
    "access": "jwt_access_token",
    "refresh": "jwt_refresh_token"
  }
}
```

---

### 7. Link Social Provider
**POST** `/auth/social/link` 🔒

Link additional social provider to existing account.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "provider": "facebook",
  "providerId": "provider_user_id",
  "email": "user@example.com",
  "accessToken": "oauth_token",
  "refreshToken": "oauth_refresh",
  "expiresAt": "2024-12-31T00:00:00Z",
  "profileData": {}
}
```

---

### 8. Unlink Social Provider
**POST** `/auth/social/unlink` 🔒

Unlink social provider from account.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "provider": "facebook"
}
```

---

## Friend Management Endpoints

All friend endpoints require authentication.

### 1. Send Friend Request
**POST** `/friends/request` 🔒

**Request Body:**
```json
{
  "addresseeId": "user_uuid"
}
```

**Response (201):**
```json
{
  "message": "Friend request sent successfully",
  "friendRequest": {
    "id": "uuid",
    "requesterId": "your_uuid",
    "addresseeId": "target_uuid",
    "status": "pending",
    "requestedAt": "2024-01-01T00:00:00Z"
  }
}
```

---

### 2. Accept Friend Request
**POST** `/friends/request/:requestId/accept` 🔒

**Response (200):**
```json
{
  "message": "Friend request accepted",
  "friendRequest": {
    "id": "uuid",
    "status": "accepted",
    "acceptedAt": "2024-01-01T00:00:00Z"
  }
}
```

---

### 3. Reject Friend Request
**POST** `/friends/request/:requestId/reject` 🔒

**Response (200):**
```json
{
  "message": "Friend request rejected"
}
```

---

### 4. Cancel Friend Request
**DELETE** `/friends/request/:requestId` 🔒

Cancel a friend request you sent.

**Response (200):**
```json
{
  "message": "Friend request cancelled"
}
```

---

### 5. Get Pending Friend Requests
**GET** `/friends/pending` 🔒

Get all pending friend requests you received.

**Response (200):**
```json
{
  "count": 2,
  "requests": [
    {
      "id": "uuid",
      "requesterId": "user_uuid",
      "addresseeId": "your_uuid",
      "status": "pending",
      "requester": {
        "id": "user_uuid",
        "name": "John Doe",
        "email": "john@example.com",
        "avatar": "https://..."
      }
    }
  ]
}
```

---

### 6. Get Sent Friend Requests
**GET** `/friends/sent` 🔒

Get all friend requests you sent.

**Response (200):**
```json
{
  "count": 1,
  "requests": [
    {
      "id": "uuid",
      "requesterId": "your_uuid",
      "addresseeId": "target_uuid",
      "status": "pending",
      "addressee": {
        "id": "target_uuid",
        "name": "Jane Doe",
        "email": "jane@example.com"
      }
    }
  ]
}
```

---

### 7. Get Friends List
**GET** `/friends/list` 🔒

Get all accepted friends.

**Response (200):**
```json
{
  "count": 5,
  "friends": [
    {
      "id": "uuid",
      "status": "accepted",
      "friend": {
        "id": "friend_uuid",
        "name": "Friend Name",
        "email": "friend@example.com",
        "avatar": "https://...",
        "bio": "Friend bio"
      }
    }
  ]
}
```

---

### 8. Get Friendship Status
**GET** `/friends/status/:targetUserId` 🔒

Check friendship status with a specific user.

**Response (200):**
```json
{
  "status": "accepted",  // "none" | "pending" | "accepted" | "blocked" | "self"
  "isRequester": true    // true if you sent the request
}
```

---

### 9. Remove Friend (Unfriend)
**DELETE** `/friends/:friendId` 🔒

**Response (200):**
```json
{
  "message": "Friend removed"
}
```

---

### 10. Block User
**POST** `/friends/block` 🔒

**Request Body:**
```json
{
  "targetUserId": "user_uuid"
}
```

**Response (200):**
```json
{
  "message": "User blocked successfully",
  "relationship": {
    "id": "uuid",
    "requesterId": "your_uuid",
    "addresseeId": "target_uuid",
    "status": "blocked"
  }
}
```

---

### 11. Unblock User
**DELETE** `/friends/block/:targetUserId` 🔒

**Response (200):**
```json
{
  "message": "User unblocked"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "status": "fail" | "error",
  "message": "Error message"
}
```

**Status Codes:**
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `500` - Internal Server Error

---

## Environment Variables

Required environment variables:

```env
# Database
DB_TYPE=sql
SQL_DIALECT=postgres
SQL_HOST=localhost
SQL_PORT=5432
SQL_USER=postgres
SQL_PASS=postgres
SQL_DB=appdb

# JWT
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_EXPIRES=30d

# OAuth Encryption (for social login tokens)
OAUTH_ENCRYPTION_KEY=your_32_byte_hex_key

# Server
PORT=4000
NODE_ENV=development
```

---

## Notes

1. **Phone Format**: Use E.164 format (e.g., `+1234567890`)
2. **Password**: Minimum 6 characters
3. **Token Expiry**: Access tokens expire in 15 minutes, refresh tokens in 30 days
4. **Social Login**: OAuth tokens are encrypted before storage
5. **Friend Requests**: Cannot send request to yourself or already existing relationship

