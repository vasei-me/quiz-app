import { useState } from "react";

const QuestionForm = ({
  question,
  questionNumber,
  totalQuestions,
  onSave,
  onDelete,
  onCancel,
}) => {
  const [formData, setFormData] = useState(
    question || {
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
    }
  );

  const handleQuestionChange = (e) => {
    setFormData({ ...formData, question: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const handleAddOption = () => {
    setFormData({
      ...formData,
      options: [...formData.options, ""],
    });
  };

  const handleRemoveOption = (index) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      let newCorrectAnswer = formData.correctAnswer;
      if (newCorrectAnswer >= newOptions.length) {
        newCorrectAnswer = newOptions.length - 1;
      }
      setFormData({
        ...formData,
        options: newOptions,
        correctAnswer: newCorrectAnswer,
      });
    }
  };

  const handleCorrectAnswerChange = (index) => {
    setFormData({ ...formData, correctAnswer: index });
  };

  const handleExplanationChange = (e) => {
    setFormData({ ...formData, explanation: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.question.trim()) {
      alert("Question text is required");
      return;
    }

    if (formData.options.some((opt) => !opt.trim())) {
      alert("All options must be filled");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="question-form">
      <div className="question-form-header">
        <h4>Question {questionNumber}</h4>
        {onDelete && (
          <button
            type="button"
            className="btn-delete-question"
            onClick={() => onDelete(questionNumber - 1)}
            title="Delete this question"
          >
            🗑️ Delete
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Question *</label>
          <textarea
            value={formData.question}
            onChange={handleQuestionChange}
            placeholder="Enter your question"
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label>Options *</label>
          <div className="options-container">
            {formData.options.map((option, index) => (
              <div key={index} className="option-input-group">
                <input
                  type="radio"
                  name="correct"
                  checked={formData.correctAnswer === index}
                  onChange={() => handleCorrectAnswerChange(index)}
                  title="Mark as correct answer"
                />
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  required
                />
                {formData.options.length > 2 && (
                  <button
                    type="button"
                    className="btn-remove-option"
                    onClick={() => handleRemoveOption(index)}
                    title="Remove this option"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          {formData.options.length < 6 && (
            <button
              type="button"
              className="btn-add-option"
              onClick={handleAddOption}
            >
              + Add Option
            </button>
          )}
        </div>

        <div className="form-group">
          <label>Explanation (Optional)</label>
          <textarea
            value={formData.explanation}
            onChange={handleExplanationChange}
            placeholder="Explain why this is the correct answer"
            rows="2"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save Question
          </button>
          {onCancel && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default QuestionForm;
