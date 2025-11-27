# User-Generated Quiz Feature Documentation

## Overview

The Quiz Master application has been enhanced with a complete user-generated quiz system. Users can now create, edit, publish, and manage their own quizzes with full control over content and publishing options.

## Key Features Added

### 1. **Quiz Creation & Builder**

- **QuizBuilder Component**: A comprehensive interface for creating and editing quizzes
- Users can add/edit/delete questions
- Support for multiple choice questions with customizable options
- Explanations for correct answers
- Draft saving functionality

### 2. **Quiz Management**

- **MyQuizzes Component**: View all user-created quizzes
- Filter between drafts and published quizzes
- Edit existing quizzes
- Publish/unpublish quizzes
- Delete quizzes with confirmation
- Track number of attempts on each quiz

### 3. **Enhanced Quiz Model**

New fields in the Quiz schema:

- `isDraft`: Boolean to mark quizzes as drafts or final
- `isPublished`: Boolean for publishing status
- `author`: Object with author name and email
- `createdBy`: Reference to the user who created it (required)
- `tags`: Array of tags for categorization
- `passingScore`: Customizable passing percentage (default: 70%)
- `allowRetake`: Boolean to allow quiz retakes
- `duration`: Time per question in seconds

### 4. **Backend API Routes**

#### Quiz Management Routes (All Protected with Auth)

```
GET    /quizzes              - Get all published quizzes
GET    /quizzes/:id          - Get single quiz
GET    /quizzes/my-quizzes   - Get user's quizzes (drafts + published)
POST   /quizzes              - Create new quiz
PUT    /quizzes/:id          - Update quiz (owner only)
PATCH  /quizzes/:id/publish  - Publish quiz (owner only)
PATCH  /quizzes/:id/unpublish - Unpublish quiz (owner only)
DELETE /quizzes/:id          - Delete quiz (owner only)
PATCH  /quizzes/:id/attempt  - Increment attempt count
```

### 5. **Frontend Navigation**

New navigation item added:

- "✏️ My Quizzes" - Access to quiz management page

### 6. **Quiz Creation Process**

#### Step 1: Access Quiz Builder

- Click "✏️ My Quizzes" in navigation
- Click "➕ Create New Quiz" button

#### Step 2: Enter Quiz Information

- **Title**: Quiz name (max 100 characters)
- **Description**: Quiz overview (max 500 characters)
- **Category**: Select from predefined categories
- **Difficulty**: Easy, Medium, or Hard
- **Time Per Question**: Set duration in seconds (10-300)
- **Passing Score**: Set passing percentage (0-100)
- **Tags**: Add comma-separated tags for categorization
- **Allow Retake**: Toggle whether users can retake the quiz

#### Step 3: Add Questions

- Click "➕ Add Question" button
- For each question:
  - Enter question text
  - Add minimum 2 options (maximum 6)
  - Select correct answer using radio button
  - Add optional explanation
  - Save or delete questions as needed

#### Step 4: Publish Quiz

- Minimum 3 questions required
- Click "Save as Draft" to save without publishing
- Click "Publish Quiz" to make publicly available

### 7. **Question Form Features**

- **Dynamic Options**: Add/remove answer options
- **Correct Answer Selection**: Radio button to mark correct answer
- **Explanations**: Optional explanations for learning
- **Validation**: Ensures all fields are filled before saving
- **Full CRUD**: Create, read, update, delete questions

## Validation Rules

### Quiz Validation

- Title is required
- Description is required
- Minimum 3 questions required to publish
- Duration must be between 10-300 seconds
- Passing score must be 0-100

### Question Validation

- Question text is required
- Minimum 2 options required
- All options must be filled
- Correct answer must be selected
- All options must be unique text

## Usage Workflow

### Creating a Quiz

1. Navigate to "My Quizzes"
2. Click "Create New Quiz"
3. Fill in quiz information
4. Add questions one by one
5. Save as draft or publish immediately

### Editing a Quiz

1. Go to "My Quizzes"
2. Click "Edit" on desired quiz
3. Modify quiz details or questions
4. Click "Update Quiz" to save changes

### Publishing/Unpublishing

- Click "Publish" to make quiz public
- Click "Unpublish" to make it private again
- Unpublished quizzes don't appear in the Browse section

