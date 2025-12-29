# Login Guide - Universal Insurance Platform

## ✅ Login is Working!

The authentication system is fully functional. Here are the different ways to login:

---

## Method 1: Using Swagger UI (Easiest)

1. Go to http://localhost:8000/docs
2. Click on the **"Authorize"** button (🔒 icon at the top right)
3. Enter credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
4. Click "Authorize"
5. Now you can test all protected endpoints!

---

## Method 2: Using JSON Login Endpoint

**Endpoint**: `POST /api/v1/auth/login/json`

**Request**:
```bash
curl -X POST "http://localhost:8000/api/v1/auth/login/json" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

**Response**:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

---

## Method 3: Using OAuth2 Form Data

**Endpoint**: `POST /api/v1/auth/login`

**Request**:
```bash
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin&password=admin123"
```

---

## Using the Access Token

Once you have the token, include it in the Authorization header:

```bash
curl -X GET "http://localhost:8000/api/v1/auth/me" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

---

## Test Scripts

We've created test scripts for you:

```bash
# Test JSON login
python test_json_login.py

# Test form data login
python test_api_login.py

# Verify password hashing
python scripts/test_login.py
```

---

## Default Admin Credentials

- **Username**: `admin`
- **Email**: `admin@insurtech.com`
- **Password**: `admin123`

⚠️ **IMPORTANT**: Change this password in production!

---

## Common Issues & Solutions

### Issue 1: "Could not validate credentials"
**Solution**: Make sure you're including the token in the Authorization header:
```
Authorization: Bearer YOUR_TOKEN
```

### Issue 2: "Incorrect username or password"
**Solutions**:
1. Verify you're using `admin` / `admin123`
2. Run `python scripts/test_login.py` to verify the user exists
3. Run `python scripts/create_admin.py` to recreate the admin user

### Issue 3: Cannot connect to server
**Solution**: Make sure the server is running:
```bash
cd backend
python -m uvicorn app.main:app --reload --port 8000
```

### Issue 4: Using Postman/Insomnia
1. Set method to `POST`
2. URL: `http://localhost:8000/api/v1/auth/login/json`
3. Body type: `JSON`
4. Body content:
   ```json
   {
     "username": "admin",
     "password": "admin123"
   }
   ```

---

## Next Steps

Once logged in, you can:

1. **Get your user info**: `GET /api/v1/auth/me`
2. **Access providers**: `GET /api/v1/providers`
3. **Access standard fields**: `GET /api/v1/standard-fields`

All protected endpoints will require the Bearer token in the Authorization header.

---

## Creating New Users

**Endpoint**: `POST /api/v1/auth/register`

**Request**:
```json
{
  "email": "user@example.com",
  "username": "newuser",
  "full_name": "John Doe",
  "password": "securepassword123"
}
```

---

## Token Expiration

- Access tokens expire after **30 minutes**
- After expiration, you'll need to login again to get a new token
- You'll receive a 401 Unauthorized error when the token expires

---

**Need help?** The authentication system is fully tested and working. If you're still having issues, please share:
1. What tool you're using (Swagger UI, Postman, curl, etc.)
2. The exact error message you're seeing
3. The request format you're using
