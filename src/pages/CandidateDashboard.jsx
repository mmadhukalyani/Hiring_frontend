import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CandidateDashboard({
  jobs = [],
  applications = [],
  applyJob
}) {
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState(null);

  const [form, setForm] = useState({
    name: "",
    dob: "",
    college: "",
    phone: "",
    email: "",
    cgpa: "",
    resumeFile: null
  });

  const handleChange = (e) => {
    if (e.target.name === "resumeFile") {
      setForm({ ...form, resumeFile: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.resumeFile) {
      alert("Please upload resume");
      return;
    }

    applyJob(selectedJob.id, form);

    setSelectedJob(null);
    setForm({
      name: "",
      dob: "",
      college: "",
      phone: "",
      email: "",
      cgpa: "",
      resumeFile: null
    });
  };

  return (
    <div>
      <h2>Candidate Dashboard</h2>

      {/* AVAILABLE JOBS */}
      <h3>Available Jobs</h3>

      {jobs.length === 0 && <p>No openings available</p>}

      {jobs.map((job) => (
        <div key={job.id}>
          <hr />
          <h4>{job.title}</h4>
          <p><strong>Role:</strong> {job.role}</p>
          <p><strong>Salary:</strong> {job.salary}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Description:</strong> {job.description}</p>

          <button onClick={() => setSelectedJob(job)}>
            Apply
          </button>
        </div>
      ))}

      {/* APPLICATION FORM */}
      {selectedJob && (
        <div>
          <hr />
          <h3>Apply for {selectedJob.title}</h3>

          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
            <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
            <input name="college" placeholder="College Name" value={form.college} onChange={handleChange} required />
            <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email ID" value={form.email} onChange={handleChange} required />
            <input name="cgpa" placeholder="CGPA" value={form.cgpa} onChange={handleChange} required />
            <label>Upload Resume:</label>
            <input type="file" name="resumeFile" onChange={handleChange} required />
            <button type="submit">Submit Application</button>
          </form>
        </div>
      )}

      {/* MY APPLICATIONS */}
      <h3>My Applications</h3>

      {applications.length === 0 && <p>No applications yet</p>}

      {applications.map((app) => (
        <div key={app.id}>
          <hr />
          <p><strong>Status:</strong> {app.status}</p>

          {/* TEST */}
          {app.status === "TEST_SCHEDULED" && (
            <>
              <p>
                Test Scheduled At:{" "}
                {new Date(app.testDateTime).toLocaleString()}
              </p>
              <button onClick={() => navigate(`/test/${app.id}`)}>
                Start Test
              </button>
            </>
          )}

          {app.status === "FAILED" && (
            <p>You did not clear the test.</p>
          )}

          {/* L1 INTERVIEW */}
          {app.status === "INTERVIEW_SCHEDULED" && (
            <>
              <p>
                L1 Interview At:{" "}
                {new Date(app.interviewDateTime).toLocaleString()}
              </p>
              <a href={app.interviewLink} target="_blank">
                Join L1 Interview
              </a>
            </>
          )}

          {/* L1 RESULT */}
          {app.status === "SELECTED" && (
            <>
              <p><strong>You cleared L1 Interview.</strong></p>
              {app.interviewComments && (
                <p>L1 Comments: {app.interviewComments}</p>
              )}
            </>
          )}

          {app.status === "REJECTED" && (
            <>
              <p><strong>You were rejected in L1.</strong></p>
              {app.interviewComments && (
                <p>L1 Comments: {app.interviewComments}</p>
              )}
            </>
          )}

          {app.status === "PENDING" && (
            <p>L1 result is pending.</p>
          )}

          {/* L2 INTERVIEW */}
          {app.status === "L2_SCHEDULED" && (
            <>
              <p>
                L2 Interview At:{" "}
                {new Date(app.l2InterviewDateTime).toLocaleString()}
              </p>
              <a href={app.l2InterviewLink} target="_blank">
                Join L2 Interview
              </a>
            </>
          )}

          {/* L2 RESULT */}
          {app.status === "L2_SELECTED" && (
            <>
              <p>
                <strong>Congratulations! You cleared L2 Interview.</strong>
              </p>
              {app.l2Comments && (
                <p>L2 Comments: {app.l2Comments}</p>
              )}
            </>
          )}

          {app.status === "L2_REJECTED" && (
            <>
              <p>
                <strong>You were not selected in L2.</strong>
              </p>
              {app.l2Comments && (
                <p>L2 Comments: {app.l2Comments}</p>
              )}
            </>
          )}

          {app.status === "L2_PENDING" && (
            <p>L2 result is pending.</p>
          )}
          {app.status === "OFFER_RELEASED" && (
  <>
    <p>
      <strong>Congratulations! Offer Letter Released.</strong>
    </p>
    {app.l2Comments && (
      <p>L2 Comments: {app.l2Comments}</p>
    )}
  </>
)}

        </div>
      ))}
    </div>
  );
}

export default CandidateDashboard;
