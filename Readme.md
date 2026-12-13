# Backend Series

Backend Series is a Node.js backend learning project based on Hitesh Choudhary's backend development tutorials. It demonstrates how to structure an Express application, connect it to MongoDB, define Mongoose models, handle file uploads, and organize reusable middleware and utilities.

> This repository is under active development and is intended as a learning project rather than a production-ready application.

## Features

- Express.js server with JSON and URL-encoded request support
- CORS and cookie-parser middleware
- MongoDB connection through Mongoose
- User and video Mongoose schemas
- Password hashing with bcrypt
- JWT access and refresh token generation
- Cloudinary integration for remote file storage
- Multer configuration for temporary local uploads
- Centralized API response, API error, and async handler utilities

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- Cloudinary
- Multer
- dotenv
- nodemon

## Project Structure

```text
backendSeries/
├── src/
│   ├── controllers/       # Request handlers
│   ├── db/                # MongoDB connection setup
│   ├── middlewares/       # Multer file-upload middleware
│   ├── models/            # Mongoose user and video schemas
│   ├── routes/            # Express route definitions
│   ├── utils/             # Cloudinary and response helpers
│   ├── app.js             # Express app configuration
│   ├── constants.js       # Shared constants
│   └── index.js           # Application entry point
├── .env.sample            # Example environment variables
├── package.json
└── package-lock.json
```

## Prerequisites

Make sure the following tools and services are available:

- Node.js 18 or newer
- npm
- A MongoDB database, such as MongoDB Atlas
- A Cloudinary account for media uploads

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/faizan-siddique193/backendSeries.git
   cd backendSeries
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create the environment file:

   ```bash
   cp .env.sample .env
   ```

4. Add your MongoDB, JWT, CORS, and Cloudinary credentials to `.env`.

5. Create the temporary upload directory used by Multer:

   ```bash
   mkdir -p public/temp
   ```

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | Port where the Express server listens. Defaults to `8000`. |
| `MONGODB_URL` | MongoDB connection URL without the database name. The app appends `videotube`. |
| `CORS_ORIGIN` | Allowed frontend origin, or `*` for all origins during development. |
| `ACCESS_TOKEN_SECRET` | Secret used to sign access tokens. |
| `ACCESS_TOKEN_EXPIRY` | Access token lifetime, for example `1d`. |
| `REFRESH_TOKEN_SECRET` | Secret used to sign refresh tokens. |
| `REFRESH_TOKEN_EXPIRY` | Refresh token lifetime, for example `10d`. |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret. |

Never commit `.env` or real credentials to the repository.

## Running the Server

Start the development server with nodemon:

```bash
npm run dev
```

The server is available at:

```text
http://localhost:8000
```

## API

The current API version is mounted under `/api/v1/users`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/v1/users/register` | Registers a user; the current handler is a learning placeholder and returns a JSON status message. |

Example request:

```bash
curl -X POST http://localhost:8000/api/v1/users/register
```

Example response:

```json
{
  "message": "I am using postman"
}
```

Additional routes and full user registration logic are still in development.

## Development Notes

- The database name is configured as `videotube` in `src/constants.js`.
- Temporary upload files are stored in `public/temp` before being sent to Cloudinary.
- Mongoose user passwords are hashed automatically before a save.
- The video model supports watch history references and aggregate pagination.

## Contributing

Contributions that improve the learning structure, documentation, validation, error handling, or API implementation are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Open a pull request with a clear description of the update.
