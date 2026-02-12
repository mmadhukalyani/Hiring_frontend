import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function OnlineTest({ updateResult }) {
  const { applicationId } = useParams();
  const navigate = useNavigate();

  const questions = [
    { id: 1, question: "2 + 2 = ?", options: ["3", "4", "5"], answer: "4" },
    { id: 2, question: "HTML stands for ?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language"], answer: "Hyper Text Markup Language" }
  ];

  const [answers, setAnswers] = useState({});

  const handleChange = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  const submitTest = () => {
  let score = 0;
  questions.forEach((q) => {
    if (answers[q.id] === q.answer) score++;
  });

  const passed = score >= 1;
  updateResult(Number(applicationId), score, passed);
  navigate("/candidate");
};

  return (
    <div>
      <h2>Online Test</h2>

      {questions.map((q) => (
        <div key={q.id}>
          <p>{q.question}</p>
          {q.options.map((opt) => (
            <label key={opt}>
              <input
                type="radio"
                name={q.id}
                value={opt}
                onChange={(e) => handleChange(q.id, e.target.value)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button onClick={submitTest}>Submit</button>
    </div>
  );
}

export default OnlineTest;
