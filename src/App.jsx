import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HrDashboard from "./pages/HrDashboard";
import CandidateDashboard from "./pages/CandidateDashboard";
import InterviewerDashboard from "./pages/InterviewerDashboard";
import OnlineTest from "./pages/OnlineTest";

function App() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const addJob = (job) => {
    const newJob = { ...job, id: Date.now() };
    setJobs((prev) => [...prev, newJob]);
  };

  const applyJob = (jobId, candidateData) => {
  const application = {
    id: Date.now(),
    jobId,
    status: "APPLIED",
    score: 0,
    testDateTime: null,
    interviewDateTime: null,
    interviewLink: null,
    candidate: {
      name: candidateData.name,
      college: candidateData.college,
      email: candidateData.email,
      phone: candidateData.phone,
      cgpa: candidateData.cgpa,
      dob: candidateData.dob,
      resumeFile: candidateData.resumeFile
    }
  };

  setApplications((prev) => [...prev, application]);
};


  const scheduleTest = (applicationId, dateTime) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId
          ? { ...app, status: "TEST_SCHEDULED", testDateTime: dateTime }
          : app
      )
    );
  };

  const updateResult = (applicationId, score, passed) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId
          ? { ...app, score, status: passed ? "PASSED" : "FAILED" }
          : app
      )
    );
  };

  const moveToInterview = (applicationId) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId
          ? { ...app, status: "INTERVIEW" }
          : app
      )
    );
  };

  const scheduleInterview = (applicationId, dateTime) => {
    const meetingLink =
      "https://meet.app/" + Math.floor(Math.random() * 1000000);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId
          ? {
              ...app,
              status: "INTERVIEW_SCHEDULED",
              interviewDateTime: dateTime,
              interviewLink: meetingLink
            }
          : app
      )
    );
  };
  const submitInterviewFeedback = (
  applicationId,
  comments,
  result,
  roundStatus
) => {
  setApplications((prev) =>
    prev.map((app) => {
      if (app.id !== applicationId) return app;

      // L1 FEEDBACK
      if (roundStatus === "INTERVIEW_SCHEDULED") {
        return {
          ...app,
          status: result,
          interviewComments: comments
        };
      }

      // L2 FEEDBACK
      if (roundStatus === "L2_SCHEDULED") {

        // AUTO MOVE TO OFFER
        if (result === "L2_SELECTED") {
          return {
            ...app,
            status: "OFFER_RELEASED",
            l2Comments: comments
          };
        }

        return {
          ...app,
          status: result,
          l2Comments: comments
        };
      }

      return app;
    })
  );
};

const scheduleL2Interview = (applicationId, dateTime) => {
  const link =
    "https://meet.app/l2-" + Math.floor(Math.random() * 1000000);

  setApplications((prev) =>
    prev.map((app) =>
      app.id === applicationId
        ? {
            ...app,
            status: "L2_SCHEDULED",
            l2InterviewDateTime: dateTime,
            l2InterviewLink: link
          }
        : app
    )
  );
};


  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* HR */}
        <Route
          path="/hr"
          element={
            <HrDashboard
              addJob={addJob}
              jobs={jobs}
              applications={applications}
              scheduleTest={scheduleTest}
              moveToInterview={moveToInterview}
              scheduleInterview={scheduleInterview}
              scheduleL2Interview={scheduleL2Interview}
/>

            
          
          }
        />

        {/* CANDIDATE */}
        <Route
          path="/candidate"
          element={
            <CandidateDashboard
              jobs={jobs}
              applications={applications}
              applyJob={applyJob}
            />
          }
        />

        {/* INTERVIEWER */}
        <Route
        path="/interviewer"
        element={
        <InterviewerDashboard
        applications={applications}
        submitInterviewFeedback={submitInterviewFeedback}
           />
         }
        />


        {/* ONLINE TEST */}
        <Route
          path="/test/:applicationId"
          element={<OnlineTest updateResult={updateResult} />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
