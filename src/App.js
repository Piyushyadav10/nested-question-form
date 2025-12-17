import React, { useState, useEffect } from "react";
import QuestionList from "./components/QuestionList";
import { v4 as uuid } from "uuid";
import "./App.css";

export default function App() {
  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem("questions");
    return saved ? JSON.parse(saved) : [];
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem("questions", JSON.stringify(questions));
  }, [questions]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: uuid(), text: "", type: "short", answer: null, children: [] }
    ]);
  };

  return (
    <div className="container">
      <h1>Nested Question Form</h1>

      {!submitted && (
        <>
          <button className="add-btn" onClick={addQuestion}>
            ➕ Add New Question
          </button>

          <QuestionList
            questions={questions}
            setQuestions={setQuestions}
            prefix=""
          />

          <button
            className="submit-btn"
            onClick={() => setSubmitted(true)}
          >
            ✅ Submit
          </button>
        </>
      )}

      {submitted && (
        <>
          <h2>Review</h2>
          <QuestionList questions={questions} readonly prefix="" />
          <button onClick={() => setSubmitted(false)}>✏️ Edit</button>
        </>
      )}
    </div>
  );
}
