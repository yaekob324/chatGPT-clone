# ChatGPT Clone Backend

An Express and MySQL backend that stores conversations and generates assistant
responses with the Google Gemini API.

## Prerequisites

- Node.js 18 or later
- MySQL 8 or later
- A Google Gemini API key

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the environment file:

   ```bash
   cp .env.example .env
   ```

3. Add your database and Gemini credentials to `.env`:

   ```dotenv
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_DATABASE=chatgpt_clone
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL_NAME=gemini-2.5-flash
   ```

4. Create the database and table:

   ```bash
   mysql -u your_mysql_user -p
   ```

   ```sql
   CREATE DATABASE chatgpt_clone;
   USE chatgpt_clone;
   ```

   Then run [`db/schema.sql`](./db/schema.sql).

## Running the server

Start the backend from this directory:

```bash
node index.js
```

The API will be available at `http://localhost:5000`.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/chat/conversation` | Returns the 100 most recent conversation rows |
| `POST` | `/api/chat/conversation` | Sends a question to Gemini and stores both messages |

### Create a conversation

```bash
curl -X POST http://localhost:5000/api/chat/conversation \
  -H "Content-Type: application/json" \
  -d "{\"question\":\"Explain JavaScript closures\"}"
```

## Project structure

- `index.js` - Express server setup and database startup check
- `db/db.config.js` - MySQL connection pool
- `db/schema.sql` - Conversation table schema
- `src/api/main.routes.js` - Main API router
- `src/api/chat/` - Chat routes, controllers, and Gemini service
- `src/controller/error.controller.js` - Application error handling