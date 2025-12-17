# FreeTime Mobile API Documentation (Backend: `backend/` / Base URL `http://localhost:4000/api`)

Yeh document mobile app ke liye banai gayi saari important APIs ka summary deta hai.  
Har request JSON body / response example ke sath diya gaya hai.

> **Auth:** Saare protected endpoints `Authorization: Bearer <access_token>` header expect karte hain.  
> Access / refresh tokens `auth` endpoints se milte hain.

---

## 1. Authentication (Mobile)

### 1.1 Register (Email / Phone)

**POST** `/api/mobile/auth/register`

**Body**

```json
{
  "email": "user@example.com",     // optional if phone diya hai
  "phone": "+1234567890",         // optional if email diya hai
  "password": "Password123!",
  "name": "User Name",
  "authMethod": "email"           // optional: "email" | "phone" | "social"
}
```

**Response (201)**

```json
{
  "message": "Registration successful",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "phone": null,
    "name": "User Name",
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

### 1.2 Login (Email ya Phone)

**POST** `/api/mobile/auth/login`

```json
{
  "email": "user@example.com",   // ya "phone": "+1234567890"
  "password": "Password123!"
}
```

**Response (200)** – same shape as register.

---

### 1.3 Refresh Token

**POST** `/api/mobile/auth/refresh`

```json
{
  "refreshToken": "jwt_refresh_token"
}
```

**Response (200)**

```json
{
  "message": "Token refreshed successfully",
  "tokens": {
    "access": "new_access_token",
    "refresh": "new_refresh_token"
  }
}
```

---

## 2. User / Profile (Mobile)

### 2.1 Current User (basic profile)

**GET** `/api/mobile/me`

**Headers**

```http
Authorization: Bearer <access_token>
```

**Response**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "phone": null,
    "name": "User Name",
    "avatar": null,
    "bio": null,
    "roles": ["user"],
    "isEmailVerified": false,
    "isPhoneVerified": false,
    "authMethod": "email",
    "isActive": true,
    "lastLoginAt": "2025-12-15T08:01:38.000Z",
    "createdAt": "2025-12-08T10:46:42.000Z",
    "updatedAt": "2025-12-15T08:01:38.000Z"
  }
}
```

---

### 2.2 Profile Summary (Profile tab – counters)

**GET** `/api/mobile/profile/summary`

**Response**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "Demo User",
      "email": "demo@example.com",
      "avatar": null,
      "bio": null
    },
    "friendsCount": 4,
    "eventsCount": 12,   // currently: number of events user is invited to
    "freeDaysCount": 5   // distinct future dates jahan user available hai
  }
}
```

---

### 2.3 Update Profile

**PUT** `/api/users/me`

```json
{
  "name": "New Name",
  "email": "new-email@example.com"
}
```

**Response**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "New Name",
    "email": "new-email@example.com",
    "...": "other fields"
  }
}
```

---

### 2.4 Change Password

**POST** `/api/users/change-password`

```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword456!"
}
```

**Response**

```json
{
  "success": true,
  "message": "Password updated"
}
```

---

### 2.5 Notification & Security Preferences (Profile > Settings > Notifications)

**GET** `/api/users/preferences`

**Response**

```json
{
  "success": true,
  "data": {
    "emailNotifications": true,
    "contentAlerts": true,
    "twoFactorAuth": false,
    "pushNotifications": true,
    "friendRequestAlerts": true,
    "availabilityMatchAlerts": true,
    "eventInviteAlerts": true
  }
}
```

**PUT** `/api/users/preferences`

Body me sirf woh fields bhejo jo change karni hain:

```json
{
  "pushNotifications": true,
  "friendRequestAlerts": false,
  "availabilityMatchAlerts": true,
  "eventInviteAlerts": true
}
```

---

### 2.6 Delete Account

**DELETE** `/api/users/me`

**Response**

```json
{
  "success": true,
  "message": "Account deleted"
}
```

> Client side pe iske baad access/refresh tokens clear karke user ko logout karna hai.

---

## 3. Availability (Home > Update Availability)

### 3.1 Update Availability (Save button)

**POST** `/api/mobile/availability`

```json
{
  "date": "2025-02-10",          // YYYY-MM-DD (calendar se selected)
  "slot": "morning"              // "morning" | "afternoon" | "evening"
}
```

