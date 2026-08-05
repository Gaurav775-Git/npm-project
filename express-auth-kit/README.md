# express-auth-kit

## Description
`express-auth-kit` is a ready-to-use JWT authentication package for Express.js applications, utilizing PostgreSQL for user management. It provides user registration, login, and protected routes with JWT token authentication.

## Installation
To install the package, run the following command:

```bash
npm install express-auth-kit
```

## Setup
Before using the package, ensure you have the following environment variables set up in your `.env` file:

```
DATABASE_URL=your_postgresql_database_url
JWT_SECRET=your_jwt_secret
```

## Usage Example
Here’s a quick example of how to set up the authentication in your `app.js`:

```javascript
const express = require('express');
const auth = require('express-auth-kit');

const app = express();
app.use(express.json());

// Initialize authentication
app.use('/api/auth', auth({
    databaseUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET
}));

// Protected route example
app.get('/profile', auth.protect, (req, res) => {
    res.json({ user: req.user });
});

app.listen(5000);
```

## API Endpoints
- **POST /register**: Register a new user with email and password.
- **POST /login**: Log in an existing user and receive a JWT token.
- **GET /me**: Retrieve the current user's information (protected route).

## Middleware Usage
To protect your routes, use the `auth.protect` middleware:

```javascript
app.get('/protected-route', auth.protect, (req, res) => {
    res.json({ message: 'This is a protected route' });
});
```

## Configuration Options
- `databaseUrl`: The connection string for your PostgreSQL database.
- `jwtSecret`: A secret key used to sign the JWT tokens.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.