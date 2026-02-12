import { useState } from "react";

function HrDashboard(props) {
  const addJob = props.addJob;
  const jobs = props.jobs || [];
  const applications = props.applications || [];
  const scheduleTest = props.scheduleTest;
  const moveToInterview = props.moveToInterview;
  const scheduleInterview = props.scheduleInterview;
  const scheduleL2Interview = props.scheduleL2Interview;

  const [form, setForm] = useState({
    title: "",
    role: "",
    salary: "",
    location: "",
    description: ""
  });

  const [testInputs, setTestInputs] = useState({});
  const [interviewInputs, setInterviewInputs] = useState({});
  const [l2Inputs, setL2Inputs] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (addJob) addJob(form);

    setForm({
      title: "",
      role: "",
      salary: "",
      location: "",
      description: ""
    });
  };

  return (
    <div>
      <h2>HR Dashboard</h2>

      {/* POST JOB */}
      <h3>Post New Job</h3>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Job Title" value={form.title} onChange={handleChange} required />
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} required />
        <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
        <textarea name="description" placeholder="Job Description" value={form.description} onChange={handleChange} required />
        <button type="submit">Post Job</button>
      </form>

      {/* POSTED JOBS */}
      <h3>Posted Jobs</h3>
      {jobs.length === 0 && <p>No jobs posted yet</p>}

      {jobs.map((job) => (
        <div key={job.id}>
          <hr />
          <h4>{job.title}</h4>
          <p><strong>Role:</strong> {job.role}</p>
          <p><strong>Salary:</strong> {job.salary}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Description:</strong> {job.description}</p>
        </div>
      ))}

      {/* APPLICATIONS */}
      <h3>Applications</h3>
      {applications.length === 0 && <p>No applications yet</p>}

      {applications.map((app) => (
        <div key={app.id}>
          <hr />

          <h4>Candidate Details</h4>
          <p><strong>Name:</strong> {app.candidate?.name}</p>
          <p><strong>College:</strong> {app.candidate?.college}</p>
          <p><strong>Email:</strong> {app.candidate?.email}</p>
          <p><strong>Phone:</strong> {app.candidate?.phone}</p>
          <p><strong>CGPA:</strong> {app.candidate?.cgpa}</p>
          <p><strong>DOB:</strong> {app.candidate?.dob}</p>

          <p><strong>Status:</strong> {app.status}</p>

          {/* TEST SCHEDULING */}
          {app.status === "APPLIED" && (
            <>
              <input
                type="datetime-local"
                onChange={(e) =>
                  setTestInputs({
                    ...testInputs,
                    [app.id]: e.target.value
                  })
                }
              />
              <button
                onClick={() =>
                  scheduleTest &&
                  scheduleTest(app.id, testInputs[app.id])
                }
              >
                Schedule Test
              </button>
            </>
          )}

          {app.status === "TEST_SCHEDULED" && (
            <p>
              <strong>Test Scheduled At:</strong>{" "}
              {new Date(app.testDateTime).toLocaleString()}
            </p>
          )}

          {/* AFTER TEST PASSED */}
          {app.status === "PASSED" && (
            <>
              <p><strong>Score:</strong> {app.score}</p>
              <button
                onClick={() =>
                  moveToInterview &&
                  moveToInterview(app.id)
                }
              >
                Move to Interview
              </button>
            </>
          )}

          {/* L1 INTERVIEW */}
          {app.status === "INTERVIEW" && (
            <>
              <input
                type="datetime-local"
                onChange={(e) =>
                  setInterviewInputs({
                    ...interviewInputs,
                    [app.id]: e.target.value
                  })
                }
              />
              <button
                onClick={() =>
                  scheduleInterview &&
                  scheduleInterview(
                    app.id,
                    interviewInputs[app.id]
                  )
                }
              >
                Schedule L1 Interview
              </button>
            </>
          )}

          {app.status === "INTERVIEW_SCHEDULED" && (
            <>
              <p>
                <strong>L1 Interview At:</strong>{" "}
                {new Date(app.interviewDateTime).toLocaleString()}
              </p>
              <p>
                <strong>Link:</strong>{" "}
                <a href={app.interviewLink} target="_blank">
                  {app.interviewLink}
                </a>
              </p>
            </>
          )}

          {/* L1 RESULT */}
          {app.interviewComments && (
            <p>
              <strong>L1 Comments:</strong> {app.interviewComments}
            </p>
          )}

          {app.status === "SELECTED" && (
            <>
              <p><strong>L1 Result: Selected</strong></p>

              {/* L2 SCHEDULING */}
              <h4>Schedule L2 Interview</h4>
              <input
                type="datetime-local"
                onChange={(e) =>
                  setL2Inputs({
                    ...l2Inputs,
                    [app.id]: e.target.value
                  })
                }
              />
              <button
                onClick={() =>
                  scheduleL2Interview &&
                  scheduleL2Interview(
                    app.id,
                    l2Inputs[app.id]
                  )
                }
              >
                Schedule L2
              </button>
            </>
          )}

          {app.status === "REJECTED" && (
            <p><strong>L1 Result: Rejected</strong></p>
          )}

          {app.status === "PENDING" && (
            <p><strong>L1 Result: Pending</strong></p>
          )}

          {/* L2 INTERVIEW */}
          {app.status === "L2_SCHEDULED" && (
            <>
              <p>
                <strong>L2 Interview At:</strong>{" "}
                {new Date(app.l2InterviewDateTime).toLocaleString()}
              </p>
              <p>
                <strong>Link:</strong>{" "}
                <a href={app.l2InterviewLink} target="_blank">
                  {app.l2InterviewLink}
                </a>
              </p>
            </>
          )}

          {app.status === "FAILED" && (
            <p><strong>Candidate Failed Test</strong></p>
          )}
          {app.status === "OFFER_RELEASED" && (
  <>
    <p><strong>Final Status: Offer Released</strong></p>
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

export default HrDashboard;