**Response**

```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "date": "2025-02-10",
    "slot": "morning",
    "status": "available"
  }
}
```

### 3.2 Get Availability for a Date

**GET** `/api/mobile/availability?date=2025-02-10`

**Response**

```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "date": "2025-02-10",
    "slot": "morning",
    "status": "available"
  }
}
```

`data = null` ka matlab koi availability set nahi.

---

## 4. Events (Home feed, Create Event, Event Detail, Upcoming)

### 4.1 List Events (Feed / Explore)

**GET** `/api/mobile/events`

**Query params (optional):**

- `status` – `upcoming` | `ongoing` | `completed`
- `category` – e.g. `"Technology"`, `"Design"`, ...
- `q` – search string (name / location)

Example:

`GET /api/mobile/events?status=upcoming&q=meetup`

**Response**

```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Tech Summit 2025",
      "description": "optional",
      "date": "2025-01-15",
      "time": "18:00",
      "location": "San Francisco, CA",
      "status": "upcoming",
      "attendees": 342,
      "messages": 1847,
      "category": "Technology"
    }
  ]
}
```

> **Note:** Agar MySQL `Events` table populated hai to pehle DB se read hota hai, warna mock data fallback use hota hai.

---

### 4.2 Event Detail

**GET** `/api/mobile/events/:id`

Example: `/api/mobile/events/1`

Response: single event object (same shape as upar).

---

### 4.3 Event Messages (Event board / chat list – READ)

**GET** `/api/mobile/events/:id/messages`

Example: `/api/mobile/events/1/messages`

**Response**

```json
{
  "success": true,
  "data": [
    {
      "id": "msg-id",
      "user": "Sarah Johnson",
      "email": "sarah@example.com",
      "event": "Tech Summit 2025",
      "message": "Looking forward to the keynote!",
      "timestamp": "2024-12-01 10:30 AM",
      "flagged": false
    }
  ]
}
```

> **Note:** SQL mode me `Messages` table se `SELECT * FROM Messages WHERE eventId = :eventId ORDER BY createdAt DESC LIMIT 200` hota hai; warna mock list filter hoti hai.

*(Write/send message API abhi add nahi ki gayi; zarurat ho to `POST /api/mobile/events/:id/messages` add ki ja sakti hai.)*

---

### 4.4 Create Event (Home > Create Event form)

**POST** `/api/mobile/events`

**Body**

```json
{
  "name": "Tech Meetup 2025",          // required
  "description": "Short description",  // optional
  "location": "Lahore, PK",            // optional
  "date": "2025-02-10",                // YYYY-MM-DD
  "time": "18:30",                     // "HH:MM" (24h string)
  "status": "upcoming",                // optional
  "category": "Technology",            // optional
  "invitedFriendIds": ["friend-id-1", "friend-id-2"]  // optional array of user IDs
}
```

**Response (201)**

```json
{
  "success": true,
  "data": {
    "id": "12",
    "name": "Tech Meetup 2025",
    "description": "Short description",
    "date": "2025-02-10",
    "time": "18:30",
    "location": "Lahore, PK",
    "status": "upcoming",
    "category": "Technology",
    "attendees": 0,
    "messages": 0
  }
}
```

Notes:

- Agar `DB_TYPE=sql` hai aur `Events` table maujood hai, event DB me insert hota hai, warna in‑memory mock list me add hota hai.
- `invitedFriendIds` ke liye `EventInvites` table ya in‑memory invite store use hota hai; yeh backend level par **invitation records** create karta hai (notifications tab unko read karega), lekin actual push/email flow alag se implement kiya ja sakta hai.

---

### 4.5 Upcoming Events (Home > “Upcoming Event” section)

**GET** `/api/mobile/events/upcoming`

**Query params (optional)**:

- `limit` – default `5` (max `500` se pehle `5` hi use ho raha hai; typical use: `3` ya `5`)

Example:

`GET /api/mobile/events/upcoming?limit=3`

**Response**

