# API Documentation - User-Generated Quizzes

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

---

## Quiz Endpoints

### 1. Get All Published Quizzes

**Endpoint:** `GET /quizzes`

**Authentication:** Not required

**Query Parameters:**

- `category` (optional) - Filter by category
- `difficulty` (optional) - Filter by difficulty

**Response:**

```json
[
  {
    "_id": "quiz_id",
    "title": "JavaScript Basics",
    "description": "Test your JavaScript knowledge",
    "category": "JavaScript",
    "difficulty": "Medium",
    "totalQuestions": 5,
    "attempts": 42,
    "author": {
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

---

### 2. Get User's Quizzes

**Endpoint:** `GET /quizzes/my-quizzes`

**Authentication:** Required

**Response:** Returns all quizzes created by the authenticated user (drafts + published)

```json
[
  {
    "_id": "quiz_id",
    "title": "My First Quiz",
    "description": "Draft quiz",
    "category": "General",
    "difficulty": "Easy",
    "totalQuestions": 3,
    "attempts": 0,
    "isDraft": true,
    "isPublished": false,
    "createdAt": "2024-01-20T15:45:00Z"
  }
]
```

---

### 3. Get Single Quiz

**Endpoint:** `GET /quizzes/:id`

**Authentication:** Not required

**Path Parameters:**

- `id` - Quiz ID (MongoDB ObjectId)

**Response:**

```json
{
  "_id": "quiz_id",
  "title": "JavaScript Fundamentals",
  "description": "Learn JavaScript basics",
  "category": "JavaScript",
  "difficulty": "Medium",
  "duration": 60,
  "questions": [
    {
      "id": 1,
      "question": "What does var stand for?",
      "options": ["Variable", "Variant", "Vector", "Virtual"],
      "correctAnswer": 0,
      "explanation": "var is short for variable"
    }
  ],
  "totalQuestions": 1,
  "createdBy": "user_id",
  "author": {
    "name": "Jane Smith",
    "email": "jane@example.com"
  },
  "isPublished": true,
  "isDraft": false,
  "tags": ["javascript", "beginner"],
  "passingScore": 70,
  "allowRetake": true,
  "attempts": 15,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

---

### 4. Create New Quiz

**Endpoint:** `POST /quizzes`

**Authentication:** Required

**Request Body:**

```json
{
  "title": "My New Quiz",
  "description": "A quiz about programming",
  "category": "JavaScript",
  "difficulty": "Hard",
  "duration": 120,
  "tags": ["programming", "advanced"],
  "passingScore": 75,
  "questions": [
    {
      "question": "What is closure?",
      "options": [
        "A function with access to outer scope",
        "A type of loop",
        "A CSS property",
        "A JavaScript keyword"
      ],
      "correctAnswer": 0,
      "explanation": "Closures allow functions to access outer scope variables"
    },
    {
      "question": "What is async/await?",
      "options": [
        "CSS properties",
        "A syntax for promises",
        "DOM methods",
        "None of the above"
      ],
      "correctAnswer": 1,
      "explanation": "async/await is syntactic sugar for promises"
    },
    {
      "question": "What does REST stand for?",
      "options": [
        "Representational State Transfer",
        "Remote Echo Service Test",
        "Response State Token",
        "Resource Execution System"
      ],
      "correctAnswer": 0,
      "explanation": "REST stands for Representational State Transfer"
    }
  ]
}
```

**Response:**

```json
{
  "message": "Quiz created successfully",
  "quiz": {
    "_id": "new_quiz_id",
    "title": "My New Quiz",
    "isDraft": true,
    "isPublished": false,
    "totalQuestions": 3,
    "createdBy": "user_id",
    "author": {
      "name": "User Name",
      "email": "user@example.com"
    }
  }
}
```

**Validation Rules:**

- `title` required, max 100 chars
- `description` required, max 500 chars
- `questions` required, minimum 3
- Each question must have: `question`, `options` (2-6), `correctAnswer`
- All fields must be non-empty

---

### 5. Update Quiz

**Endpoint:** `PUT /quizzes/:id`

**Authentication:** Required (must be quiz creator)

**Path Parameters:**

- `id` - Quiz ID

**Request Body:**

```json
{
  "title": "Updated Quiz Title",
  "description": "Updated description",
  "category": "React",
  "difficulty": "Medium",
  "duration": 90,
  "tags": ["react", "hooks"],
  "passingScore": 65,
  "questions": [
    {
      "question": "What are React Hooks?",
      "options": [
        "Functions that let you use state",
        "CSS styling methods",
        "HTTP request methods",
        "Database queries"
      ],
      "correctAnswer": 0,
      "explanation": "Hooks allow you to use state in functional components"
    }
  ]
}
```

**Response:**

```json
{
  "message": "Quiz updated successfully",
  "quiz": {
    /* updated quiz object */
  }
}
```

**Authorization:** Only the quiz creator can update

---

### 6. Publish Quiz

**Endpoint:** `PATCH /quizzes/:id/publish`

**Authentication:** Required (must be quiz creator)

**Path Parameters:**

- `id` - Quiz ID

**Request Body:** Empty `{}`

**Response:**

```json
{
  "message": "Quiz published successfully",
  "quiz": {
    "_id": "quiz_id",
    "title": "Quiz Title",
    "isPublished": true,
    "isDraft": false
  }
}
```

**Requirements:**

- Quiz must have minimum 3 questions
- Only quiz creator can publish
- Only unpublished quizzes can be published

---

### 7. Unpublish Quiz

**Endpoint:** `PATCH /quizzes/:id/unpublish`

**Authentication:** Required (must be quiz creator)

**Path Parameters:**

- `id` - Quiz ID

**Request Body:** Empty `{}`

**Response:**

```json
{
  "message": "Quiz unpublished successfully",
  "quiz": {
    "_id": "quiz_id",
    "title": "Quiz Title",
    "isPublished": false
  }
}
```

**Authorization:** Only quiz creator can unpublish

---

### 8. Delete Quiz

**Endpoint:** `DELETE /quizzes/:id`

**Authentication:** Required (must be quiz creator)

**Path Parameters:**

- `id` - Quiz ID

**Response:**

```json
{
  "message": "Quiz deleted successfully"
}
```

**Authorization:** Only quiz creator can delete
**Warning:** This action is permanent!

---

### 9. Update Quiz Attempts

**Endpoint:** `PATCH /quizzes/:id/attempt`

**Authentication:** Not required

**Path Parameters:**

- `id` - Quiz ID

**Request Body:** Empty `{}`

**Response:**

```json
{
  "_id": "quiz_id",
  "title": "Quiz Title",
  "attempts": 16
}
```

**Purpose:** Increments the attempts counter when a user takes a quiz

---

## Error Responses

### 400 Bad Request

```json
{
  "message": "Missing required fields"
}
```

**Causes:**

- Missing title, description, or questions
- Invalid question format
- Less than 3 questions for publishing

### 403 Forbidden

```json
{
  "message": "Unauthorized"
}
```

**Causes:**

- Attempting to edit/delete another user's quiz
- Missing authentication token

### 404 Not Found

```json
{
  "message": "Quiz not found"
}
```

**Causes:**

- Quiz ID doesn't exist
- Quiz was deleted

### 500 Internal Server Error

```json
{
  "message": "Error message",
  "error": "Error details"
}
```

---

## Usage Examples

### Example 1: Create and Publish a Quiz

```javascript
// Step 1: Create quiz as draft
const quizData = {
  title: "Python Basics",
  description: "Learn Python fundamentals",
  category: "General",
  difficulty: "Easy",
  questions: [
    {
      question: "What is Python?",
      options: ["Language", "Snake", "Framework", "Library"],
      correctAnswer: 0,
      explanation: "Python is a programming language",
    },
    {
      question: "What is pip?",
      options: ["Module", "Package manager", "IDE", "Testing tool"],
      correctAnswer: 1,
      explanation: "pip is Python's package manager",
    },
    {
      question: "What is Django?",
      options: ["Language", "Framework", "Library", "Package"],
      correctAnswer: 1,
      explanation: "Django is a Python web framework",
    },
  ],
};

const response = await fetch("http://localhost:5000/api/quizzes", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer <token>",
  },
  body: JSON.stringify(quizData),
});

// Step 2: Publish the quiz
const quizId = (await response.json()).quiz._id;

const publishResponse = await fetch(
  `http://localhost:5000/api/quizzes/${quizId}/publish`,
  {
    method: "PATCH",
    headers: {
      Authorization: "Bearer <token>",
    },
  }
);
```

### Example 2: Get User's Quizzes

```javascript
const response = await fetch("http://localhost:5000/api/quizzes/my-quizzes", {
  headers: {
    Authorization: "Bearer <token>",
  },
});

