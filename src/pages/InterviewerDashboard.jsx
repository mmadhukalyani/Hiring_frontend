import { useState } from "react";

function InterviewerDashboard({
  applications = [],
  submitInterviewFeedback
}) {
  const [feedbackInputs, setFeedbackInputs] = useState({});

  const interviewApps = applications.filter(
    (app) =>
      app.status === "INTERVIEW_SCHEDULED" ||
      app.status === "L2_SCHEDULED"
  );

  const handleChange = (id, field, value) => {
    setFeedbackInputs({
      ...feedbackInputs,
      [id]: {
        ...feedbackInputs[id],
        [field]: value
      }
    });
  };

  const handleSubmit = (app) => {
    const data = feedbackInputs[app.id];

    if (!data || !data.result) {
      alert("Please select result");
      return;
    }

    submitInterviewFeedback(
      app.id,
      data.comments || "",
      data.result,
      app.status
    );
  };

  return (
    <div>
      <h2>Interviewer Dashboard</h2>

      {interviewApps.length === 0 && (
        <p>No interviews scheduled</p>
      )}

      {interviewApps.map((app) => (
        <div key={app.id}>
          <hr />
          <p><strong>Candidate:</strong> {app.candidate?.name}</p>

          {/* L1 */}
          {app.status === "INTERVIEW_SCHEDULED" && (
            <>
              <p>
                L1 Interview Time:{" "}
                {new Date(app.interviewDateTime).toLocaleString()}
              </p>

              <a href={app.interviewLink} target="_blank">
                Join L1 Interview
              </a>

              <div>
                <textarea
                  placeholder="Write L1 comments..."
                  onChange={(e) =>
                    handleChange(
                      app.id,
                      "comments",
                      e.target.value
                    )
                  }
                />

                <select
                  onChange={(e) =>
                    handleChange(
                      app.id,
                      "result",
                      e.target.value
                    )
                  }
                >
                  <option value="">Select L1 Result</option>
                  <option value="SELECTED">Selected</option>
                  <option value="REJECTED">Rejected</option>
                  <option value="PENDING">Pending</option>
                </select>

                <button onClick={() => handleSubmit(app)}>
                  Submit L1 Feedback
                </button>
              </div>
            </>
          )}

          {/* L2 */}
          {app.status === "L2_SCHEDULED" && (
            <>
              <p>
                L2 Interview Time:{" "}
                {new Date(app.l2InterviewDateTime).toLocaleString()}
              </p>

              <a href={app.l2InterviewLink} target="_blank">
                Join L2 Interview
              </a>

              <div>
                <textarea
                  placeholder="Write L2 comments..."
                  onChange={(e) =>
                    handleChange(
                      app.id,
                      "comments",
                      e.target.value
                    )
                  }
                />

                <select
                  onChange={(e) =>
                    handleChange(
                      app.id,
                      "result",
                      e.target.value
                    )
                  }
                >
                  <option value="">Select L2 Result</option>
                  <option value="L2_SELECTED">Selected</option>
                  <option value="L2_REJECTED">Rejected</option>
                  <option value="L2_PENDING">Pending</option>
                </select>

                <button onClick={() => handleSubmit(app)}>
                  Submit L2 Feedback
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default InterviewerDashboard;