```json
{
  "success": true,
  "data": [
    {
      "id": "10",
      "name": "Tech Meetup 2025",
      "description": "Short description",
      "date": "2025-02-10",
      "time": "18:30",
      "location": "Lahore, PK",
      "status": "upcoming",
      "category": "Technology"
    },
    {
      "id": "11",
      "name": "Movie Night",
      "date": "2025-02-11",
      "time": "20:00",
      "location": "Cinema",
      "status": "upcoming",
      "category": "Entertainment"
    }
  ]
}
```

Backend logic:

- SQL mode: `SELECT * FROM Events WHERE date >= CURDATE() ORDER BY date ASC LIMIT :limit`
- Agar DB empty / table missing: mock events se filter karke future dates return.

---

## 5. Friends (Home “Friends Available”, Profile > Manage Friends)

### 5.1 Friends list (Manage Friends screen)

**GET** `/api/mobile/friends`

**Response**

```json
{
  "success": true,
  "data": [
    {
      "id": "friend-id-1",
      "name": "Alex Chen",
      "email": "alex@example.com",
      "avatar": null,
      "bio": null,
      "status": "accepted"
    }
  ]
}
```

Data source: `Friend` + `User` models (`status = 'accepted'`).

---

### 5.2 Friends Available (Home card)

**GET** `/api/mobile/friends/available`

Ye endpoint un friends ko deta hai jinke paas **aaj** ke din ke liye availability set hai (`Availabilities` se), aur unka friendly label (`Free Now`, `Free 6 PM`, `Free 8 PM`) return karta hai.

**Response**

```json
{
  "success": true,
  "data": [
    {
      "id": "friend-id-1",
      "name": "Alex Chen",
      "email": "alex@example.com",
      "avatar": null,
      "slot": "morning",     // "morning" | "afternoon" | "evening"
      "label": "Free Now",   // ya "Free 6 PM" / "Free 8 PM"
      "isNow": true
    },
    {
      "id": "friend-id-2",
      "name": "Sarah Kim",
      "email": "sarah@example.com",
      "avatar": null,
      "slot": "evening",
      "label": "Free 8 PM",
      "isNow": false
    }
  ]
}
```

Mapping:

- `slot = morning` → label `"Free 9 AM"`, `isNow = true` agar current time 06:00–12:00 ke beech ho.
- `slot = afternoon` → `"Free 6 PM"`, `isNow = true` 12:00–18:00.
- `slot = evening` → `"Free 8 PM"`, `isNow = true` 18:00–23:00.

---

### 5.3 Friend Requests (Add / Accept / Reject / Unfriend)

> Ye endpoints mobile app ke “Add Friend”, “Requests”, “Accept/Reject” actions ke liye hain.  
> Sab endpoints pe `Authorization: Bearer <access_token>` required hai.

#### 5.3.1 Send Friend Request

**POST** `/api/friends/request`

```json
{
  "targetUserId": "TARGET_USER_ID"
}
```

**Response (201)**

