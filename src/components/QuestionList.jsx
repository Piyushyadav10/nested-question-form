import QuestionItem from "./QuestionItem";

export default function QuestionList({
  questions,
  setQuestions,
  prefix,
  readonly
}) {
  return (
    <div>
      {questions.map((q, index) => {
        const number = prefix ? `${prefix}.${index + 1}` : `${index + 1}`;
        return (
          <QuestionItem
            key={q.id}
            question={q}
            questions={questions}
            setQuestions={setQuestions}
            index={index}
            number={`Q${number}`}
            readonly={readonly}
          />
        );
      })}
    </div>
  );
}