const myQuizzes = await response.json();
console.log(myQuizzes);
```

### Example 3: Update a Quiz

```javascript
const updateData = {
  title: "Updated Python Basics",
  description: "Comprehensive Python course",
  difficulty: "Medium",
  questions: [
    // ... updated questions
  ],
};

const response = await fetch(`http://localhost:5000/api/quizzes/${quizId}`, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer <token>",
  },
  body: JSON.stringify(updateData),
});
```

---

## Rate Limiting

Currently no rate limiting is implemented. Consider adding:

- Request throttling for public endpoints
- Rate limiting for quiz creation (prevent spam)
- Cache control headers

---

## Pagination

Pagination is not currently implemented. Consider adding:

- `page` and `limit` query parameters
- Total count in response
- Prev/next links

---

## Sorting & Filtering

Currently supported:

- Filter by category
- Filter by difficulty

Consider adding:

- Sort by creation date
- Sort by attempts
- Sort by title
- Full-text search

---

## Data Types

### Category Enum

- "JavaScript"
- "React"
- "HTML/CSS"
- "General"
- "Advanced"

### Difficulty Enum

- "Easy"
- "Medium"
- "Hard"

---

## Best Practices

1. **Always include authentication** for user-specific operations
2. **Validate input** before sending to API
3. **Handle errors** gracefully in client
4. **Use appropriate HTTP methods** (GET, POST, PUT, DELETE, PATCH)
5. **Include descriptive error messages**
6. **Test with various input** combinations

---

## Future API Enhancements

- WebSocket support for real-time updates
- Batch operations for multiple quizzes
- Advanced search and filtering
- Quiz templates/cloning
- Collaborative editing
- Version history
- Quiz scheduling

---

## Support

For API issues or questions, refer to:

- Backend error logs
- Request/response debugging
- Browser network tab
- Server console output
