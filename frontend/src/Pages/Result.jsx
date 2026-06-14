import { questions } from "../data/questions";
import "./result.css";


function Result() {
  const answers =
    JSON.parse(localStorage.getItem("quizAnswers")) || {};

  const scores = {
    pcm: 0,
    pcb: 0,
    commerce: 0,
    arts: 0,
  };

  questions.forEach((question) => {
    const answer = Number(answers[question.id]) || 0;

    scores[question.category] += answer;
  });

  const recommendedStream = Object.keys(scores).reduce(
    (a, b) => (scores[a] > scores[b] ? a : b)
  );

  const streamData = {
    pcm: {
      stream: "PCM (Physics, Chemistry, Mathematics)",
      careers: [
        "Software Engineer",
        "Data Scientist",
        "AI Engineer",
        "Web Developer",
        "Mechanical Engineer",
        "Civil Engineer",
        "Electrical Engineer",
      ],
    },

    pcb: {
      stream: "PCB (Physics, Chemistry, Biology)",
      careers: [
        "Doctor",
        "Dentist",
        "Pharmacist",
        "Nurse",
        "Veterinary Doctor",
        "Biotechnologist",
      ],
    },

    commerce: {
      stream: "Commerce",
      careers: [
        "Chartered Accountant (CA)",
        "Company Secretary (CS)",
        "Investment Banker",
        "Business Analyst",
        "Accountant",
        "Entrepreneur",
      ],
    },

    arts: {
      stream: "Arts / Humanities",
      careers: [
        "Lawyer",
        "Journalist",
        "Teacher",
        "Psychologist",
        "IAS Officer",
        "Political Analyst",
      ],
    },
  };

  return (
    <div className="result-container">
      <h1>Career Guidance Report</h1>

      <div className="score-card">
        <h2>Scores</h2>

        <p>PCM Score : {scores.pcm}</p>
        <p>PCB Score : {scores.pcb}</p>
        <p>Commerce Score : {scores.commerce}</p>
        <p>Arts Score : {scores.arts}</p>
      </div>

      <div className="recommendation-card">
        <h2>Recommended Stream</h2>

        <h1>
          {streamData[recommendedStream].stream}
        </h1>

        <h2>Career Options After 12th</h2>

        <ul>
          {streamData[recommendedStream].careers.map(
            (career, index) => (
              <li key={index}>{career}</li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}

export default Result;