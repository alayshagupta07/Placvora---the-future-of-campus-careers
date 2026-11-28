
import { useEffect, useState } from "react";
import {
  LayoutDashboard, BriefcaseBusiness, Users, UserCheck,
  CalendarDays, Plus, Search, Bell, Settings, LogOut,
  Menu, X, TrendingUp, Clock3, CheckCircle2, MapPin,
  Eye, Filter, ArrowUpRight, Sparkles,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/jobs";
const APPLICATIONS_API = "http://localhost:5000/api/applications";
const INTERVIEWS_API = "http://localhost:5000/api/interviews";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Post a Job", icon: Plus },
  { label: "Manage Jobs", icon: BriefcaseBusiness },
  { label: "Applicants", icon: Users },
  { label: "Shortlisted", icon: UserCheck },
  { label: "Interviews", icon: CalendarDays },
];

export default function RecruiterDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [applicantSearch, setApplicantSearch] = useState("");

  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("Full Time");
  const [description, setDescription] = useState("");

  const [postedJobs, setPostedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);

  const [notice, setNotice] = useState("");
  const [recruiter, setRecruiter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [scheduling, setScheduling] = useState(false);

  // Interview form states
  const [selectedApplication, setSelectedApplication] = useState("");
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewMode, setInterviewMode] = useState("Online");
  const [meetingLink, setMeetingLink] = useState("");
  const [interviewLocation, setInterviewLocation] = useState("");

  const token = () => localStorage.getItem("placvoraRecruiterToken");

  const showNotice = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 3500);
  };

  const formatDate = (date) => {
    if (!date) return "Recently posted";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Load recruiter jobs
  const loadJobs = async (authToken) => {
    const response = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load jobs.");
    }

    setPostedJobs(
      (data.jobs || []).map((job) => ({
        ...job,
        date: formatDate(job.createdAt),
      }))
    );
  };

  // Load applications
  const loadApplications = async (authToken) => {
    const response = await fetch(`${APPLICATIONS_API}/recruiter`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load applicants.");
    }

    setApplications(data.applications || []);
  };

  // Load interviews
  const loadInterviews = async (authToken) => {
    const response = await fetch(`${INTERVIEWS_API}/recruiter`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load interviews.");
    }

    setInterviews(data.interviews || []);
  };

  // Initial loading
  useEffect(() => {
    const authToken = token();
    const savedRecruiter = localStorage.getItem("placvoraRecruiter");

    if (!authToken || !savedRecruiter) {
      window.location.replace("/recruiter-auth?mode=login");
      return;
    }

    try {
      const recruiterData = JSON.parse(savedRecruiter);

      if (!recruiterData) {
        throw new Error("Recruiter details not found.");
      }

      setRecruiter(recruiterData);

      Promise.all([
        loadJobs(authToken),
        loadApplications(authToken),
        loadInterviews(authToken),
      ])
        .catch((error) => showNotice(error.message))
        .finally(() => setLoading(false));
    } catch (error) {
      localStorage.removeItem("placvoraRecruiterToken");
      localStorage.removeItem("placvoraRecruiter");
      window.location.replace("/recruiter-auth?mode=login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("placvoraRecruiterToken");
    localStorage.removeItem("placvoraRecruiter");
    window.location.replace("/");
  };

  // Update application status
  const updateStatus = async (applicationId, status) => {
    const authToken = token();

    if (!authToken) {
      window.location.replace("/recruiter-auth?mode=login");
      return;
    }

    setUpdatingId(applicationId);

    try {
      const response = await fetch(
        `${APPLICATIONS_API}/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application
        )
      );

      showNotice(`Application ${status.toLowerCase()} successfully!`);
    } catch (error) {
      showNotice(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Post a job
  const handlePostJob = async (e) => {
    e.preventDefault();

    if (
      !jobTitle.trim() ||
      !department.trim() ||
      !location.trim() ||
      !description.trim()
    ) {
      showNotice("Please fill in all job details.");
      return;
    }

    const authToken = token();

    if (!authToken) {
      window.location.replace("/recruiter-auth?mode=login");
      return;
    }

    setPosting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          title: jobTitle.trim(),
          department: department.trim(),
          type: jobType,
          location: location.trim(),
          description: description.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to post job.");
      }

      setPostedJobs((previous) => [
        { ...data.job, date: formatDate(data.job.createdAt) },
        ...previous,
      ]);

      setJobTitle("");
      setDepartment("");
      setLocation("");
      setDescription("");
      setJobType("Full Time");

      setActiveTab("Manage Jobs");
      showNotice("Job posted successfully!");
    } catch (error) {
      showNotice(error.message);
    } finally {
      setPosting(false);
    }
  };

  // Schedule interview
  const handleScheduleInterview = async (e) => {
    e.preventDefault();

    if (!selectedApplication || !interviewDate || !interviewTime) {
      showNotice("Please select a candidate, date and time.");
      return;
    }

    if (new Date(`${interviewDate}T${interviewTime}`) <= new Date()) {
      showNotice("Please select a future interview date and time.");
      return;
    }

    if (interviewMode === "Online" && !meetingLink.trim()) {
      showNotice("Please enter the meeting link.");
      return;
    }

    if (interviewMode === "Offline" && !interviewLocation.trim()) {
      showNotice("Please enter the interview location.");
      return;
    }

    const authToken = token();

    if (!authToken) {
      window.location.replace("/recruiter-auth?mode=login");
      return;
    }

    setScheduling(true);

    try {
      const response = await fetch(
        `${INTERVIEWS_API}/${selectedApplication}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            date: interviewDate,
            time: interviewTime,
            mode: interviewMode,
            meetingLink: interviewMode === "Online" ? meetingLink.trim() : "",
            location: interviewMode === "Offline" ? interviewLocation.trim() : "",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to schedule interview.");
      }

      await loadInterviews(authToken);

      setSelectedApplication("");
      setInterviewDate("");
      setInterviewTime("");
      setInterviewMode("Online");
      setMeetingLink("");
      setInterviewLocation("");

      showNotice("Interview scheduled successfully!");
    } catch (error) {
      showNotice(error.message);
    } finally {
      setScheduling(false);
    }
  };

  const recruiterName = recruiter?.recruiterName || "Recruiter";
  const companyName = recruiter?.companyName || "Your Company";
  const initials = recruiterName.charAt(0).toUpperCase();

  const totalApplicants = applications.length;

  const shortlistedCount = applications.filter(
    (application) => application.status === "Shortlisted"
  ).length;

  const pendingCount = applications.filter(
    (application) => application.status === "Pending"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  const activeJobs = postedJobs.filter(
    (job) => job.status === "Active"
  ).length;

  const filteredJobs = postedJobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredApplicants = applications.filter((application) => {
    const student = application.student || {};
    const job = application.job || {};

    const searchText = [
      student.name,
      student.email,
      student.course,
      job.title,
    ].join(" ").toLowerCase();

    return searchText.includes(applicantSearch.toLowerCase());
  });

  const shortlistedApplicants = filteredApplicants.filter(
    (application) => application.status === "Shortlisted"
  );

  const eligibleCandidates = applications.filter(
  (application) => application.status === "Shortlisted"
);

  const statCards = [
    {
      title: "Active Jobs",
      value: activeJobs,
      change: "Currently accepting applications",
      icon: BriefcaseBusiness,
    },
    {
      title: "Total Applicants",
      value: totalApplicants,
      change: "Actual submitted applications",
      icon: Users,
    },
    {
      title: "Shortlisted",
      value: shortlistedCount,
      change: "Candidates selected",
      icon: UserCheck,
    },
    {
      title: "Pending Review",
      value: pendingCount,
      change: "Applications awaiting review",
      icon: Clock3,
    },
  ];

  const pageTitle =
    activeTab === "Overview" ? "Recruiter Overview" : activeTab;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090714] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">
            Loading your recruiter workspace...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090714] text-white flex font-sans">

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[260px] bg-[#100d20] border-r border-white/[0.07] flex flex-col transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-[82px] px-7 flex items-center justify-between border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center font-bold text-lg">
              P
            </div>
            <span className="text-xl font-bold tracking-tight">
              placvora<span className="text-violet-400">.</span>
            </span>
          </div>

          <button
            className="lg:hidden text-gray-400"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-7 pb-3">
          <p className="text-[10px] uppercase tracking-[2px] text-gray-500 font-semibold">
            Workspace
          </p>
        </div>

        <nav className="px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.label;

            return (
              <button
                key={item.label}
                onClick={() => {
                  setActiveTab(item.label);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  active
                    ? "bg-violet-600/15 text-violet-300 border border-violet-500/20"
                    : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.label}</span>

                {item.label === "Applicants" && (
                  <span className="ml-auto text-[10px] bg-violet-500/20 text-violet-300 px-2 py-1 rounded-full">
                    {totalApplicants}
                  </span>
                )}

                {item.label === "Interviews" && interviews.length > 0 && (
                  <span className="ml-auto text-[10px] bg-violet-500/20 text-violet-300 px-2 py-1 rounded-full">
                    {interviews.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-gradient-to-br from-violet-600/20 to-purple-900/10 border border-violet-500/20 p-4 mb-5">
            <div className="flex items-center gap-2 text-violet-300 mb-2">
              <Sparkles size={16} />
              <span className="text-xs font-semibold">Placvora AI</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Find the right candidates faster with AI-powered insights.
            </p>
            <button
              onClick={() => showNotice("AI insights coming soon!")}
              className="text-xs text-violet-300 mt-3 font-semibold hover:text-white"
            >
              Explore AI <ArrowUpRight size={13} className="inline" />
            </button>
          </div>

          <button
            onClick={() => showNotice("Settings coming soon!")}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white text-sm"
          >
            <Settings size={18} /> Settings
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 text-sm"
          >
            <LogOut size={18} /> Logout
          </button>

          <button
            onClick={() => (window.location.href = "/")}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white text-sm"
          >
            <LayoutDashboard size={18} /> Back to Home
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 min-w-0">
        <header className="min-h-[82px] border-b border-white/[0.07] flex items-center justify-between px-5 md:px-8 lg:px-10 bg-[#0c0918]/80">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-gray-300"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div>
              <p className="text-xs text-gray-500">
                Workspace / Recruiter
              </p>
              <h1 className="text-lg font-semibold">{pageTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => showNotice("You're all caught up!")}
              className="relative w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-gray-400 hover:text-white"
            >
              <Bell size={18} />
              {pendingCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-violet-500 rounded-full" />
              )}
            </button>

            <div className="flex items-center gap-3 border-l border-white/10 pl-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center text-sm font-bold">
                {initials}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">{recruiterName}</p>
                <p className="text-[11px] text-gray-500">{companyName}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 lg:p-10 max-w-[1500px] mx-auto">

          {notice && (
            <div className="mb-5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
              {notice}
            </div>
          )}

          {/* OVERVIEW */}
          {activeTab === "Overview" && (
            <div className="space-y-8">

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-2">
                    Welcome back, {recruiterName} 👋
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Your hiring at a glance
                  </h2>
                  <p className="text-gray-500 text-sm mt-2">
                    {companyName} · Track jobs, applicants and recruitment progress.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("Post a Job")}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold"
                >
                  <Plus size={17} /> Post New Job
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {statCards.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 hover:border-violet-500/30 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-300 flex items-center justify-center">
                          <Icon size={19} />
                        </div>
                        <TrendingUp size={16} className="text-emerald-400" />
                      </div>
                      <p className="text-gray-400 text-sm mt-5">{stat.title}</p>
                      <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
                      <p className="text-xs text-gray-400 mt-2">{stat.change}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                <div className="xl:col-span-2 rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-lg">Recent Job Postings</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Your latest opportunities
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("Manage Jobs")}
                      className="text-xs text-violet-300 hover:text-white"
                    >
                      View all <ArrowUpRight size={13} className="inline" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {postedJobs.slice(0, 4).map((job) => (
                      <div
                        key={job._id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.025] border border-white/[0.05]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-300">
                            <BriefcaseBusiness size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{job.title}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {job.department} · {job.location}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-5 text-xs">
                          <span className="text-gray-400">
                            {applications.filter(
                              (application) =>
                                String(application.job?._id) === String(job._id)
                            ).length} applicants
                          </span>
                          <span className={`px-2.5 py-1 rounded-full ${
                            job.status === "Active"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-gray-500/10 text-gray-400"
                          }`}>
                            {job.status}
                          </span>
                        </div>
                      </div>
                    ))}

                    {postedJobs.length === 0 && (
                      <div className="text-center py-10">
                        <BriefcaseBusiness size={32} className="mx-auto text-gray-600 mb-3" />
                        <p className="text-sm text-gray-400">No jobs posted yet.</p>
                        <button
                          onClick={() => setActiveTab("Post a Job")}
                          className="text-sm text-violet-300 mt-3"
                        >
                          Post your first job →
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                  <h3 className="font-semibold text-lg">Hiring Overview</h3>
                  <p className="text-xs text-gray-500 mt-1 mb-7">
                    Actual candidate pipeline
                  </p>

                  {[
                    { label: "Applied", count: totalApplicants, color: "bg-violet-500" },
                    { label: "Pending Review", count: pendingCount, color: "bg-indigo-400" },
                    { label: "Shortlisted", count: shortlistedCount, color: "bg-purple-400" },
                    { label: "Rejected", count: rejectedCount, color: "bg-red-400" },
                  ].map((item) => (
                    <div key={item.label} className="mb-6">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-gray-400">{item.label}</span>
                        <span className="font-semibold">{item.count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{
                            width: `${totalApplicants ? (item.count / totalApplicants) * 100 : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}

                  <div className="mt-8 p-4 rounded-xl bg-violet-500/10 border border-violet-500/15">
                    <p className="text-xs text-violet-200 font-medium">Hiring tip</p>
                    <p className="text-xs text-gray-400 leading-relaxed mt-2">
                      Review pending applications regularly to keep your hiring process moving.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-semibold text-lg">Recent Applicants</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Latest candidates across your jobs
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab("Applicants")}
                    className="text-xs text-violet-300"
                  >
                    View applicants
                  </button>
                </div>

                {applications.length === 0 ? (
                  <p className="text-sm text-gray-500 py-6 text-center">
                    No applications received yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                      <thead>
                        <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-white/[0.07]">
                          <th className="pb-3 font-medium">Candidate</th>
                          <th className="pb-3 font-medium">Position</th>
                          <th className="pb-3 font-medium">Course</th>
                          <th className="pb-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.slice(0, 4).map((application) => (
                          <tr key={application._id} className="border-b border-white/[0.05] last:border-0">
                            <td className="py-4">
                              <p className="text-sm font-medium">
                                {application.student?.name || "Student"}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {application.student?.email || "No email"}
                              </p>
                            </td>
                            <td className="text-sm text-gray-400">
                              {application.job?.title || "Job"}
                            </td>
                            <td className="text-sm text-gray-400">
                              {application.student?.course || "Not provided"}
                            </td>
                            <td><StatusBadge status={application.status} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* POST A JOB */}
          {activeTab === "Post a Job" && (
            <div className="max-w-3xl">
              <div className="mb-7">
                <h2 className="text-2xl md:text-3xl font-bold">Post a New Job</h2>
                <p className="text-sm text-gray-500 mt-2">
                  Create an opportunity and reach talented candidates.
                </p>
              </div>

              <form
                onSubmit={handlePostJob}
                className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-8 space-y-6"
              >
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Job Title</label>
                  <input
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Frontend Developer"
                    className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-300 mb-2">Department</label>
                    <input
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="e.g. Engineering"
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-2">Location</label>
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Delhi / Remote"
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Employment Type</label>
                  <select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                  >
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">Job Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    placeholder="Describe the role, responsibilities, skills and qualifications..."
                    className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500 resize-y"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={posting}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-sm font-semibold"
                  >
                    <Plus size={17} />
                    {posting ? "Publishing..." : "Publish Job"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* MANAGE JOBS */}
          {activeTab === "Manage Jobs" && (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Manage Jobs</h2>
                  <p className="text-sm text-gray-500 mt-2">
                    Manage and track all your job postings.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("Post a Job")}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold"
                >
                  <Plus size={17} /> Post New Job
                </button>
              </div>

              <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5">
                <div className="flex flex-col sm:flex-row gap-3 justify-between mb-6">
                  <div className="relative flex-1 max-w-sm">
                    <Search size={17} className="absolute left-3 top-3 text-gray-500" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search job title..."
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                  <button
                    onClick={() => showNotice("Filters coming soon!")}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-sm text-gray-400"
                  >
                    <Filter size={16} /> Filter
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[700px]">
                    <thead>
                      <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-white/[0.07]">
                        <th className="pb-4 font-medium">Job Details</th>
                        <th className="pb-4 font-medium">Type</th>
                        <th className="pb-4 font-medium">Applicants</th>
                        <th className="pb-4 font-medium">Shortlisted</th>
                        <th className="pb-4 font-medium">Status</th>
                        <th className="pb-4 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredJobs.map((job) => {
                        const jobApplications = applications.filter(
                          (application) =>
                            String(application.job?._id) === String(job._id)
                        );

                        return (
                          <tr key={job._id} className="border-b border-white/[0.05] last:border-0">
                            <td className="py-5">
                              <p className="text-sm font-semibold">{job.title}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                {job.department} · {job.location}
                              </p>
                              <p className="text-[11px] text-gray-600 mt-1">
                                Posted: {job.date}
                              </p>
                            </td>
                            <td className="text-xs text-gray-400">{job.type}</td>
                            <td className="text-sm">{jobApplications.length}</td>
                            <td className="text-sm">
                              {jobApplications.filter(
                                (application) => application.status === "Shortlisted"
                              ).length}
                            </td>
                            <td>
                              <span className={`text-xs px-2.5 py-1 rounded-full ${
                                job.status === "Active"
                                  ? "bg-emerald-500/10 text-emerald-400"
                                  : "bg-gray-500/10 text-gray-400"
                              }`}>
                                {job.status}
                              </span>
                            </td>
                            <td>
                              <button
                                onClick={() => {
                                  setApplicantSearch(job.title);
                                  setActiveTab("Applicants");
                                }}
                                className="text-gray-400 hover:text-violet-300"
                                title="View applicants"
                              >
                                <Eye size={18} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {filteredJobs.length === 0 && (
                    <p className="text-center text-sm text-gray-500 py-8">
                      No jobs found. Post a new job to get started.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* APPLICANTS */}
          {activeTab === "Applicants" && (
            <div>
              <div className="mb-7">
                <h2 className="text-2xl md:text-3xl font-bold">Applicants</h2>
                <p className="text-sm text-gray-500 mt-2">
                  Review candidates who applied to your jobs.
                </p>
              </div>

              <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5">
                <div className="flex flex-col sm:flex-row justify-between gap-3 mb-6">
                  <div className="relative max-w-sm w-full">
                    <Search size={17} className="absolute left-3 top-3 text-gray-500" />
                    <input
                      value={applicantSearch}
                      onChange={(e) => setApplicantSearch(e.target.value)}
                      placeholder="Search name, email or job..."
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                  <button
                    onClick={() => {
                      Promise.all([
                        loadApplications(token()),
                        loadInterviews(token()),
                      ]).catch((error) => showNotice(error.message));
                    }}
                    className="px-4 py-2.5 rounded-xl border border-white/10 text-sm text-gray-400 flex items-center gap-2"
                  >
                    <Filter size={16} /> Refresh
                  </button>
                </div>

                <div className="space-y-3">
                  {filteredApplicants.map((application) => {
                    const student = application.student || {};
                    const job = application.job || {};
                    const isUpdating = updatingId === application._id;

                    return (
                      <div
                        key={application._id}
                        className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.025] border border-white/[0.05]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center font-semibold">
                            {(student.name || "S").charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-sm">
                              {student.name || "Student"}
                            </p>
                            <p className="text-xs text-gray-400 mt-1 break-all">
                              {student.email || "Email unavailable"}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {student.course || "Course not provided"} · {job.title || "Job"}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <StatusBadge status={application.status} />

                          <span className="text-xs text-gray-500">
                            {formatDate(application.createdAt)}
                          </span>

                          {application.status !== "Shortlisted" && (
                            <button
                              disabled={isUpdating}
                              onClick={() => updateStatus(application._id, "Shortlisted")}
                              className="px-3 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold hover:bg-emerald-500/20 disabled:opacity-50"
                            >
                              {isUpdating ? "Updating..." : "Shortlist"}
                            </button>
                          )}

                          {application.status !== "Rejected" && (
                            <button
                              disabled={isUpdating}
                              onClick={() => updateStatus(application._id, "Rejected")}
                              className="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-semibold hover:bg-red-500/20 disabled:opacity-50"
                            >
                              Reject
                            </button>
                          )}

                          {application.status !== "Pending" && (
                            <button
                              disabled={isUpdating}
                              onClick={() => updateStatus(application._id, "Pending")}
                              className="px-3 py-2 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20 text-xs font-semibold hover:bg-violet-500/20 disabled:opacity-50"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {filteredApplicants.length === 0 && (
                    <p className="text-center text-sm text-gray-500 py-10">
                      No applicants found.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SHORTLISTED */}
          {activeTab === "Shortlisted" && (
            <div>
              <div className="mb-7">
                <h2 className="text-2xl md:text-3xl font-bold">Shortlisted Candidates</h2>
                <p className="text-sm text-gray-500 mt-2">
                  Candidates selected for the next stage.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {shortlistedApplicants.map((application) => {
                  const student = application.student || {};
                  const job = application.job || {};

                  return (
                    <div
                      key={application._id}
                      className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center font-bold text-lg">
                          {(student.name || "S").charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 size={13} /> Shortlisted
                        </span>
                      </div>

                      <h3 className="font-semibold mt-4">{student.name || "Student"}</h3>
                      <p className="text-xs text-gray-500 mt-1">{student.email || "Email unavailable"}</p>
                      <p className="text-sm text-gray-300 mt-4">{job.title || "Job"}</p>
                      <p className="text-xs text-gray-500 mt-1">{student.course || "Course not provided"}</p>

                      <div className="mt-5 pt-4 border-t border-white/[0.07]">
                        <p className="text-xs text-gray-500">
                          Applied: {formatDate(application.createdAt)}
                        </p>
                      </div>

                      <button
                        onClick={() => updateStatus(application._id, "Pending")}
                        disabled={updatingId === application._id}
                        className="w-full mt-4 py-2.5 rounded-xl bg-violet-600/15 border border-violet-500/20 text-violet-300 text-xs font-semibold hover:bg-violet-600/25 disabled:opacity-50"
                      >
                        Remove from Shortlist
                      </button>
                    </div>
                  );
                })}

                {shortlistedApplicants.length === 0 && (
                  <div className="col-span-full rounded-2xl bg-[#141126] border border-white/[0.07] text-center py-12">
                    <UserCheck size={32} className="mx-auto text-gray-600 mb-3" />
                    <p className="text-sm text-gray-400">No shortlisted candidates yet.</p>
                    <button
                      onClick={() => setActiveTab("Applicants")}
                      className="text-sm text-violet-300 mt-3 hover:text-white"
                    >
                      Review applicants →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* INTERVIEWS */}
          {activeTab === "Interviews" && (
            <div>
              <div className="mb-7">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Interview Management
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  Schedule and manage candidate interviews.
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                {/* SCHEDULE FORM */}
                <form
                  onSubmit={handleScheduleInterview}
                  className="xl:col-span-1 rounded-2xl bg-[#141126] border border-white/[0.07] p-5 space-y-5"
                >
                  <h3 className="font-semibold text-lg">
                    Schedule Interview
                  </h3>

                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Select Candidate
                    </label>
                    <select
                      value={selectedApplication}
                      onChange={(e) => setSelectedApplication(e.target.value)}
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                    >
                      <option value="">Choose shortlisted candidate</option>
                      {eligibleCandidates.map((application) => (
                        <option key={application._id} value={application._id}>
                          {application.student?.name || "Student"} - {application.job?.title || "Job"}
                        </option>
                      ))}
                    </select>

                    {eligibleCandidates.length === 0 && (
                      <p className="text-xs text-gray-500 mt-2">
                        Shortlist a candidate first, or check whether they already have an interview.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Interview Date
                    </label>
                    <input
                      type="date"
                      min={new Date().toLocaleDateString("en-CA")}
                      value={interviewDate}
                      onChange={(e) => setInterviewDate(e.target.value)}
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500 [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Interview Time
                    </label>
                    <input
                      type="time"
                      value={interviewTime}
                      onChange={(e) => setInterviewTime(e.target.value)}
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500 [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Interview Mode
                    </label>
                    <select
                      value={interviewMode}
                      onChange={(e) => setInterviewMode(e.target.value)}
                      className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>

                  {interviewMode === "Online" ? (
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">
                        Meeting Link
                      </label>
                      <input
                        type="url"
                        value={meetingLink}
                        onChange={(e) => setMeetingLink(e.target.value)}
                        placeholder="https://meet.google.com/..."
                        className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">
                        Interview Location
                      </label>
                      <input
                        value={interviewLocation}
                        onChange={(e) => setInterviewLocation(e.target.value)}
                        placeholder="Office address"
                        className="w-full bg-[#0c0918] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={scheduling || eligibleCandidates.length === 0}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-sm font-semibold"
                  >
                    <CalendarDays size={17} />
                    {scheduling ? "Scheduling..." : "Schedule Interview"}
                  </button>
                </form>

                {/* SCHEDULED INTERVIEWS */}
                <div className="xl:col-span-2 rounded-2xl bg-[#141126] border border-white/[0.07] p-5">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-lg">
                        Scheduled Interviews
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Your candidate interview schedule
                      </p>
                    </div>
                    <span className="text-xs bg-violet-500/10 text-violet-300 px-3 py-2 rounded-full">
                      {interviews.length} Total
                    </span>
                  </div>

                  <div className="space-y-3">
                    {interviews.map((interview) => (
                      <div
                        key={interview._id}
                        className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <h4 className="font-semibold text-sm">
                              {interview.student?.name || "Student"}
                            </h4>
                            <p className="text-xs text-gray-400 mt-1">
                              {interview.student?.email || ""}
                            </p>
                          </div>

                          <span className="text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400">
                            {interview.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-4 mt-4 text-xs text-gray-400">
                          <span>
                            <CalendarDays size={14} className="inline mr-1" />
                            {formatDate(interview.date)}
                          </span>
                          <span>
                            <Clock3 size={14} className="inline mr-1" />
                            {interview.time}
                          </span>
                          <span>
                            <MapPin size={14} className="inline mr-1" />
                            {interview.mode}
                          </span>
                        </div>

                        {interview.mode === "Online" && interview.meetingLink && (
                          <a
                            href={interview.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block mt-4 text-xs text-violet-300 hover:text-white"
                          >
                            Open Meeting Link →
                          </a>
                        )}

                        {interview.mode === "Offline" && (
                          <p className="text-xs text-gray-400 mt-3">
                            Location: {interview.location}
                          </p>
                        )}
                      </div>
                    ))}

                    {interviews.length === 0 && (
                      <div className="text-center py-12">
                        <CalendarDays size={35} className="mx-auto text-gray-600 mb-3" />
                        <p className="text-sm text-gray-400">
                          No interviews scheduled yet.
                        </p>
                        <p className="text-xs text-gray-600 mt-2">
                          Shortlist a candidate and schedule their interview.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-amber-500/10 text-amber-400",
    Shortlisted: "bg-emerald-500/10 text-emerald-400",
    Rejected: "bg-red-500/10 text-red-400",
  };

  return (
    <span className={`text-xs px-3 py-1.5 rounded-full ${styles[status] || "bg-gray-500/10 text-gray-400"}`}>
      {status || "Pending"}
    </span>
  );
}
