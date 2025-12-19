# Interview Question Bank API Testing Guide

## Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   - Update `.env` file with your MongoDB URI and JWT secret
   - Ensure MongoDB is running locally or use MongoDB Atlas

3. **Start Server:**
   ```bash
   npm run dev
   ```

## API Endpoints for Thunder Client Testing

### Base URL: `http://localhost:5000`

## 1. Authentication Endpoints

### Register User
- **Method:** POST
- **URL:** `http://localhost:5000/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Expected Response:** 201 Created with JWT token

### Login User
- **Method:** POST
- **URL:** `http://localhost:5000/api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Expected Response:** 200 OK with JWT token

## 2. Question Endpoints (Protected - Requires Bearer Token)

### Create Question
- **Method:** POST
- **URL:** `http://localhost:5000/api/questions`
- **Headers:** 
  - `Content-Type: application/json`
  - `Authorization: Bearer YOUR_JWT_TOKEN`
- **Body:**
```json
{
  "title": "What is JavaScript closure?",
  "description": "Explain the concept of closures in JavaScript with examples",
  "category": "JavaScript",
  "difficulty": "Medium",
  "expectedAnswer": "A closure is a function that has access to variables in its outer scope...",
  "tags": ["javascript", "functions", "scope"]
}
```
- **Expected Response:** 201 Created

### Get All Questions (User-specific)
- **Method:** GET
- **URL:** `http://localhost:5000/api/questions`
- **Headers:** `Authorization: Bearer YOUR_JWT_TOKEN`
- **Expected Response:** 200 OK with array of questions

### Get Single Question
- **Method:** GET
- **URL:** `http://localhost:5000/api/questions/QUESTION_ID`
- **Headers:** `Authorization: Bearer YOUR_JWT_TOKEN`
- **Expected Response:** 200 OK with question details

### Update Question
- **Method:** PUT
- **URL:** `http://localhost:5000/api/questions/QUESTION_ID`
- **Headers:** 
  - `Content-Type: application/json`
  - `Authorization: Bearer YOUR_JWT_TOKEN`
- **Body:**
```json
{
  "title": "Updated: What is JavaScript closure?",
  "difficulty": "Hard"
}
```
- **Expected Response:** 200 OK with updated question

### Delete Question
- **Method:** DELETE
- **URL:** `http://localhost:5000/api/questions/QUESTION_ID`
- **Headers:** `Authorization: Bearer YOUR_JWT_TOKEN`
- **Expected Response:** 200 OK with success message

## Testing Checklist

- [ ] User registration works and returns JWT
- [ ] User login works with correct credentials
- [ ] Login fails with incorrect credentials
- [ ] Protected routes require Bearer token
- [ ] Users can only access their own questions
- [ ] All CRUD operations work for questions
- [ ] Proper status codes are returned
- [ ] Error messages are clear and helpful

## Sample Test Flow

1. Register a new user
2. Login with the user credentials
3. Copy the JWT token from login response
4. Create several questions using the token
5. Retrieve all questions (should only show user's questions)
6. Update a question
7. Delete a question
8. Try accessing without token (should fail with 401)