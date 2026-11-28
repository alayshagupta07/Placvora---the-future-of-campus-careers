
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Users, Building2, BriefcaseBusiness,
  CalendarDays, FileText, Bell, Settings, LogOut, Menu, X,
  TrendingUp, Clock3, Search, ArrowUpRight, Sparkles,
  MapPin, RefreshCw
} from "lucide-react";

const API_URL = "http://localhost:5000/api/tpo/overview";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Students", icon: Users },
  { label: "Companies", icon: Building2 },
  { label: "Placement Drives", icon: BriefcaseBusiness },
  { label: "Interviews", icon: CalendarDays },
  { label: "Reports", icon: FileText },
];

export default function TPODashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [dashboard, setDashboard] = useState({
    stats: {},
    students: [],
    recruiters: [],
    jobs: [],
    interviews: [],
    recentApplications: [],
  });

  const tpo = (() => {
    try {
      return JSON.parse(localStorage.getItem("placvoraTpo") || "{}");
    } catch {
      return {};
    }
  })();

  const showNotice = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 3000);
  };

  const logout = () => {
    localStorage.removeItem("placvoraTpoToken");
    localStorage.removeItem("placvoraTpo");
    window.location.replace("/tpo-auth");
  };

  const loadDashboard = async () => {
    const token = localStorage.getItem("placvoraTpoToken");

    if (!token) {
      window.location.replace("/tpo-auth");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("placvoraTpoToken");
        localStorage.removeItem("placvoraTpo");
        window.location.replace("/tpo-auth");
        return;
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load dashboard.");
      }

      setDashboard({
        stats: data.stats || {},
        students: data.students || [],
        recruiters: data.recruiters || [],
        jobs: data.jobs || [],
        interviews: data.interviews || [],
        recentApplications: data.recentApplications || [],
      });
    } catch (err) {
      setError(err.message || "Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = [
    {
      title: "Total Students",
      value: dashboard.stats.totalStudents || 0,
      note: "Registered students",
      icon: Users,
    },
    {
      title: "Active Recruiters",
      value: dashboard.stats.totalRecruiters || 0,
      note: "Registered companies",
      icon: Building2,
    },
    {
      title: "Active Jobs",
      value: dashboard.stats.activeJobs || 0,
      note: "Currently available",
      icon: BriefcaseBusiness,
    },
    {
      title: "Applications",
      value: dashboard.stats.totalApplications || 0,
      note: "Total applications",
      icon: FileText,
    },
  ];

  const filteredStudents = dashboard.students.filter((student) =>
    `${student.name || ""} ${student.email || ""} ${student.course || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredCompanies = dashboard.recruiters.filter((company) =>
    `${company.companyName || ""} ${company.recruiterName || ""} ${company.email || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredJobs = dashboard.jobs.filter((job) =>
    `${job.title || ""} ${job.department || ""} ${job.location || ""} ${job.recruiter?.companyName || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "Time not available";

    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes || 0));

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const pageTitle = activeTab === "Overview" ? "TPO Overview" : activeTab;

  const SearchBox = ({ placeholder }) => (
    <div className="relative max-w-sm mb-6">
      <Search size={17} className="absolute left-3 top-3 text-gray-500" />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#141126] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-violet-500"
      />
    </div>
  );

  const ReportCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5">
      <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-300 flex items-center justify-center">
        <Icon size={19} />
      </div>
      <p className="text-sm text-gray-400 mt-5">{title}</p>
      <h3 className="text-3xl font-bold mt-1">{value || 0}</h3>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#090714] text-white flex font-sans">

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[260px] bg-[#100d20] border-r border-white/[0.07] flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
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
            Administration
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
                  setSearch("");
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  active
                    ? "bg-violet-600/15 text-violet-300 border border-violet-500/20"
                    : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-gradient-to-br from-violet-600/20 to-purple-900/10 border border-violet-500/20 p-4 mb-5">
            <div className="flex items-center gap-2 text-violet-300 mb-2">
              <Sparkles size={16} />
              <span className="text-xs font-semibold">Placvora Insights</span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Monitor placement performance and discover hiring trends.
            </p>

            <button
              onClick={() => showNotice("More placement insights coming soon!")}
              className="text-xs text-violet-300 mt-3 font-semibold"
            >
              Explore Insights <ArrowUpRight size={13} className="inline" />
            </button>
          </div>

          <button
            onClick={() => showNotice("Settings coming soon!")}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white text-sm"
          >
            <Settings size={18} /> Settings
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 text-sm"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="h-[82px] border-b border-white/[0.07] flex items-center justify-between px-5 md:px-8 lg:px-10 bg-[#0c0918]/80">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-gray-300"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-xs text-gray-500">
                Workspace / Training & Placement
              </p>
              <h1 className="text-lg font-semibold">{pageTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={loadDashboard}
              title="Refresh dashboard"
              className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-gray-400 hover:text-white"
            >
              <RefreshCw size={17} />
            </button>

            <button
              onClick={() => showNotice("You're all caught up!")}
              className="relative w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-gray-400 hover:text-white"
            >
              <Bell size={18} />
            </button>

            <div className="hidden sm:flex items-center gap-3 border-l border-white/10 pl-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center text-sm font-bold">
                {(tpo.name || "T").charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {tpo.name || "TPO Administrator"}
                </p>
                <p className="text-[11px] text-gray-500">
                  College Workspace
                </p>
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

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
              <button onClick={loadDashboard} className="ml-3 underline">
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <RefreshCw className="animate-spin text-violet-400 mb-4" size={30} />
              <p className="text-sm text-gray-400">
                Loading real dashboard data...
              </p>
            </div>
          ) : (
            <>

              {activeTab === "Overview" && (
                <div className="space-y-8">

                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <p className="text-gray-400 text-sm mb-2">
                        Welcome back, {tpo.name || "Administrator"} 👋
                      </p>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        Placement Overview
                      </h2>
                      <p className="text-gray-500 text-sm mt-2">
                        Live placement activities and database statistics.
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveTab("Placement Drives")}
                      className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold"
                    >
                      <BriefcaseBusiness size={17} /> View Drives
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {stats.map((stat) => {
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
                            <TrendingUp size={16} className="text-violet-400" />
                          </div>
                          <p className="text-gray-400 text-sm mt-5">{stat.title}</p>
                          <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
                          <p className="text-xs text-gray-500 mt-2">{stat.note}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                    <div className="xl:col-span-2 rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h3 className="font-semibold text-lg">Placement Activity</h3>
                          <p className="text-xs text-gray-500 mt-1">
                            Live platform statistics
                          </p>
                        </div>
                        <span className="text-xs text-violet-300 bg-violet-500/10 px-3 py-1.5 rounded-full">
                          Live Data
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <ReportCard
                          title="Total Applications"
                          value={dashboard.stats.totalApplications}
                          icon={FileText}
                        />
                        <ReportCard
                          title="Scheduled Interviews"
                          value={dashboard.stats.scheduledInterviews}
                          icon={CalendarDays}
                        />
                        <ReportCard
                          title="Registered Students"
                          value={dashboard.students.length}
                          icon={Users}
                        />
                        <ReportCard
                          title="Active Job Listings"
                          value={dashboard.stats.activeJobs}
                          icon={BriefcaseBusiness}
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                      <h3 className="font-semibold text-lg">Upcoming Interviews</h3>
                      <p className="text-xs text-gray-500 mt-1 mb-6">
                        Your placement calendar
                      </p>

                      {dashboard.interviews
                        .filter((item) => item.status === "Scheduled")
                        .slice(0, 4)
                        .map((interview) => (
                          <div key={interview._id} className="flex gap-3 mb-5">
                            <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/15 flex flex-col items-center justify-center shrink-0">
                              <span className="text-sm font-bold text-violet-300">
                                {new Date(interview.date).getDate()}
                              </span>
                              <span className="text-[9px] text-gray-500">
                                {new Date(interview.date)
                                  .toLocaleDateString("en-IN", { month: "short" })
                                  .toUpperCase()}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">
                                {interview.recruiter?.companyName || "Company"}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {interview.student?.name || "Student"}
                              </p>
                              <p className="text-xs text-violet-300 mt-1">
                                {formatTime(interview.time)}
                              </p>
                            </div>
                          </div>
                        ))}

                      {dashboard.interviews.filter(
                        (item) => item.status === "Scheduled"
                      ).length === 0 && (
                        <p className="text-sm text-gray-500 py-5">
                          No scheduled interviews yet.
                        </p>
                      )}

                      <button
                        onClick={() => setActiveTab("Interviews")}
                        className="w-full mt-2 py-2.5 rounded-xl border border-white/10 text-xs text-violet-300 hover:bg-white/[0.04]"
                      >
                        View All Interviews
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="font-semibold text-lg">Recent Applications</h3>
                        <p className="text-xs text-gray-500 mt-1">
                          Latest application activity
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab("Students")}
                        className="text-xs text-violet-300"
                      >
                        View Students <ArrowUpRight size={13} className="inline" />
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left min-w-[600px]">
                        <thead>
                          <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-white/[0.07]">
                            <th className="pb-3 font-medium">Student</th>
                            <th className="pb-3 font-medium">Job</th>
                            <th className="pb-3 font-medium">Department</th>
                            <th className="pb-3 font-medium">Applied On</th>
                            <th className="pb-3 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboard.recentApplications.map((application) => (
                            <tr
                              key={application._id}
                              className="border-b border-white/[0.05] last:border-0"
                            >
                              <td className="py-4 text-sm font-medium">
                                {application.student?.name || "Unknown"}
                              </td>
                              <td className="text-sm text-gray-400">
                                {application.job?.title || "Job unavailable"}
                              </td>
                              <td className="text-xs text-gray-400">
                                {application.job?.department || "-"}
                              </td>
                              <td className="text-xs text-gray-400">
                                {formatDate(application.createdAt)}
                              </td>
                              <td>
                                <span className="text-xs text-violet-300 bg-violet-500/10 px-2.5 py-1 rounded-full">
                                  {application.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {dashboard.recentApplications.length === 0 && (
                        <p className="text-center text-sm text-gray-500 py-8">
                          No applications found yet.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "Students" && (
                <div>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        Student Records
                      </h2>
                      <p className="text-sm text-gray-500 mt-2">
                        Actual registered students from MongoDB.
                      </p>
                    </div>
                    <span className="text-sm text-violet-300">
                      {dashboard.students.length} Students
                    </span>
                  </div>

                  <SearchBox placeholder="Search student or course..." />

                  <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 overflow-x-auto">
                    <table className="w-full text-left min-w-[650px]">
                      <thead>
                        <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-white/[0.07]">
                          <th className="pb-4 font-medium">Student</th>
                          <th className="pb-4 font-medium">Course</th>
                          <th className="pb-4 font-medium">Skills</th>
                          <th className="pb-4 font-medium">Registered</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.map((student) => (
                          <tr
                            key={student._id}
                            className="border-b border-white/[0.05] last:border-0"
                          >
                            <td className="py-5">
                              <p className="text-sm font-semibold">{student.name}</p>
                              <p className="text-xs text-gray-500 mt-1">{student.email}</p>
                            </td>
                            <td className="text-sm text-gray-400">
                              {student.course || "Not specified"}
                            </td>
                            <td className="text-xs text-gray-400">
                              {student.skills?.length
                                ? student.skills.join(", ")
                                : "Not added"}
                            </td>
                            <td className="text-xs text-gray-400">
                              {formatDate(student.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {filteredStudents.length === 0 && (
                      <p className="text-center text-sm text-gray-500 py-8">
                        No students found.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "Companies" && (
                <div>
                  <div className="mb-7">
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Partner Companies
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                      Companies registered through recruiter accounts.
                    </p>
                  </div>

                  <SearchBox placeholder="Search companies..." />

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredCompanies.map((company) => (
                      <div
                        key={company._id}
                        className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5"
                      >
                        <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-300 flex items-center justify-center">
                          <Building2 size={22} />
                        </div>

                        <h3 className="text-lg font-semibold mt-5">
                          {company.companyName || "Company"}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1">
                          {company.industry || "Industry not specified"}
                        </p>

                        <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-2">
                          <p className="text-xs text-gray-400">
                            Recruiter: {company.recruiterName || "Not specified"}
                          </p>
                          <p className="text-xs text-gray-400 break-all">
                            Email: {company.email}
                          </p>
                          {company.companyWebsite && (
                            <p className="text-xs text-violet-300 break-all">
                              {company.companyWebsite}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {filteredCompanies.length === 0 && (
                    <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-10 text-center text-sm text-gray-500">
                      No registered companies found.
                    </div>
                  )}
                </div>
              )}

              {activeTab === "Placement Drives" && (
                <div>
                  <div className="mb-7">
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Placement Drives
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                      Live job listings posted by recruiters.
                    </p>
                  </div>

                  <SearchBox placeholder="Search jobs or companies..." />

                  <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                      <thead>
                        <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-white/[0.07]">
                          <th className="pb-4 font-medium">Company & Role</th>
                          <th className="pb-4 font-medium">Department</th>
                          <th className="pb-4 font-medium">Location</th>
                          <th className="pb-4 font-medium">Type</th>
                          <th className="pb-4 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredJobs.map((job) => (
                          <tr
                            key={job._id}
                            className="border-b border-white/[0.05] last:border-0"
                          >
                            <td className="py-5">
                              <p className="text-sm font-semibold">{job.title}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                {job.recruiter?.companyName || "Recruiter"}
                              </p>
                            </td>
                            <td className="text-sm text-gray-400">
                              {job.department || "-"}
                            </td>
                            <td className="text-sm text-gray-400">
                              {job.location || "-"}
                            </td>
                            <td className="text-sm text-gray-400">
                              {job.type || "-"}
                            </td>
                            <td>
                              <span
                                className={`text-xs px-2.5 py-1 rounded-full ${
                                  job.status === "Active"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "bg-amber-500/10 text-amber-400"
                                }`}
                              >
                                {job.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {filteredJobs.length === 0 && (
                      <p className="text-center text-sm text-gray-500 py-8">
                        No job listings found.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "Interviews" && (
                <div>
                  <div className="mb-7">
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Interview Schedule
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                      Actual interviews scheduled by recruiters.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-5 md:p-6">
                    {dashboard.interviews.map((interview) => (
                      <div
                        key={interview._id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-b border-white/[0.06] last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-300 flex items-center justify-center">
                            <CalendarDays size={20} />
                          </div>

                          <div>
                            <p className="text-sm font-semibold">
                              {interview.recruiter?.companyName || "Company"}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {interview.student?.name || "Student"}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {interview.application?.job?.title || "Interview"}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            {formatDate(interview.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock3 size={14} />
                            {formatTime(interview.time)}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {interview.mode === "Online"
                              ? "Online"
                              : interview.location || "Offline"}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full ${
                              interview.status === "Scheduled"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : "bg-white/10 text-gray-400"
                            }`}
                          >
                            {interview.status}
                          </span>
                        </div>
                      </div>
                    ))}

                    {dashboard.interviews.length === 0 && (
                      <p className="text-center text-sm text-gray-500 py-10">
                        No interviews scheduled yet.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "Reports" && (
                <div>
                  <div className="mb-7">
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Platform Reports
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                      Actual statistics from the Placvora database.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
                    <ReportCard
                      title="Registered Students"
                      value={dashboard.stats.totalStudents}
                      icon={Users}
                    />
                    <ReportCard
                      title="Recruiter Companies"
                      value={dashboard.stats.totalRecruiters}
                      icon={Building2}
                    />
                    <ReportCard
                      title="Active Job Listings"
                      value={dashboard.stats.activeJobs}
                      icon={BriefcaseBusiness}
                    />
                    <ReportCard
                      title="Total Applications"
                      value={dashboard.stats.totalApplications}
                      icon={FileText}
                    />
                    <ReportCard
                      title="Scheduled Interviews"
                      value={dashboard.stats.scheduledInterviews}
                      icon={CalendarDays}
                    />
                  </div>

                  <div className="rounded-2xl bg-[#141126] border border-white/[0.07] p-6">
                    <h3 className="font-semibold text-lg mb-2">
                      Database Summary
                    </h3>
                    <p className="text-xs text-gray-500 mb-6">
                      Live platform records
                    </p>

                    <div className="space-y-5">
                      {[
                        ["Total Registered Students", dashboard.stats.totalStudents],
                        ["Registered Recruiters", dashboard.stats.totalRecruiters],
                        ["Active Job Listings", dashboard.stats.activeJobs],
                        ["Total Applications", dashboard.stats.totalApplications],
                        ["Scheduled Interviews", dashboard.stats.scheduledInterviews],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex justify-between gap-4 border-b border-white/[0.06] pb-4 last:border-0"
                        >
                          <span className="text-sm text-gray-400">{label}</span>
                          <span className="text-sm font-semibold">{value || 0}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-gray-500 mt-4">
                      Placement percentage and package statistics are not shown
                      because placement outcome and package data are not currently
                      stored in the database.
                    </p>
                  </div>
                </div>
              )}

            </>
          )}
        </div>
      </main>
    </div>
  );
}
