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
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Target,
  Zap,
  ChevronRight,
  Download,
  Filter,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import AIChat from "../components/AIChat";

const Attendance = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [viewMode, setViewMode] = useState("table");

  const attendanceRecords = [
    {
      id: 1,
      subject: "Database Management",
      code: "CS301",
      professor: "Dr. Robert Smith",
      present: 28,
      total: 30,
      percentage: 93,
      location: "Room 301",
      timing: "9:00 AM - 10:30 AM",
    },
    {
      id: 2,
      subject: "Data Structures",
      code: "CS201",
      professor: "Dr. Sarah Johnson",
      present: 25,
      total: 28,
      percentage: 89,
      location: "Lab 102",
      timing: "10:45 AM - 12:15 PM",
    },
    {
      id: 3,
      subject: "Web Development",
      code: "CS401",
      professor: "Prof. Michael Brown",
      present: 30,
      total: 32,
      percentage: 94,
      location: "Lab 201",
      timing: "2:00 PM - 3:30 PM",
    },
    {
      id: 4,
      subject: "Machine Learning",
      code: "CS501",
      professor: "Dr. Emily Davis",
      present: 22,
      total: 25,
      percentage: 88,
      location: "Room 405",
      timing: "3:45 PM - 5:15 PM",
    },
    {
      id: 5,
      subject: "Computer Networks",
      code: "CS302",
      professor: "Prof. David Wilson",
      present: 27,
      total: 30,
      percentage: 90,
      location: "Room 202",
      timing: "11:00 AM - 12:30 PM",
    },
  ];

  const weeklyAttendance = [
    { day: "Mon", present: true, date: "Jan 13" },
    { day: "Tue", present: true, date: "Jan 14" },
    { day: "Wed", present: true, date: "Jan 15" },
    { day: "Thu", present: false, date: "Jan 16" },
    { day: "Fri", present: true, date: "Jan 17" },
  ];

  const monthlyTrend = [
    { month: "Aug", percentage: 88 },
    { month: "Sep", percentage: 91 },
    { month: "Oct", percentage: 89 },
    { month: "Nov", percentage: 93 },
    { month: "Dec", percentage: 92 },
    { month: "Jan", percentage: 94 },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Attendance", path: "/attendance", active: true },
    { icon: FileText, label: "Assignments", path: "/assignments" },
    { icon: Award, label: "Results", path: "/results" },
    { icon: Users, label: "Students", path: "/students" },
    { icon: UserCheck, label: "Faculty", path: "/faculty" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return "green";
    if (percentage >= 75) return "blue";
    return "orange";
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 90) return { label: "Excellent", color: "#10b981" };
    if (percentage >= 75) return { label: "Good", color: "#6366f1" };
    return { label: "Needs Improvement", color: "#f59e0b" };
  };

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
            <input type="text" placeholder="Search subjects, professors..." />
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
            <h1 className="page-title">Attendance</h1>
            <p className="page-subtitle">
              Track your attendance records and performance
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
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
                onClick={() => setViewMode("table")}
                style={{
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  background:
                    viewMode === "table" ? "var(--primary)" : "transparent",
                  color: viewMode === "table" ? "white" : "var(--gray)",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Table View
              </button>
              <button
                onClick={() => setViewMode("chart")}
                style={{
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  background:
                    viewMode === "chart" ? "var(--primary)" : "transparent",
                  color: viewMode === "chart" ? "white" : "var(--gray)",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Chart View
              </button>
            </div>
            <select
              className="form-select"
              style={{ width: "160px" }}
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="all">All Semesters</option>
              <option value="spring">Spring 2024</option>
              <option value="fall">Fall 2023</option>
            </select>
            <button className="btn btn-secondary">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="stats-grid" style={{ marginBottom: "24px" }}>
          <div
            className="stat-card"
            style={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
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
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "8px",
                  }}
                >
                  Overall Attendance
                </div>
                <div style={{ fontSize: "36px", fontWeight: "700" }}>94.5%</div>
                <div
                  style={{
                    fontSize: "12px",
                    opacity: 0.8,
                    marginTop: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <TrendingUp size={14} />
                  +2.3% from last month
                </div>
              </div>
              <Target size={48} style={{ opacity: 0.3 }} />
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green" style={{ marginBottom: "12px" }}>
              <CheckCircle size={24} />
            </div>
            <div className="stat-value">132</div>
            <div className="stat-label">Classes Attended</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              Out of 140 total classes
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange" style={{ marginBottom: "12px" }}>
              <XCircle size={24} />
            </div>
            <div className="stat-value">8</div>
            <div className="stat-label">Classes Missed</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              5 were due to illness
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue" style={{ marginBottom: "12px" }}>
              <Zap size={24} />
            </div>
            <div className="stat-value">15</div>
            <div className="stat-label">Perfect Weeks</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              100% attendance weeks
            </div>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="stat-card" style={{ marginBottom: "24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <h3 className="chart-title">This Week's Schedule</h3>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                color: "var(--gray)",
              }}
            >
              <CalendarDays size={16} />
              <span>Week 3, January 2024</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "space-around",
            }}
          >
            {weeklyAttendance.map((day, index) => (
              <div key={index} style={{ textAlign: "center", flex: 1 }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "12px",
                    background: day.present
                      ? "rgba(16, 185, 129, 0.15)"
                      : "rgba(239, 68, 68, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 10px",
                  }}
                >
                  {day.present ? (
                    <CheckCircle size={28} color="#10b981" />
                  ) : (
                    <XCircle size={28} color="#ef4444" />
                  )}
                </div>
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: "14px",
                    marginBottom: "2px",
                  }}
                >
                  {day.day}
                </div>
                <div style={{ fontSize: "11px", color: "var(--gray)" }}>
                  {day.date}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: day.present ? "#10b981" : "#ef4444",
                    fontWeight: "500",
                    marginTop: "4px",
                  }}
                >
                  {day.present ? "Present" : "Absent"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend Chart */}
        <div className="chart-card" style={{ marginBottom: "24px" }}>
          <div className="chart-header">
            <h3 className="chart-title">Attendance Trend</h3>
            <div
              style={{
                display: "flex",
                gap: "16px",
                fontSize: "12px",
                color: "var(--gray)",
              }}
            >
              <span>📈 Showing improvement over time</span>
            </div>
          </div>
          <div style={{ height: "200px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} domain={[80, 100]} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(255,255,255,0.95)",
                    border: "none",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="percentage"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: "#10b981", strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Attendance %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Subject-wise Attendance</h3>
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
                <th>Schedule</th>
                <th>Present</th>
                <th>Total</th>
                <th>Percentage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record) => {
                const status = getAttendanceStatus(record.percentage);
                return (
                  <tr key={record.id}>
                    <td>
                      <div>
                        <div style={{ fontWeight: "600" }}>
                          {record.subject}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                          {record.code}
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: "13px" }}>{record.professor}</td>
                    <td>
                      <div style={{ fontSize: "12px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            marginBottom: "2px",
                          }}
                        >
                          <Clock3 size={12} color="var(--gray)" />
                          {record.timing}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <MapPin size={12} color="var(--gray)" />
                          {record.location}
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: "600", color: "var(--success)" }}>
                      {record.present}
                    </td>
                    <td>{record.total}</td>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <span
                          className={`badge badge-${
                            record.percentage >= 90
                              ? "success"
                              : record.percentage >= 75
                                ? "info"
                                : "warning"
                          }`}
                        >
                          {record.percentage}%
                        </span>
                        <div
                          style={{
                            width: "60px",
                            height: "4px",
                            background: "var(--gray-light)",
                            borderRadius: "2px",
                          }}
                        >
                          <div
                            style={{
                              width: `${record.percentage}%`,
                              height: "100%",
                              background:
                                getProgressColor(record.percentage) === "green"
                                  ? "#10b981"
                                  : getProgressColor(record.percentage) ===
                                      "blue"
                                    ? "#6366f1"
                                    : "#f59e0b",
                              borderRadius: "2px",
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: "600",
                          color: status.color,
                          background: `${status.color}20`,
                          padding: "4px 10px",
                          borderRadius: "12px",
                        }}
                      >
                        {status.label}
                      </span>
                    </td>
                    <td>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "var(--gray)",
                          padding: "4px",
                        }}
                      >
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Tips Section */}
        <div
          style={{
            marginTop: "24px",
            padding: "20px",
            background: "rgba(99, 102, 241, 0.1)",
            borderRadius: "12px",
            border: "1px solid rgba(99, 102, 241, 0.2)",
          }}
        >
          <div
            style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Zap size={20} color="white" />
            </div>
            <div>
              <div style={{ fontWeight: "600", marginBottom: "4px" }}>
                Attendance Tip
              </div>
              <div style={{ fontSize: "13px", color: "var(--gray)" }}>
                You're doing great! Maintain above 75% attendance to be eligible
                for exams. Your current 94.5% puts you in the top 10% of your
                class.
              </div>
            </div>
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Attendance;
