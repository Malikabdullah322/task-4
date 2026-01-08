# User Management API Documentation (Task 3)

Base URL: `http://localhost:4000/api`

## 1. Create User
**Endpoint:** `POST /create`
**Description:** Creates a new user.

- **Request Body (JSON):**
```json
{
    "name": "Ali",
    "email": "ali@example.com"
}
```
- **Success Response (201 Created):**
```json
{
    "message": "user created successfully",
    "user": {
        "id": 1,
        "name": "Ali",
        "email": "ali@example.com"
    }
}
```
- **Error Response (400 Bad Request):**
```json
{
    "message": "name and email is required"
}
```

---

## 2. Get All Users
**Endpoint:** `GET /users`
**Description:** Returns a list of all users.

- **Success Response (200 OK):**
```json
{
    "users": [
        {
            "id": 1,
            "name": "Ali",
            "email": "ali@example.com"
        }
    ]
}
```

---

## 3. Get User by ID
**Endpoint:** `GET /users/:id`
**Example URL:** `http://localhost:4000/api/users/1`
**Description:** Gets details of a single user.

- **Success Response (200 OK):**
```json
{
    "message": "user found By id",
    "user": {
        "id": 1,
        "name": "Ali",
        "email": "ali@example.com"
    }
}
```
- **Error Response (404 Not Found):**
```json
{
    "message": "user not found"
}
```

---

## 4. Update User
**Endpoint:** `PUT /users/:id`
**Example URL:** `http://localhost:4000/api/users/1`
**Description:** Updates an existing user's name or email.

- **Request Body (JSON):**
```json
{
    "name": "Ali Updated",
    "email": "ali.new@example.com"
}
```
- **Success Response (200 OK):**
```json
{
    "message": "user updated successfully",
    "user": {
        "id": 1,
        "name": "Ali Updated",
        "email": "ali.new@example.com"
    }
}
```

---

## 5. Delete User
**Endpoint:** `DELETE /users/:id`
**Example URL:** `http://localhost:4000/api/users/1`
**Description:** Removes a user from the list.

- **Success Response (200 OK):**
```json
{
    "message": "user deleted successfully"
}
```
