# User Registration Endpoint Documentation

## Endpoint

`POST /users/register`

## Description

Registers a new user in the system. This endpoint validates the input, creates a user, and returns an authentication token along with the user data upon successful registration.

## Request Body

The request body must be a JSON object with the following structure:

```
{
  "fullname": {
    "firstname": "string (min 3 chars, required)",
    "lastname": "string (min 3 chars, optional)"
  },
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

### Example

```
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

## Responses

- **201 Created**

  - **Description:** User registered successfully. Returns a JWT token and user data.
  - **Body:**
    ```json
    {
      "token": "<jwt_token>",
      "user": {
        "_id": "<user_id>",
        "fullname": {
          "firstname": "John",
          "lastname": "Doe"
        },
        "email": "john.doe@example.com"
      }
    }
    ```

- **400 Bad Request**
  - **Description:** Validation failed. Returns an array of error messages.
  - **Body:**
    ```json
    {
      "errors": [
        { "msg": "Invalid Email", "param": "email", ... },
        { "msg": "First name must be at least 3 characters long", "param": "fullname.firstname", ... },
        { "msg": "Password must be at least 6 characters long", "param": "password", ... }
      ]
    }
    ```

## Notes

- The `email` must be unique.
- The `password` is stored securely (hashed) and never returned in responses.
- The JWT token can be used for authenticated requests.
