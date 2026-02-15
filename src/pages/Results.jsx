import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Calendar,
  FileText,
  Award,
  Users,
  UserCheck,
  Settings,
  Search,
  Bell,
  Menu,
  TrendingUp,
  TrendingDown,
  Download,
  Eye,
  Star,
  BookOpen,
  Target,
  Zap,
  ChevronRight,
  Filter,
  Medal,
  Crown,
  Trophy,
  CalendarDays,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import AIChat from "../components/AIChat";

const Results = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSemester, setSelectedSemester] = useState("fall2023");
  const [viewMode, setViewMode] = useState("grades");

  const results = [
    {
      id: 1,
      subject: "Database Management",
      code: "CS301",
      grade: "A",
      marks: 92,
      credits: 4,
      semester: "Fall 2023",
      professor: "Dr. Robert Smith",
    },
    {
      id: 2,
      subject: "Data Structures",
      code: "CS201",
      grade: "A-",
      marks: 88,
      credits: 4,
      semester: "Fall 2023",
      professor: "Dr. Sarah Johnson",
    },
    {
      id: 3,
      subject: "Web Development",
      code: "CS401",
      grade: "A",
      marks: 95,
      credits: 3,
      semester: "Fall 2023",
      professor: "Prof. Michael Brown",
    },
    {
      id: 4,
      subject: "Machine Learning",
      code: "CS501",
      grade: "B+",
      marks: 85,
      credits: 3,
      semester: "Fall 2023",
      professor: "Dr. Emily Davis",
    },
    {
      id: 5,
      subject: "Computer Networks",
      code: "CS302",
      grade: "A-",
      marks: 89,
      credits: 3,
      semester: "Fall 2023",
      professor: "Prof. David Wilson",
    },
  ];

  const gpaHistory = [
    { semester: "Sem 1", gpa: 7.5, classAvg: 7.2 },
    { semester: "Sem 2", gpa: 7.8, classAvg: 7.4 },
    { semester: "Sem 3", gpa: 8.2, classAvg: 7.6 },
    { semester: "Sem 4", gpa: 8.5, classAvg: 7.8 },
    { semester: "Sem 5", gpa: 8.7, classAvg: 8.0 },
  ];

  const subjectPerformance = [
    { subject: "DBMS", score: 92, difficulty: 8 },
    { subject: "DSA", score: 88, difficulty: 9 },
    { subject: "Web Dev", score: 95, difficulty: 6 },
    { subject: "ML", score: 85, difficulty: 10 },
    { subject: "CN", score: 89, difficulty: 7 },
  ];

  const skillsRadar = [
    { skill: "Programming", value: 85 },
    { skill: "Problem Solving", value: 90 },
    { skill: "Database", value: 88 },
    { skill: "Web Dev", value: 92 },
    { skill: "Algorithms", value: 80 },
    { skill: "Machine Learning", value: 75 },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Attendance", path: "/attendance" },
    { icon: FileText, label: "Assignments", path: "/assignments" },
    { icon: Award, label: "Results", path: "/results", active: true },
    { icon: Users, label: "Students", path: "/students" },
    { icon: UserCheck, label: "Faculty", path: "/faculty" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const getGradeColor = (grade) => {
    if (grade.startsWith("A")) return "#10b981";
    if (grade.startsWith("B")) return "#6366f1";
    if (grade.startsWith("C")) return "#f59e0b";
    return "#ef4444";
  };

  const getGradePoints = (grade) => {
    const gradePoints = {
      A: 10,
      "A-": 9,
      "B+": 8,
      B: 7,
      "B-": 6,
      "C+": 5,
      C: 4,
      D: 2,
      F: 0,
    };
    return gradePoints[grade] || 0;
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    results.forEach((r) => {
      totalPoints += getGradePoints(r.grade) * r.credits;
      totalCredits += r.credits;
    });
    return (totalPoints / totalCredits).toFixed(1);
  };

  const totalCredits = results.reduce((sum, r) => sum + r.credits, 0);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <GraduationCap size={24} />
          </div>
          <span className="sidebar-logo-text">Smart Campus</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`nav-item ${item.active ? "active" : ""}`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navbar */}
        <div className="top-navbar">
          <div className="search-bar">
            <Search size={18} color="var(--gray)" />
            <input type="text" placeholder="Search subjects, grades..." />
          </div>

          <div className="navbar-actions">
            <button
              className="nav-icon-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu size={20} />
            </button>
            <button className="nav-icon-btn">
              <Bell size={20} />
              <span className="badge">3</span>
            </button>
            <div className="user-profile">
              <div className="user-avatar">JD</div>
              <div className="user-info">
                <span className="user-name">John Doe</span>
                <span className="user-role">Student</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Results & Grades</h1>
            <p className="page-subtitle">
              View your academic performance and grades
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <select
              className="form-select"
              style={{ width: "160px" }}
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
            >
              <option value="fall2023">Fall 2023</option>
              <option value="spring2023">Spring 2023</option>
              <option value="fall2022">Fall 2022</option>
            </select>
            <div
              style={{
                display: "flex",
                gap: "8px",
                background: "rgba(255,255,255,0.1)",
                padding: "4px",
                borderRadius: "8px",
              }}
            >
              <button
                onClick={() => setViewMode("grades")}
                style={{
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  background:
                    viewMode === "grades" ? "var(--primary)" : "transparent",
                  color: viewMode === "grades" ? "white" : "var(--gray)",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Grades
              </button>
              <button
                onClick={() => setViewMode("analytics")}
                style={{
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  background:
                    viewMode === "analytics" ? "var(--primary)" : "transparent",
                  color: viewMode === "analytics" ? "white" : "var(--gray)",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Analytics
              </button>
            </div>
            <button className="btn btn-secondary">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        {/* GPA Card */}
        <div
          className="stat-card"
          style={{
            marginBottom: "24px",
            background:
              "linear-gradient(135deg, var(--primary) 0%, #8b5cf6 100%)",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <p
                style={{
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: "8px",
                  fontSize: "14px",
                }}
              >
                Current GPA
              </p>
              <div style={{ fontSize: "56px", fontWeight: "700" }}>
                {calculateGPA()}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginTop: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "13px",
                  }}
                >
                  <TrendingUp size={16} />
                  <span>+0.2 from last semester</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "13px",
                  }}
                >
                  <Target size={16} />
                  <span>Class Rank: #18</span>
                </div>
              </div>
              <div
                style={{
                  marginTop: "16px",
                  padding: "12px 16px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  display: "inline-block",
                }}
              >
                <div style={{ fontSize: "12px", opacity: 0.8 }}>
                  Total Credits
                </div>
                <div style={{ fontSize: "20px", fontWeight: "600" }}>
                  {totalCredits} Credits
                </div>
              </div>
            </div>
            <div style={{ width: "280px", height: "160px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={gpaHistory}>
                  <Line
                    type="monotone"
                    dataKey="gpa"
                    stroke="white"
                    strokeWidth={3}
                    dot={{ fill: "white", strokeWidth: 2, r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="classAvg"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                  <XAxis
                    dataKey="semester"
                    stroke="rgba(255,255,255,0.6)"
                    fontSize={10}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.6)"
                    fontSize={10}
                    domain={[6, 10]}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(255,255,255,0.95)",
                      border: "none",
                      borderRadius: "8px",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {viewMode === "grades" ? (
          <>
            {/* Results Table */}
            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">Semester Results - Fall 2023</h3>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    className="btn btn-ghost"
                    style={{ padding: "8px 12px", fontSize: "12px" }}
                  >
                    <Filter size={14} />
                    Filter
                  </button>
                </div>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Professor</th>
                    <th>Credits</th>
                    <th>Marks</th>
                    <th>Grade</th>
                    <th>Grade Points</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.id}>
                      <td>
                        <div style={{ fontWeight: "600" }}>
                          {result.subject}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                          {result.code}
                        </div>
                      </td>
                      <td style={{ fontSize: "13px" }}>{result.professor}</td>
                      <td>
                        <span
                          style={{
                            padding: "4px 10px",
                            background: "rgba(99, 102, 241, 0.1)",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "600",
                            color: "var(--primary)",
                          }}
                        >
                          {result.credits} Credits
                        </span>
                      </td>
                      <td style={{ fontWeight: "600" }}>{result.marks}</td>
                      <td>
                        <span
                          style={{
                            padding: "6px 14px",
                            borderRadius: "8px",
                            fontWeight: "700",
                            fontSize: "14px",
                            background: `${getGradeColor(result.grade)}20`,
                            color: getGradeColor(result.grade),
                          }}
                        >
                          {result.grade}
                        </span>
                      </td>
                      <td style={{ fontWeight: "600" }}>
                        {getGradePoints(result.grade)}
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            className="btn btn-ghost"
                            style={{ padding: "8px" }}
                            title="View Details"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            className="btn btn-ghost"
                            style={{ padding: "8px" }}
                            title="Download"
                          >
                            <Download size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Grade Distribution */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "16px",
                marginTop: "24px",
              }}
            >
              <div className="stat-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <Trophy size={24} color="#fbbf24" />
                  <span style={{ fontWeight: "600" }}>Top 5%</span>
                </div>
                <div style={{ fontSize: "28px", fontWeight: "700" }}>3</div>
                <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                  A Grades
                </div>
              </div>
              <div className="stat-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <Medal size={24} color="#6366f1" />
                  <span style={{ fontWeight: "600" }}>Distinction</span>
                </div>
                <div style={{ fontSize: "28px", fontWeight: "700" }}>2</div>
                <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                  A- Grades
                </div>
              </div>
              <div className="stat-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <Crown size={24} color="#10b981" />
                  <span style={{ fontWeight: "600" }}>First Class</span>
                </div>
                <div style={{ fontSize: "28px", fontWeight: "700" }}>1</div>
                <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                  B+ Grades
                </div>
              </div>
              <div className="stat-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <Star size={24} color="#f59e0b" />
                  <span style={{ fontWeight: "600" }}>Average</span>
                </div>
                <div style={{ fontSize: "28px", fontWeight: "700" }}>89.8</div>
                <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                  Avg Marks
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Analytics View */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "24px",
              }}
            >
              {/* Performance vs Difficulty */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Performance vs Difficulty</h3>
                </div>
                <div style={{ height: "280px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={subjectPerformance}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(0,0,0,0.1)"
                      />
                      <XAxis dataKey="subject" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(255,255,255,0.95)",
                          border: "none",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar
                        dataKey="score"
                        fill="#6366f1"
                        radius={[4, 4, 0, 0]}
                        name="Your Score"
                      />
                      <Bar
                        dataKey="difficulty"
                        fill="#f59e0b"
                        radius={[4, 4, 0, 0]}
                        name="Difficulty"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Skills Radar */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Skills Assessment</h3>
                </div>
                <div style={{ height: "280px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={skillsRadar}>
                      <PolarGrid stroke="rgba(0,0,0,0.1)" />
                      <PolarAngleAxis
                        dataKey="skill"
                        stroke="#64748b"
                        fontSize={11}
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 100]}
                        stroke="#64748b"
                        fontSize={10}
                      />
                      <Radar
                        name="Skills"
                        dataKey="value"
                        stroke="#6366f1"
                        fill="#6366f1"
                        fillOpacity={0.3}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* GPA Comparison */}
            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">GPA vs Class Average</h3>
              </div>
              <div style={{ height: "250px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={gpaHistory}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(0,0,0,0.1)"
                    />
                    <XAxis dataKey="semester" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} domain={[6, 10]} />
                    <Tooltip
                      contentStyle={{
                        background: "rgba(255,255,255,0.95)",
                        border: "none",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="gpa"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ fill: "#6366f1", strokeWidth: 2, r: 6 }}
                      name="Your GPA"
                    />
                    <Line
                      type="monotone"
                      dataKey="classAvg"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={{ fill: "#f59e0b", strokeWidth: 2, r: 4 }}
                      name="Class Average"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {/* Achievements */}
        <div
          style={{
            marginTop: "24px",
            padding: "24px",
            background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
            borderRadius: "16px",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <Trophy size={28} />
                <span style={{ fontSize: "20px", fontWeight: "700" }}>
                  Academic Excellence Award
                </span>
              </div>
              <p style={{ opacity: 0.9, fontSize: "14px" }}>
                Congratulations! You're in the top 5% of your class this
                semester.
              </p>
            </div>
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Star size={40} fill="white" />
            </div>
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Results;