### Managing Quizzes

- **View Status**: See if quiz is Draft or Published
- **See Attempts**: Track how many users have taken the quiz
- **Filter**: View all, drafts only, or published only
- **Delete**: Permanently remove a quiz

## UI Components

### QuizBuilder Component

- Full quiz creation and editing interface
- Step-by-step question management
- Real-time validation
- Error messages for user guidance

### QuestionForm Component

- Dedicated question creation/editing
- Dynamic option management
- Radio button for correct answer selection
- Option to add/remove options

### MyQuizzes Component

- List all user quizzes
- Filter by status (all/drafts/published)
- Quick actions (edit/publish/delete)
- Quiz metadata display (category, difficulty, attempts)

## Styling

### New CSS Classes

- `.quiz-builder` - Main builder container
- `.question-form` - Question form styling
- `.my-quizzes` - Quiz management page
- `.my-quiz-card` - Individual quiz card in list
- `.quiz-filter-tabs` - Filter tab styling
- `.badge-*` - Various badge styles for metadata

### Responsive Design

- Mobile-friendly layouts
- Responsive grid for quiz lists
- Touch-friendly buttons and controls
- Adaptive form layouts

## API Service Updates

### New Methods in apiService.js

```javascript
getMyQuizzes(); // Fetch user's quizzes
createQuiz(quizData); // Create new quiz
updateQuiz(quizId, data); // Update existing quiz
publishQuiz(quizId); // Publish a quiz
unpublishQuiz(quizId); // Unpublish a quiz
deleteQuiz(quizId); // Delete a quiz
```

## Authorization & Security

### Backend Validation

- All create/update/delete routes require authentication
- Quiz ownership verified before modifications
- Minimum questions validation before publishing
- User info automatically captured from token

### Frontend Validation

- Form validation before submission
- User confirmation for destructive actions (delete)
- Error handling and user feedback
- Loading states during API calls

## Future Enhancement Possibilities

1. **Quiz Duplication**: Allow users to copy existing quizzes
2. **Bulk Import**: Import questions from CSV/JSON
3. **Question Banking**: Reusable question libraries
4. **Collaborative Creation**: Multiple users creating quiz together
5. **Analytics Dashboard**: Detailed stats on quiz performance
6. **Question Types**: Support multiple question formats (essay, true/false, etc.)
7. **Media Support**: Add images/videos to questions
8. **Schedule Publishing**: Schedule quiz publication for future dates
9. **Question Randomization**: Randomize question order for test takers
10. **Export Quizzes**: Export quizzes as PDF or other formats

## Error Handling

The system includes comprehensive error handling:

- Network error messages
- Validation error alerts
- Authorization error handling
- Loading states during async operations
- User-friendly error messages

## Performance Considerations

- Quizzes loaded on-demand
- Questions edited individually
- Efficient state management
- API calls optimized with proper endpoints
- Caching of user quizzes

## Testing Recommendations

1. Test quiz creation with various inputs
2. Verify validation rules
3. Test publish/unpublish workflows
4. Verify quiz deletion with confirmation
5. Test editing existing quizzes
6. Validate authorization on backend
7. Test with different screen sizes
8. Test error scenarios

## File Structure

```
src/
├── components/
│   ├── Quiz/
│   │   ├── QuizBuilder.jsx      (NEW)
│   │   ├── QuestionForm.jsx     (NEW)
│   │   ├── MyQuizzes.jsx        (NEW)
│   │   └── ...other components
│   └── UI/
│       └── Navigation.jsx       (UPDATED)
├── services/
│   └── apiService.js            (UPDATED)
├── App.jsx                       (UPDATED)
└── app.css                       (UPDATED)

backend/
├── models/
│   └── Quiz.js                  (UPDATED)
└── routes/
    └── quizRoutes.js            (UPDATED)
```

## Troubleshooting

### Quiz not saving

- Verify all required fields are filled
- Check browser console for error messages
- Ensure backend server is running
- Check user authentication status

### Questions not appearing

- Verify question was saved successfully
- Check question count in header
- Refresh page if display issue persists

### Publish button disabled

- Need minimum 3 questions
- All questions must be valid
- Check title and description are filled

### Changes not persisting

- Check API response for errors
- Verify network connectivity
- Check backend logs for issues
