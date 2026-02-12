import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Hiring Management System</h1>

      <Link to="/hr">HR Dashboard</Link>
      <br />

      <Link to="/candidate">Candidate Dashboard</Link>
      <br />

      <Link to="/interviewer">Interviewer Dashboard</Link>
    </div>
  );
}

export default Home;
