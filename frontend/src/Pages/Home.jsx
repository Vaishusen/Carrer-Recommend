import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Career Guidance System</h1>

      <p>
        Find your best career path by answering
        20 simple questions.
      </p>

      <button
        onClick={() => navigate("/quiz")}
      >
        Start Quiz
      </button>
    </div>
  );
}

export default Home;