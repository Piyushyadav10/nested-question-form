import { v4 as uuid } from "uuid";
import QuestionList from "./QuestionList";

export default function QuestionItem({
  question,
  questions,
  setQuestions,
  index,
  number,
  readonly
}) {
  const updateQuestion = (updated) => {
    const copy = [...questions];
    copy[index] = updated;
    setQuestions(copy);
  };

  const deleteQuestion = () => {
    const copy = questions.filter((_, i) => i !== index);
    setQuestions(copy);
  };

  const addChild = () => {
    updateQuestion({
      ...question,
      children: [
        ...question.children,
        {
          id: uuid(),
          text: "",
          type: "short",
          answer: null,
          children: []
        }
      ]
    });
  };

  return (
    <div className="question">
      <div className="question-header">{number}</div>

      {!readonly ? (
        <>
          <input
            value={question.text}
            placeholder="Enter question"
            onChange={(e) =>
              updateQuestion({ ...question, text: e.target.value })
            }
          />

          <select
            value={question.type}
            onChange={(e) =>
              updateQuestion({
                ...question,
                type: e.target.value,
                answer: null
              })
            }
          >
            <option value="short">Short Answer</option>
            <option value="boolean">True / False</option>
          </select>

          {question.type === "boolean" && (
            <select
              value={question.answer ?? ""}
              onChange={(e) =>
                updateQuestion({
                  ...question,
                  answer: e.target.value === "true"
                })
              }
            >
              <option value="">Select Answer</option>
              <option value="true">True</option>
              <option value="false">False</option>
            </select>
          )}

          <div className="actions">
            {question.type === "boolean" && question.answer === true && (
              <button onClick={addChild}>➕ Add Child</button>
            )}
            <button className="delete" onClick={deleteQuestion}>
              🗑 Delete
            </button>
          </div>
        </>
      ) : (
        <div className="review-text">{question.text}</div>
      )}

      {question.children.length > 0 && (
        <QuestionList
          questions={question.children}
          setQuestions={(children) =>
            updateQuestion({ ...question, children })
          }
          prefix={number.replace("Q", "")}
          readonly={readonly}
        />
      )}
    </div>
  );
}
