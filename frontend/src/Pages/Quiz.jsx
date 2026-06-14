import { useState } from "react";
import { questions } from "../data/questions";
import { options } from "../data/options";
import { useNavigate } from "react-router-dom";
import "./Quiz.css";



function Quiz() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleSelect = (value) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: value,
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      //  console.log("Quiz Submitted");
      // console.log("Final Answers:", answers);
        localStorage.setItem(
       "quizAnswers",
       JSON.stringify(answers)
        );

       navigate("/Result");


    }
  };

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <h3>
          Question {currentQuestion + 1} of {questions.length}
        </h3>

        <h2 className="question">
          {questions[currentQuestion].question}
        </h2>

        <div className="options-container">
          {options.map((option) => (
            <button
              key={option.value}
              className={`option-btn ${
                answers[questions[currentQuestion].id] === option.value
                  ? "selected"
                  : ""
              }`}
              onClick={() => handleSelect(option.value)}
            >
              <span>{option.value}</span>
              <small>{option.label}</small>
            </button>
          ))}
        </div>



        <button className="next-btn" onClick={nextQuestion}>
          {currentQuestion === questions.length - 1
            ? "Submit"
            : "Next"}
        </button>
      </div>
    </div>
  );
}

export default Quiz;