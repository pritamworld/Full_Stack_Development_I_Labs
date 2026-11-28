# Node.js Movie API – JWT + HTTPS + IAM-style Roles

This lab mirrors the Flask example using **Node.js + Express + MongoDB** with **JWT authentication**, optional **HTTPS**, and role-based access control (admin vs user).

## 1) Setup

```bash
# Node LTS recommended
npm install
cp .env.example .env  # edit if needed
```

Provide MongoDB via local `mongod` or Atlas. Update `MONGO_URI` in `.env` accordingly.

Run the API:

```bash
node src/server.js
# or during development
npm run dev
```

If no TLS certs are present, the server starts on HTTP.

## 2) Enable HTTPS (self-signed; dev only)

```bash
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
# optionally move/point CERT_PATH and KEY_PATH in .env
node src/server.js
# => HTTPS server on https://localhost:4000
```

Use `-k` with curl to skip verification of the self-signed cert.

## 3) Auth Flow (JWT)

- `POST /api/v1/auth/login` returns a JWT with `sub` and `role` claims (`admin` or `user`).
- All `/api/v1/movies` routes require a valid token.
- Admin-only actions: create/update/delete.
- `/api/v1/secure-admin` is an example non-CRUD admin route.

### Login (admin and user)

```bash
# Admin
curl -k -s https://localhost:4000/api/v1/auth/login   -H "Content-Type: application/json"   -d '{"username":"admin","password":"adminpw"}'

# User
curl -k -s https://localhost:4000/api/v1/auth/login   -H "Content-Type: application/json"   -d '{"username":"alice","password":"alicepw"}'
```

### Use the token

```bash
# List movies (any authenticated user)
curl -k https://localhost:4000/api/v1/movies   -H "Authorization: Bearer TOKEN"
```

### CRUD (admin only for write)

```bash
# Create
curl -k -X POST https://localhost:4000/api/v1/movies   -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json"   -d '{"title":"Inception","year":2010,"director":"Christopher Nolan","genres":["Sci-Fi","Thriller"],"rating":9}'

# Update
curl -k -X PUT https://localhost:4000/api/v1/movies/MOVIE_ID   -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json"   -d '{"rating":10}'

# Delete
curl -k -X DELETE https://localhost:4000/api/v1/movies/MOVIE_ID   -H "Authorization: Bearer TOKEN"
```

## 4) IAM-style Roles

- Tokens include a `role` claim.
- `requireRole('admin')` protects admin endpoints.
- Regular users can read but cannot write.

## 5) Production Notes

- Use a strong `JWT_SECRET`; rotate regularly.
- Terminate TLS with a real cert (proxy/LB).
- Use a real user store/IdP; hash passwords.
- Validate inputs and add request limits.