```json
{
  "message": "Friend request sent successfully",
  "friendRequest": {
    "id": "request-id",
    "requesterId": "current-user-id",
    "addresseeId": "TARGET_USER_ID",
    "status": "pending",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

#### 5.3.2 Get Pending Friend Requests (Received)

**GET** `/api/friends/pending`

**Response**

```json
{
  "count": 2,
  "requests": [
    {
      "id": "request-id",
      "requesterId": "friend-id",
      "addresseeId": "current-user-id",
      "status": "pending",
      "requester": {
        "id": "friend-id",
        "name": "Alex Chen",
        "email": "alex@example.com",
        "avatar": null
      }
    }
  ]
}
```

Mobile UI “New Friend Request” card yahan se feed le sakta hai.

---

#### 5.3.3 Get Sent Friend Requests

**GET** `/api/friends/sent`

**Response**

```json
{
  "count": 1,
  "requests": [
    {
      "id": "request-id",
      "requesterId": "current-user-id",
      "addresseeId": "friend-id",
      "status": "pending",
      "addressee": {
        "id": "friend-id",
        "name": "Sarah Kim",
        "email": "sarah@example.com",
        "avatar": null
      }
    }
  ]
}
```

---

#### 5.3.4 Accept Friend Request

**POST** `/api/friends/request/:requestId/accept`

Example: `/api/friends/request/REQUEST_ID/accept`

**Response**

```json
{
  "message": "Friend request accepted",
  "friendRequest": {
    "id": "REQUEST_ID",
    "status": "accepted",
    "...": "other fields"
  }
}
```

---

#### 5.3.5 Reject Friend Request

**POST** `/api/friends/request/:requestId/reject`

Example: `/api/friends/request/REQUEST_ID/reject`

**Response**

```json
{
  "message": "Friend request rejected"
}
```

---

#### 5.3.6 Cancel Sent Request

**DELETE** `/api/friends/request/:requestId`

Example: `/api/friends/request/REQUEST_ID`

Response:

```json
{
  "message": "Friend request cancelled"
}
```

---

#### 5.3.7 Unfriend

**DELETE** `/api/friends/:friendId`

Example: `/api/friends/FRIEND_USER_ID`

Response:

```json
{
  "message": "Friend removed"
}
```

---

#### 5.3.8 Check Friendship Status (Profile screen)

**GET** `/api/friends/status/:targetUserId`

Response:

```json
{
  "status": "none" | "pending" | "accepted" | "blocked" | "self",
  "isRequester": true
}
```

Iska use profile screen pe “Add Friend / Requested / Friends / Blocked” button state decide karne ke liye ho sakta hai.

---

## 6. Notifications (Alerts tab)

### 6.1 Notifications list

**GET** `/api/mobile/notifications`

Ye endpoint teen types ke alerts merge karke deta hai:

1. **Friend Requests** – pending friend requests
2. **Availability Matches** – aaj ke din mutual slot (user + friend)
3. **Event Invites** – `EventInvites` / in‑memory invites se.

**Response example**

```json
{
  "success": true,
  "data": [
    {
      "id": "fr_123",
      "type": "friend_request",
      "title": "New Friend Request",
      "message": "Alex Chen sent you a friend request",
      "createdAt": "2025-02-10T10:00:00.000Z",
      "data": {
        "requestId": "123",
        "fromUserId": "friend-id-1",
        "fromName": "Alex Chen"
      },
      "actions": {
        "primary": { "label": "Accept", "action": "accept_friend_request" },
        "secondary": { "label": "Decline", "action": "reject_friend_request" }
      }
    },
    {
      "id": "mutual_friend-id-2_2025-02-10_evening",
      "type": "mutual_free_time",
      "title": "Mutual Free Time",
      "message": "You and Sarah Kim are both free this evening",
      "createdAt": "2025-02-10T09:00:00.000Z",
      "data": {
        "friendId": "friend-id-2",
        "friendName": "Sarah Kim",
        "date": "2025-02-10",
        "slot": "evening"
      },
      "actions": {
        "primary": { "label": "Create Event", "action": "create_event_with_friend" }
      }
    },
    {
      "id": "inv_10_user-id",
      "type": "event_invitation",
      "title": "Event Invitation",
      "message": "Mike Ross invited you to \"Movie Night\"",
      "createdAt": "2025-02-10T08:00:00.000Z",
      "data": {
        "eventId": "10",
        "status": "pending",
        "date": "2025-02-11",
        "time": "20:00",
        "location": "Cinema"
      },
      "actions": {
        "primary": { "label": "Accept", "action": "accept_event_invite" },
        "secondary": { "label": "Decline", "action": "decline_event_invite" }
      }
    }
  ]
}
```

> **Note:** Accept/Decline buttons ke liye front‑end existing friends / events APIs (`/api/friends/...`, `/api/mobile/events/...`) use karega; agar zarurat ho to dedicated `POST /api/mobile/event-invites/:id/accept` jaise endpoints baad me add kiye ja sakte hain.

---

## 7. Error Format (Common)

Error responses `AppError` middleware se aate hain; typical shape:

```json
{
  "status": "fail",          // "fail" (4xx) ya "error" (5xx)
  "message": "Human readable error message"
}
```

Authorization error example:

```json
{
  "message": "No token"
}
```

Ya:

```json
{
  "message": "Invalid token"
}
```

Mobile client ko har protected call se pehle:

- `access_token` local storage / secure storage se read karke `Authorization` header set karna hai,
- agar `401` + `"Invalid token"` aaye to `mobile/auth/refresh` se naya token le kar call retry karna hai,
- agar `refresh` bhi fail ho jaye to user ko logout kar dena hai.



