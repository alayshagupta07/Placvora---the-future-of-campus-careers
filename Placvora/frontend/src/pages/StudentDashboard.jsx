
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Search, BriefcaseBusiness, BrainCircuit,
  CalendarDays, UserRound, Bell, Settings, LogOut, Menu, X,
  ArrowUpRight, MapPin, Clock3, ChevronRight, Target, Sparkles,
  GraduationCap, CheckCircle2, RefreshCw, Video, ExternalLink
} from "lucide-react";

const API_URL = "http://localhost:5000/api/auth";
const JOBS_API_URL = "http://localhost:5000/api/jobs/active";
const APPLICATIONS_API_URL = "http://localhost:5000/api/applications";
const INTERVIEWS_API_URL = "http://localhost:5000/api/interviews";

const navItems = [
  ["Overview", LayoutDashboard],
  ["Find Jobs", Search],
  ["My Applications", BriefcaseBusiness],
  ["Skill Analysis", BrainCircuit],
  ["Interviews", CalendarDays],
  ["My Profile", UserRound],
];

export default function StudentDashboard() {
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobError, setJobError] = useState("");
  const [jobSearch, setJobSearch] = useState("");

  const [applications, setApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(true);
  const [applicationError, setApplicationError] = useState("");
  const [applyingId, setApplyingId] = useState(null);
  const [applyMessage, setApplyMessage] = useState("");

  // Interview states
  const [interviews, setInterviews] = useState([]);
  const [interviewsLoading, setInterviewsLoading] = useState(true);
  const [interviewError, setInterviewError] = useState("");

  const token = localStorage.getItem("placvoraToken");

  // Load student profile
  useEffect(() => {
    const loadProfile = async () => {
      if (!token) {
        window.location.replace("/student-auth?mode=login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          localStorage.removeItem("placvoraToken");
          localStorage.removeItem("placvoraStudent");
          window.location.replace("/student-auth?mode=login");
          return;
        }

        const profile = data.student || data;
        setStudent(profile);
        localStorage.setItem("placvoraStudent", JSON.stringify(profile));
      } catch (err) {
        setError("Unable to connect to Placvora server. Please check if backend is running.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Load active jobs
  const loadJobs = async () => {
    try {
      setJobsLoading(true);
      setJobError("");

      const response = await fetch(JOBS_API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch jobs.");
      }

      setJobs(data.jobs || []);
    } catch (err) {
      setJobError(err.message || "Unable to load jobs.");
    } finally {
      setJobsLoading(false);
    }
  };

  // Load student's applications
  const loadApplications = async () => {
    const currentToken = localStorage.getItem("placvoraToken");

    if (!currentToken) return;

    try {
      setApplicationsLoading(true);
      setApplicationError("");

      const response = await fetch(`${APPLICATIONS_API_URL}/my`, {
        headers: {
          Authorization: `Bearer ${currentToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch applications.");
      }

      setApplications(data.applications || []);
    } catch (err) {
      setApplicationError(err.message || "Unable to load applications.");
    } finally {
      setApplicationsLoading(false);
    }
  };

  // Load student's interviews
  const loadInterviews = async () => {
    const currentToken = localStorage.getItem("placvoraToken");

    if (!currentToken) {
      setInterviewsLoading(false);
      return;
    }

    try {
      setInterviewsLoading(true);
      setInterviewError("");

      const response = await fetch(`${INTERVIEWS_API_URL}/my`, {
        headers: {
          Authorization: `Bearer ${currentToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch interviews.");
      }

      setInterviews(data.interviews || []);
    } catch (err) {
      setInterviewError(err.message || "Unable to load interviews.");
    } finally {
      setInterviewsLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
    loadApplications();
    loadInterviews();
  }, []);

  // Apply for a job
  const handleApply = async (jobId) => {
    const currentToken = localStorage.getItem("placvoraToken");

    if (!currentToken) {
      window.location.replace("/student-auth?mode=login");
      return;
    }

    if (applications.some((application) => application.job?._id === jobId)) {
      setApplyMessage("You have already applied for this job.");
      return;
    }

    try {
      setApplyingId(jobId);
      setApplyMessage("");

      const response = await fetch(`${APPLICATIONS_API_URL}/${jobId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${currentToken}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to apply for this job.");
      }

      setApplyMessage("Application submitted successfully!");
      await loadApplications();
    } catch (err) {
      setApplyMessage(err.message || "Something went wrong.");
    } finally {
      setApplyingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("placvoraToken");
    localStorage.removeItem("placvoraStudent");
    window.location.replace("/");
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const studentName = student?.name || "Student";
  const firstName = studentName.split(" ")[0];

  const filteredJobs = jobs.filter((job) => {
    const company = job.recruiter?.companyName || "";
    const searchText = `${job.title} ${company} ${job.location} ${job.department} ${job.type}`.toLowerCase();

    return searchText.includes(jobSearch.toLowerCase());
  });

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatInterviewDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusColor = (status) => {
    if (status === "Shortlisted") return "#86efac";
    if (status === "Rejected") return "#fca5a5";
    return "#fcd34d";
  };

  const upcomingInterviews = interviews.filter((interview) => {
    const interviewDateTime = new Date(
      `${new Date(interview.date).toISOString().split("T")[0]}T${interview.time}`
    );

    return (
      interview.status === "Scheduled" &&
      interviewDateTime >= new Date()
    );
  });

  const sortedInterviews = [...interviews].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const nextInterview = [...upcomingInterviews].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  )[0];

  const JobCard = ({ job }) => {
    const company = job.recruiter?.companyName || "Company";
    const initial = company.charAt(0).toUpperCase();

    const alreadyApplied = applications.some(
      (application) => application.job?._id === job._id
    );

    const isApplying = applyingId === job._id;

    return (
      <div className="sd-job">
        <div style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          minWidth: 0,
        }}>
          <div style={{
            width: 44,
            height: 44,
            flexShrink: 0,
            display: "grid",
            placeItems: "center",
            borderRadius: 12,
            background: "rgba(139,92,246,.17)",
            color: "#c4b5fd",
            fontWeight: 800,
            fontSize: 17,
          }}>
            {initial}
          </div>

          <div style={{ minWidth: 0 }}>
            <b style={{ fontSize: 14 }}>{job.title}</b>

            <div style={{
              fontSize: 12,
              color: "#aaa4c3",
              marginTop: 5,
            }}>
              {company} · {job.department}
            </div>

            <div style={{
              fontSize: 11,
              color: "#928ba8",
              marginTop: 6,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}>
              <span>
                <MapPin size={11} style={{ verticalAlign: "middle" }} />
                {" "}{job.location}
              </span>

              <span>
                <BriefcaseBusiness size={11} style={{ verticalAlign: "middle" }} />
                {" "}{job.type}
              </span>
            </div>
          </div>
        </div>

        <div style={{
          textAlign: "right",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 9,
        }}>
          <span style={{
            color: "#86efac",
            background: "rgba(34,197,94,.1)",
            border: "1px solid rgba(34,197,94,.2)",
            padding: "6px 10px",
            borderRadius: 20,
            fontSize: 10,
            fontWeight: 700,
          }}>
            ACTIVE
          </span>

          <div style={{
            fontSize: 10,
            color: "#918aa8",
          }}>
            {formatDate(job.createdAt)}
          </div>

          <button
            className={`sd-apply ${alreadyApplied ? "applied" : ""}`}
            disabled={alreadyApplied || isApplying}
            onClick={() => handleApply(job._id)}
          >
            {isApplying ? (
              "Applying..."
            ) : alreadyApplied ? (
              <>
                <CheckCircle2 size={14} />
                Applied
              </>
            ) : (
              "Apply Now"
            )}
          </button>
        </div>
      </div>
    );
  };

  // Loading screen
  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#0b0915",
        color: "#c4b5fd",
        display: "grid",
        placeItems: "center",
        fontFamily: "Inter,system-ui,sans-serif",
        textAlign: "center",
      }}>
        <div>
          <GraduationCap size={42} />
          <h2>Loading your Placvora dashboard...</h2>
          <p style={{ color: "#918aa8" }}>Connecting to your student profile</p>
        </div>
      </div>
    );
  }

  // Backend connection error
  if (error) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#0b0915",
        color: "#f8f7ff",
        display: "grid",
        placeItems: "center",
        fontFamily: "Inter,system-ui,sans-serif",
        padding: 20,
        textAlign: "center",
      }}>
        <div style={{
          maxWidth: 420,
          padding: 30,
          background: "#17122b",
          border: "1px solid rgba(167,139,250,.2)",
          borderRadius: 18,
        }}>
          <h2>Connection problem</h2>
          <p style={{ color: "#aaa4c3", lineHeight: 1.7 }}>{error}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              background: "#7c3aed",
              color: "white",
              border: 0,
              borderRadius: 10,
              padding: "12px 20px",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0b0915",
      color: "#f8f7ff",
      fontFamily: "Inter,system-ui,sans-serif",
      display: "flex",
    }}>
      <style>{`
        * { box-sizing: border-box; }

        .sd-nav button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 0;
          color: #aaa4c3;
          background: transparent;
          padding: 12px 14px;
          border-radius: 11px;
          cursor: pointer;
          text-align: left;
          font-size: 14px;
        }

        .sd-nav button.active {
          color: #fff;
          background: rgba(139,92,246,.2);
          box-shadow: inset 3px 0 #a78bfa;
        }

        .sd-card {
          background: rgba(22,18,43,.88);
          border: 1px solid rgba(167,139,250,.16);
          border-radius: 18px;
          padding: 20px;
        }

        .sd-btn {
          border: 1px solid rgba(167,139,250,.25);
          background: rgba(139,92,246,.13);
          color: #ddd6fe;
          border-radius: 10px;
          padding: 10px 13px;
          cursor: pointer;
        }

        .sd-job {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 16px 0;
          border-bottom: 1px solid rgba(167,139,250,.12);
        }

        .sd-job:last-child { border: 0; }

        .sd-apply {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          background: linear-gradient(135deg,#8b5cf6,#6d28d9);
          color: white;
          border: 0;
          border-radius: 9px;
          padding: 9px 13px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
        }

        .sd-apply:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .sd-apply.applied {
          background: rgba(34,197,94,.13);
          color: #86efac;
          border: 1px solid rgba(34,197,94,.25);
        }

        .sd-search {
          width: 100%;
          background: #100d20;
          border: 1px solid rgba(167,139,250,.22);
          border-radius: 11px;
          padding: 13px 15px;
          color: #fff;
          outline: none;
          font-size: 13px;
        }

        .sd-search:focus { border-color: #a78bfa; }

        .sd-logout {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          color: #fca5a5;
          background: transparent;
          border: 0;
          cursor: pointer;
          font-size: 14px;
          text-align: left;
        }

        .sd-interview-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #c4b5fd;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          margin-top: 15px;
        }

        .sd-interview-link:hover {
          color: #fff;
        }

        @media(max-width:850px) {
          .sd-sidebar {
            position: fixed !important;
            z-index: 10;
            transform: translateX(-110%);
            transition: .2s;
          }

          .sd-sidebar.open { transform: translateX(0); }
          .sd-main { padding: 22px 16px !important; }
          .sd-grid { grid-template-columns: 1fr !important; }
          .sd-stats { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
          .sd-menu { display: inline-flex !important; }
        }

        @media(max-width:520px) {
          .sd-job {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      {/* SIDEBAR */}
      <aside className={`sd-sidebar ${sidebarOpen ? "open" : ""}`}
        style={{
          width: 250,
          flexShrink: 0,
          minHeight: "100vh",
          padding: "25px 17px",
          background: "#100d20",
          borderRight: "1px solid rgba(167,139,250,.13)",
          display: "flex",
          flexDirection: "column",
        }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 10px 35px",
          fontSize: 22,
          fontWeight: 800,
        }}>
          <span style={{
            width: 34,
            height: 34,
            display: "grid",
            placeItems: "center",
            borderRadius: 11,
            background: "linear-gradient(135deg,#8b5cf6,#5b21b6)",
          }}>
            <GraduationCap size={19} />
          </span>

          plac<span style={{ color: "#a78bfa" }}>vora</span>

          <button
            className="sd-menu"
            onClick={() => setSidebarOpen(false)}
            style={{
              display: "none",
              marginLeft: "auto",
              background: "none",
              border: 0,
              color: "#fff",
            }}
          >
            <X />
          </button>
        </div>

        <div style={{
          color: "#716b89",
          fontSize: 10,
          fontWeight: 800,
          letterSpacing: 1.6,
          padding: "0 13px 12px",
        }}>
          STUDENT WORKSPACE
        </div>

        <nav className="sd-nav" style={{ display: "grid", gap: 5 }}>
          {navItems.map(([label, Icon]) => (
            <button
              key={label}
              className={active === label ? "active" : ""}
              onClick={() => {
                setActive(label);
                setSidebarOpen(false);
                setApplyMessage("");

                if (label === "Interviews") {
                  loadInterviews();
                }
              }}
            >
              <Icon size={18} />
              {label}

              {label === "Interviews" && interviews.length > 0 && (
                <span style={{
                  marginLeft: "auto",
                  background: "rgba(139,92,246,.2)",
                  color: "#c4b5fd",
                  padding: "3px 8px",
                  borderRadius: 20,
                  fontSize: 10,
                }}>
                  {interviews.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div style={{
          marginTop: "auto",
          borderTop: "1px solid rgba(167,139,250,.13)",
          paddingTop: 18,
        }}>
          <button
            onClick={() => setActive("Settings")}
            style={{
              width: "100%",
              display: "flex",
              gap: 12,
              padding: 12,
              color: "#aaa4c3",
              background: "none",
              border: 0,
              cursor: "pointer",
            }}
          >
            <Settings size={18} />
            Settings
          </button>

          <button className="sd-logout" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>

          <a href="/" style={{
            display: "flex",
            gap: 10,
            padding: 12,
            color: "#aaa4c3",
            textDecoration: "none",
            fontSize: 14,
          }}>
            <ArrowUpRight size={18} />
            Back to Placvora
          </a>
        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <main className="sd-main" style={{
        flex: 1,
        minWidth: 0,
        padding: "32px clamp(20px,4vw,56px)",
        maxWidth: 1600,
        margin: "0 auto",
      }}>

        {/* HEADER */}
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          marginBottom: 30,
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            <button
              className="sd-menu"
              onClick={() => setSidebarOpen(true)}
              style={{
                display: "none",
                background: "#211936",
                border: "1px solid #40315f",
                color: "#fff",
                padding: 9,
                borderRadius: 9,
              }}
            >
              <Menu size={19} />
            </button>

            <div>
              <div style={{
                color: "#8f88a8",
                fontSize: 12,
                marginBottom: 5,
              }}>
                {today}
              </div>

              <h1 style={{
                fontSize: "clamp(23px,3vw,30px)",
                margin: 0,
              }}>
                Welcome, {firstName}
                <span style={{ color: "#a78bfa" }}> ✦</span>
              </h1>

              <p style={{
                color: "#a6a0bb",
                margin: "7px 0 0",
                fontSize: 14,
              }}>
                Here's what's happening with your placement journey.
              </p>
            </div>
          </div>

          <button style={{
            position: "relative",
            background: "#1b1630",
            border: "1px solid #33264f",
            color: "#ddd6fe",
            borderRadius: 12,
            padding: 12,
          }}>
            <Bell size={19} />
          </button>
        </header>

        {/* STUDENT PROFILE SUMMARY */}
        <section className="sd-card" style={{
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 14,
          flexWrap: "wrap",
        }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 15,
            background: "linear-gradient(135deg,#8b5cf6,#5b21b6)",
            display: "grid",
            placeItems: "center",
            fontSize: 20,
            fontWeight: 800,
          }}>
            {studentName.charAt(0).toUpperCase()}
          </div>

          <div style={{ flex: 1, minWidth: 180 }}>
            <b style={{ fontSize: 16 }}>{studentName}</b>
            <div style={{
              color: "#aaa4c3",
              fontSize: 12,
              marginTop: 5,
            }}>
              {student?.email || ""}
              {student?.course ? ` · ${student.course}` : ""}
            </div>
          </div>

          <span style={{
            color: "#86efac",
            background: "rgba(34,197,94,.1)",
            border: "1px solid rgba(34,197,94,.2)",
            padding: "7px 11px",
            borderRadius: 20,
            fontSize: 11,
          }}>
            ● Logged in
          </span>
        </section>

        {/* FIND JOBS */}
        {active === "Find Jobs" && (
          <section className="sd-card" style={{ marginBottom: 20 }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 20,
            }}>
              <div>
                <h2 style={{ margin: 0 }}>Explore Opportunities</h2>
                <p style={{
                  color: "#aaa4c3",
                  fontSize: 13,
                  margin: "7px 0 0",
                }}>
                  Discover jobs posted by Placvora recruiters.
                </p>
              </div>

              <button className="sd-btn" onClick={loadJobs}>
                <RefreshCw size={13} /> Refresh jobs
              </button>
            </div>

            {applyMessage && (
              <div style={{
                padding: 12,
                marginBottom: 15,
                borderRadius: 10,
                color: applyMessage.includes("successfully") ? "#86efac" : "#fca5a5",
                background: applyMessage.includes("successfully")
                  ? "rgba(34,197,94,.1)"
                  : "rgba(239,68,68,.1)",
                fontSize: 13,
              }}>
                {applyMessage}
              </div>
            )}

            <div style={{ position: "relative", marginBottom: 18 }}>
              <Search
                size={18}
                color="#928ba8"
                style={{
                  position: "absolute",
                  left: 14,
                  top: 13,
                }}
              />
              <input
                className="sd-search"
                style={{ paddingLeft: 42 }}
                placeholder="Search by job title, company, department or location..."
                value={jobSearch}
                onChange={(e) => setJobSearch(e.target.value)}
              />
            </div>

            <div style={{
              color: "#928ba8",
              fontSize: 12,
              marginBottom: 8,
            }}>
              {jobs.length} active {jobs.length === 1 ? "opportunity" : "opportunities"} available
            </div>

            {jobsLoading ? (
              <p style={{ color: "#c4b5fd", padding: 20, textAlign: "center" }}>
                Loading available jobs...
              </p>
            ) : jobError ? (
              <div style={{ textAlign: "center", padding: 20 }}>
                <p style={{ color: "#fca5a5" }}>{jobError}</p>
                <button className="sd-btn" onClick={loadJobs}>Try again</button>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "35px 15px",
                color: "#aaa4c3",
              }}>
                <BriefcaseBusiness size={32} color="#a78bfa" />
                <h3 style={{ color: "#fff" }}>
                  {jobs.length === 0 ? "No jobs posted yet" : "No matching jobs found"}
                </h3>
                <p style={{ fontSize: 13 }}>
                  {jobs.length === 0
                    ? "Recruiter-posted opportunities will appear here."
                    : "Try searching with another keyword."}
                </p>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))
            )}
          </section>
        )}

        {/* MY APPLICATIONS */}
        {active === "My Applications" && (
          <section className="sd-card" style={{ marginBottom: 20 }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 20,
            }}>
              <div>
                <h2 style={{ margin: 0 }}>My Applications</h2>
                <p style={{
                  color: "#aaa4c3",
                  fontSize: 13,
                  margin: "7px 0 0",
                }}>
                  Track the status of jobs you've applied for.
                </p>
              </div>

              <button className="sd-btn" onClick={loadApplications}>
                <RefreshCw size={13} /> Refresh
              </button>
            </div>

            {applicationsLoading ? (
              <p style={{ color: "#c4b5fd", textAlign: "center", padding: 25 }}>
                Loading your applications...
              </p>
            ) : applicationError ? (
              <div style={{ textAlign: "center", padding: 25 }}>
                <p style={{ color: "#fca5a5" }}>{applicationError}</p>
                <button className="sd-btn" onClick={loadApplications}>
                  Try again
                </button>
              </div>
            ) : applications.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "40px 15px",
                color: "#aaa4c3",
              }}>
                <BriefcaseBusiness size={36} color="#a78bfa" />
                <h3 style={{ color: "#fff" }}>No applications yet</h3>
                <p style={{ fontSize: 13 }}>
                  Explore available jobs and submit your first application.
                </p>
                <button
                  className="sd-btn"
                  onClick={() => setActive("Find Jobs")}
                  style={{ marginTop: 10 }}
                >
                  Explore Jobs <ArrowUpRight size={14} />
                </button>
              </div>
            ) : (
              <>
                <div style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  marginBottom: 18,
                }}>
                  {[
                    ["Total", applications.length, "#c4b5fd"],
                    ["Pending", applications.filter((a) => a.status === "Pending").length, "#fcd34d"],
                    ["Shortlisted", applications.filter((a) => a.status === "Shortlisted").length, "#86efac"],
                    ["Rejected", applications.filter((a) => a.status === "Rejected").length, "#fca5a5"],
                  ].map(([label, count, color]) => (
                    <div key={label} style={{
                      flex: "1 1 100px",
                      background: "#100d20",
                      border: "1px solid rgba(167,139,250,.15)",
                      borderRadius: 12,
                      padding: 13,
                    }}>
                      <div style={{ color: "#aaa4c3", fontSize: 11 }}>{label}</div>
                      <b style={{ display: "block", color, fontSize: 22, marginTop: 5 }}>
                        {count}
                      </b>
                    </div>
                  ))}
                </div>

                {applications.map((application) => {
                  const job = application.job || {};

                  return (
                    <div key={application._id} className="sd-job">
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        minWidth: 0,
                      }}>
                        <div style={{
                          width: 43,
                          height: 43,
                          flexShrink: 0,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: 12,
                          background: "rgba(139,92,246,.17)",
                          color: "#c4b5fd",
                        }}>
                          <BriefcaseBusiness size={20} />
                        </div>

                        <div style={{ minWidth: 0 }}>
                          <b style={{ fontSize: 14 }}>
                            {job.title || "Job"}
                          </b>
                          <div style={{
                            fontSize: 12,
                            color: "#aaa4c3",
                            marginTop: 5,
                          }}>
                            {job.department || "Department not specified"}
                            {job.location ? ` · ${job.location}` : ""}
                          </div>
                          <div style={{
                            fontSize: 11,
                            color: "#928ba8",
                            marginTop: 5,
                          }}>
                            Applied on {formatDate(application.createdAt)}
                          </div>
                        </div>
                      </div>

                      <div style={{
                        textAlign: "right",
                        flexShrink: 0,
                      }}>
                        <span style={{
                          color: getStatusColor(application.status),
                          background: `${getStatusColor(application.status)}18`,
                          border: `1px solid ${getStatusColor(application.status)}40`,
                          padding: "7px 11px",
                          borderRadius: 20,
                          fontSize: 11,
                          fontWeight: 700,
                        }}>
                          {application.status || "Pending"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </section>
        )}

        {/* INTERVIEWS */}
        {active === "Interviews" && (
          <section className="sd-card" style={{ marginBottom: 20 }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 22,
            }}>
              <div>
                <h2 style={{ margin: 0 }}>My Interviews</h2>
                <p style={{
                  color: "#aaa4c3",
                  fontSize: 13,
                  margin: "7px 0 0",
                }}>
                  View your scheduled placement interviews and meeting details.
                </p>
              </div>

              <button className="sd-btn" onClick={loadInterviews}>
                <RefreshCw size={13} /> Refresh
              </button>
            </div>

            {interviewsLoading ? (
              <div style={{
                textAlign: "center",
                padding: 35,
                color: "#c4b5fd",
              }}>
                <RefreshCw size={28} className="animate-spin" />
                <p>Loading your interviews...</p>
              </div>
            ) : interviewError ? (
              <div style={{
                textAlign: "center",
                padding: 30,
              }}>
                <p style={{ color: "#fca5a5" }}>{interviewError}</p>
                <button className="sd-btn" onClick={loadInterviews}>
                  Try again
                </button>
              </div>
            ) : interviews.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "50px 15px",
                color: "#aaa4c3",
              }}>
                <CalendarDays size={42} color="#a78bfa" />
                <h3 style={{ color: "#fff", marginTop: 14 }}>
                  No interviews scheduled yet
                </h3>
                <p style={{ fontSize: 13, lineHeight: 1.7 }}>
                  Once a recruiter schedules an interview for your application,
                  the details will appear here.
                </p>
                <button
                  className="sd-btn"
                  onClick={() => setActive("My Applications")}
                  style={{ marginTop: 12 }}
                >
                  View My Applications <ArrowUpRight size={14} />
                </button>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 15 }}>
                {sortedInterviews.map((interview) => (
                  <div
                    key={interview._id}
                    style={{
                      padding: 20,
                      borderRadius: 15,
                      background: "linear-gradient(135deg,rgba(139,92,246,.12),rgba(22,18,43,.7))",
                      border: "1px solid rgba(167,139,250,.2)",
                    }}
                  >
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 12,
                      flexWrap: "wrap",
                    }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}>
                        <div style={{
                          width: 45,
                          height: 45,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: 13,
                          background: "rgba(139,92,246,.2)",
                          color: "#c4b5fd",
                        }}>
                          <CalendarDays size={21} />
                        </div>

                        <div>
                          <h3 style={{ margin: 0, fontSize: 16 }}>
                            {interview.application?.job?.title ||
                              interview.application?.title ||
                              "Placement Interview"}
                          </h3>
                          <p style={{
                            color: "#aaa4c3",
                            fontSize: 12,
                            margin: "5px 0 0",
                          }}>
                            {interview.recruiter?.companyName || "Recruiter"}
                          </p>
                        </div>
                      </div>

                      <span style={{
                        color: interview.status === "Scheduled"
                          ? "#86efac"
                          : interview.status === "Cancelled"
                            ? "#fca5a5"
                            : "#c4b5fd",
                        background: interview.status === "Scheduled"
                          ? "rgba(34,197,94,.1)"
                          : interview.status === "Cancelled"
                            ? "rgba(239,68,68,.1)"
                            : "rgba(139,92,246,.15)",
                        border: "1px solid rgba(167,139,250,.2)",
                        borderRadius: 20,
                        padding: "6px 11px",
                        fontSize: 11,
                        fontWeight: 700,
                      }}>
                        {interview.status || "Scheduled"}
                      </span>
                    </div>

                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                      gap: 12,
                      marginTop: 20,
                    }}>
                      <div style={{
                        padding: 13,
                        background: "rgba(12,9,24,.55)",
                        borderRadius: 11,
                      }}>
                        <div style={{
                          color: "#928ba8",
                          fontSize: 11,
                          marginBottom: 7,
                        }}>
                          DATE
                        </div>
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          fontSize: 12,
                          fontWeight: 600,
                        }}>
                          <CalendarDays size={15} color="#c4b5fd" />
                          {formatInterviewDate(interview.date)}
                        </div>
                      </div>

                      <div style={{
                        padding: 13,
                        background: "rgba(12,9,24,.55)",
                        borderRadius: 11,
                      }}>
                        <div style={{
                          color: "#928ba8",
                          fontSize: 11,
                          marginBottom: 7,
                        }}>
                          TIME
                        </div>
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          fontSize: 12,
                          fontWeight: 600,
                        }}>
                          <Clock3 size={15} color="#c4b5fd" />
                          {interview.time || "Not specified"}
                        </div>
                      </div>

                      <div style={{
                        padding: 13,
                        background: "rgba(12,9,24,.55)",
                        borderRadius: 11,
                      }}>
                        <div style={{
                          color: "#928ba8",
                          fontSize: 11,
                          marginBottom: 7,
                        }}>
                          MODE
                        </div>
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          fontSize: 12,
                          fontWeight: 600,
                        }}>
                          {interview.mode === "Online" ? (
                            <Video size={15} color="#c4b5fd" />
                          ) : (
                            <MapPin size={15} color="#c4b5fd" />
                          )}
                          {interview.mode || "Online"}
                        </div>
                      </div>
                    </div>

                    {interview.mode === "Online" && interview.meetingLink && (
                      <a
                        href={interview.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="sd-interview-link"
                      >
                        <Video size={15} />
                        Join Interview
                        <ExternalLink size={13} />
                      </a>
                    )}

                    {interview.mode === "Offline" && (
                      <div style={{
                        marginTop: 15,
                        padding: 13,
                        borderRadius: 11,
                        background: "rgba(12,9,24,.55)",
                        color: "#c4b5fd",
                        fontSize: 12,
                      }}>
                        <MapPin size={15} style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginRight: 6,
                        }} />
                        Interview Location: {interview.location || "Location not provided"}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* OTHER SECTIONS */}
        {active !== "Overview" &&
          active !== "Find Jobs" &&
          active !== "My Applications" &&
          active !== "Interviews" && (
          <div className="sd-card" style={{ marginBottom: 20 }}>
            <h2 style={{ margin: "0 0 8px" }}>{active}</h2>

            <p style={{ color: "#aaa4c3", margin: 0 }}>
              This section will be developed next.
              Your dashboard overview is ready.
            </p>

            <button
              className="sd-btn"
              onClick={() => setActive("Overview")}
              style={{ marginTop: 15 }}
            >
              Back to Overview
            </button>
          </div>
        )}

        {/* OVERVIEW */}
        {active === "Overview" && (
          <>
            <section className="sd-card" style={{
              padding: "22px 24px",
              marginBottom: 20,
              background: "radial-gradient(ellipse at 85% 10%,rgba(124,58,237,.25),transparent 45%),#17122b",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 18,
              flexWrap: "wrap",
            }}>
              <div>
                <div style={{
                  color: "#c4b5fd",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}>
                  YOUR PLACEMENT JOURNEY
                </div>

                <h2 style={{ fontSize: 21, margin: "9px 0 6px" }}>
                  You're making great progress.
                </h2>

                <p style={{
                  color: "#aaa4c3",
                  fontSize: 13,
                  margin: 0,
                }}>
                  Complete your profile and explore roles matched to your skills.
                </p>
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#c4b5fd",
                }}>
                  87%
                </div>

                <div style={{ fontSize: 11, color: "#aaa4c3" }}>
                  Placement match score
                </div>
              </div>
            </section>

            {/* STATS */}
            <section className="sd-stats" style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,minmax(0,1fr))",
              gap: 14,
              marginBottom: 20,
            }}>
              {[
                ["Profile strength", "86%", "↑ 12% this month", UserRound],
                ["Active jobs", jobs.length, "Recruiter opportunities", Target],
                ["Applications", applications.length, "Your submitted applications", BriefcaseBusiness],
                ["Upcoming interviews", upcomingInterviews.length, "Scheduled interviews", CalendarDays],
              ].map(([label, value, note, Icon]) => (
                <div className="sd-card" key={label} style={{ padding: 18 }}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "#aaa4c3",
                    fontSize: 12,
                  }}>
                    {label}
                    <Icon size={17} color="#a78bfa" />
                  </div>

                  <div style={{
                    fontSize: 29,
                    fontWeight: 800,
                    margin: "13px 0 5px",
                  }}>
                    {value}
                  </div>

                  <div style={{ fontSize: 11, color: "#86efac" }}>
                    {note}
                  </div>
                </div>
              ))}
            </section>

            {/* JOBS AND SKILLS */}
            <section className="sd-grid" style={{
              display: "grid",
              gridTemplateColumns: "minmax(0,1.5fr) minmax(270px,.85fr)",
              gap: 18,
            }}>
              <div className="sd-card">
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}>
                  <div>
                    <h3 style={{ margin: 0 }}>Latest Opportunities</h3>
                    <p style={{
                      color: "#918aa8",
                      fontSize: 12,
                      margin: "6px 0",
                    }}>
                      Recently posted by recruiters
                    </p>
                  </div>

                  <button className="sd-btn" onClick={() => setActive("Find Jobs")}>
                    Find jobs <ArrowUpRight size={14} />
                  </button>
                </div>

                {jobsLoading ? (
                  <p style={{ color: "#c4b5fd", padding: 15 }}>
                    Loading jobs...
                  </p>
                ) : jobError ? (
                  <p style={{ color: "#fca5a5", fontSize: 13 }}>{jobError}</p>
                ) : jobs.length === 0 ? (
                  <div style={{
                    textAlign: "center",
                    padding: 25,
                    color: "#aaa4c3",
                  }}>
                    <BriefcaseBusiness size={28} color="#a78bfa" />
                    <p>No active jobs available right now.</p>
                  </div>
                ) : (
                  jobs.slice(0, 3).map((job) => (
                    <JobCard key={job._id} job={job} />
                  ))
                )}
              </div>

              {/* RIGHT SIDE */}
              <div style={{
                display: "grid",
                gap: 18,
                alignContent: "start",
              }}>
                <div className="sd-card">
                  <div style={{
                    display: "flex",
                    gap: 9,
                    alignItems: "center",
                  }}>
                    <BrainCircuit color="#c4b5fd" />
                    <h3 style={{ margin: 0, fontSize: 16 }}>
                      Skill gap analysis
                    </h3>
                  </div>

                  <p style={{ color: "#928ba8", fontSize: 12 }}>
                    Skills to strengthen for your target roles
                  </p>

                  {[
                    ["Data Structures", 72],
                    ["SQL", 58],
                    ["Communication", 84],
                  ].map(([skill, pct]) => (
                    <div key={skill} style={{ marginTop: 15 }}>
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        marginBottom: 7,
                      }}>
                        <span>{skill}</span>
                        <span style={{ color: "#c4b5fd" }}>{pct}%</span>
                      </div>

                      <div style={{
                        height: 6,
                        borderRadius: 8,
                        background: "#302746",
                      }}>
                        <div style={{
                          width: pct + "%",
                          height: "100%",
                          borderRadius: 8,
                          background: "linear-gradient(90deg,#7c3aed,#c4b5fd)",
                        }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="sd-card" style={{
                  background: "linear-gradient(145deg,rgba(91,33,182,.25),rgba(22,18,43,.9))",
                }}>
                  <div style={{
                    display: "flex",
                    gap: 9,
                    alignItems: "center",
                    color: "#c4b5fd",
                  }}>
                    <Sparkles size={18} />
                    <b>Placvora AI insight</b>
                  </div>

                  <p style={{
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: "#c5bfd6",
                  }}>
                    Your SQL score is a growth opportunity.
                    A focused practice plan could improve your match
                    for analyst roles.
                  </p>

                  <button
                    className="sd-btn"
                    onClick={() => setActive("Skill Analysis")}
                  >
                    View skill plan <ChevronRight size={14} />
                  </button>
                </div>

                {/* NEXT INTERVIEW */}
                <div className="sd-card">
                  <div style={{
                    display: "flex",
                    gap: 9,
                    alignItems: "center",
                  }}>
                    <Clock3 color="#c4b5fd" />
                    <h3 style={{ margin: 0, fontSize: 16 }}>
                      Next interview
                    </h3>
                  </div>

                  {interviewsLoading ? (
                    <p style={{
                      color: "#928ba8",
                      fontSize: 12,
                      marginTop: 15,
                    }}>
                      Loading interview details...
                    </p>
                  ) : nextInterview ? (
                    <>
                      <b style={{ display: "block", marginTop: 15 }}>
                        {nextInterview.application?.job?.title ||
                          nextInterview.application?.title ||
                          "Placement Interview"}
                      </b>

                      <div style={{
                        fontSize: 12,
                        color: "#928ba8",
                        marginTop: 7,
                      }}>
                        {formatInterviewDate(nextInterview.date)}
                      </div>

                      <div style={{
                        fontSize: 12,
                        color: "#c4b5fd",
                        marginTop: 5,
                      }}>
                        {nextInterview.time} · {nextInterview.mode}
                      </div>

                      <button
                        className="sd-btn"
                        onClick={() => setActive("Interviews")}
                        style={{ marginTop: 15 }}
                      >
                        View interview <ChevronRight size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      <p style={{
                        color: "#928ba8",
                        fontSize: 12,
                        marginTop: 15,
                        lineHeight: 1.6,
                      }}>
                        No upcoming interviews. Your scheduled interviews will appear here.
                      </p>

                      <button
                        className="sd-btn"
                        onClick={() => setActive("Interviews")}
                        style={{ marginTop: 8 }}
                      >
                        View interviews <ChevronRight size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        <footer style={{
          textAlign: "center",
          fontSize: 11,
          color: "#625b77",
          padding: "28px 0 8px",
        }}>
          PLACVORA · YOUR CAREER, IN FOCUS
        </footer>
      </main>
    </div>
  );
}
