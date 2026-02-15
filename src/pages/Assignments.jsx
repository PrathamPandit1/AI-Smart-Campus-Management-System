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
  Upload,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  MessageSquare,
  Star,
  Filter,
  SortAsc,
  CalendarClock,
  Target,
  Zap,
  BookOpen,
  ChevronRight,
  MoreHorizontal,
  Send,
  Paperclip,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import AIChat from "../components/AIChat";

const Assignments = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("deadline");

  const assignments = [
    {
      id: 1,
      title: "Database Normalization Project",
      subject: "Database Management",
      code: "CS301",
      professor: "Dr. Robert Smith",
      deadline: "2024-01-15",
      submittedDate: null,
      status: "pending",
      description:
        "Create a normalized database design for an e-commerce system with at least 5 entities",
      marks: 100,
      type: "Project",
    },
    {
      id: 2,
      title: "Binary Search Tree Implementation",
      subject: "Data Structures",
      code: "CS201",
      professor: "Dr. Sarah Johnson",
      deadline: "2024-01-18",
      submittedDate: "2024-01-17",
      status: "submitted",
      description:
        "Implement BST with insertion, deletion, and traversal operations in C++",
      marks: 50,
      type: "Coding",
    },
    {
      id: 3,
      title: "React Portfolio Website",
      subject: "Web Development",
      code: "CS401",
      professor: "Prof. Michael Brown",
      deadline: "2024-01-20",
      submittedDate: null,
      status: "pending",
      description:
        "Create a personal portfolio using React and modern CSS with responsive design",
      marks: 75,
      type: "Project",
    },
    {
      id: 4,
      title: "Neural Network Basics",
      subject: "Machine Learning",
      code: "CS501",
      professor: "Dr. Emily Davis",
      deadline: "2024-01-22",
      submittedDate: null,
      status: "pending",
      description:
        "Build a simple neural network from scratch using Python and NumPy",
      marks: 100,
      type: "Coding",
    },
    {
      id: 5,
      title: "Network Protocol Analysis",
      subject: "Computer Networks",
      code: "CS302",
      professor: "Prof. David Wilson",
      deadline: "2024-01-10",
      submittedDate: "2024-01-08",
      status: "graded",
      grade: "A",
      marks: 40,
      type: "Lab",
    },
    {
      id: 6,
      title: "SQL Query Optimization",
      subject: "Database Management",
      code: "CS301",
      professor: "Dr. Robert Smith",
      deadline: "2024-01-25",
      submittedDate: null,
      status: "pending",
      description: "Optimize given SQL queries for better performance",
      marks: 30,
      type: "Assignment",
    },
  ];

  const stats = [
    { label: "Total", value: assignments.length, color: "#6366f1" },
    {
      label: "Pending",
      value: assignments.filter((a) => a.status === "pending").length,
      color: "#f59e0b",
    },
    {
      label: "Submitted",
      value: assignments.filter((a) => a.status === "submitted").length,
      color: "#06b6d4",
    },
    {
      label: "Graded",
      value: assignments.filter((a) => a.status === "graded").length,
      color: "#10b981",
    },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Attendance", path: "/attendance" },
    {
      icon: FileText,
      label: "Assignments",
      path: "/assignments",
      active: true,
    },
    { icon: Award, label: "Results", path: "/results" },
    { icon: Users, label: "Students", path: "/students" },
    { icon: UserCheck, label: "Faculty", path: "/faculty" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="badge badge-warning">Pending</span>;
      case "submitted":
        return <span className="badge badge-info">Submitted</span>;
      case "graded":
        return <span className="badge badge-success">Graded</span>;
      default:
        return null;
    }
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Project":
        return "#6366f1";
      case "Coding":
        return "#10b981";
      case "Lab":
        return "#f59e0b";
      case "Assignment":
        return "#ec4899";
      default:
        return "#64748b";
    }
  };

  const filteredAssignments =
    filter === "all"
      ? assignments
      : assignments.filter((a) => a.status === filter);

  const pieData = [
    {
      name: "Pending",
      value: assignments.filter((a) => a.status === "pending").length,
      color: "#f59e0b",
    },
    {
      name: "Submitted",
      value: assignments.filter((a) => a.status === "submitted").length,
      color: "#06b6d4",
    },
    {
      name: "Graded",
      value: assignments.filter((a) => a.status === "graded").length,
      color: "#10b981",
    },
  ];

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
            <input type="text" placeholder="Search assignments..." />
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
            <h1 className="page-title">Assignments</h1>
            <p className="page-subtitle">View and manage your assignments</p>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <select
              className="form-select"
              style={{ width: "140px" }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="submitted">Submitted</option>
              <option value="graded">Graded</option>
            </select>
            <select
              className="form-select"
              style={{ width: "140px" }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="deadline">Sort by Deadline</option>
              <option value="subject">Sort by Subject</option>
              <option value="marks">Sort by Marks</option>
            </select>
          </div>
        </div>

        {/* Stats Overview */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "20px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px",
            }}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-card"
                style={{ cursor: "pointer" }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: stat.color,
                    }}
                  ></div>
                  <div style={{ fontSize: "13px", color: "var(--gray)" }}>
                    {stat.label}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "28px",
                    fontWeight: "700",
                    marginTop: "8px",
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Pie Chart */}
          <div
            className="chart-card"
            style={{ display: "flex", alignItems: "center" }}
          >
            <div style={{ width: "100px", height: "100px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={45}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginLeft: "16px" }}>
              {pieData.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                    fontSize: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: item.color,
                    }}
                  ></div>
                  <span>
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Assignments Grid */}
        <div className="cards-grid">
          {filteredAssignments.map((assignment) => (
            <div
              key={assignment.id}
              className="info-card"
              style={{ position: "relative" }}
            >
              {/* Type Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "11px",
                  fontWeight: "600",
                  background: `${getTypeColor(assignment.type)}20`,
                  color: getTypeColor(assignment.type),
                }}
              >
                {assignment.type}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <h3
                  className="info-card-title"
                  style={{ paddingRight: "60px" }}
                >
                  {assignment.title}
                </h3>
                <p
                  style={{
                    fontSize: "12px",
                    color: "var(--gray)",
                    marginTop: "6px",
                  }}
                >
                  {assignment.subject} - {assignment.code}
                </p>
                <p style={{ fontSize: "12px", color: "var(--gray)" }}>
                  Prof. {assignment.professor}
                </p>
              </div>

              <p
                className="info-card-description"
                style={{ marginBottom: "16px" }}
              >
                {assignment.description}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    color: "var(--gray)",
                  }}
                >
                  <CalendarClock size={16} />
                  <span>Due: {assignment.deadline}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    color: "var(--gray)",
                  }}
                >
                  <Star size={16} />
                  <span>{assignment.marks} marks</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                {getStatusBadge(assignment.status)}
                {assignment.grade && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "14px",
                      fontWeight: "700",
                      color: "var(--success)",
                    }}
                  >
                    <Award size={16} />
                    Grade: {assignment.grade}
                  </div>
                )}
              </div>

              {assignment.status === "pending" &&
                getDaysRemaining(assignment.deadline) <= 3 && (
                  <div
                    style={{
                      marginBottom: "16px",
                      padding: "10px 14px",
                      background: "rgba(239, 68, 68, 0.1)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "var(--danger)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>
                      {getDaysRemaining(assignment.deadline) > 0
                        ? `${getDaysRemaining(assignment.deadline)} days remaining`
                        : "Due today!"}
                    </span>
                  </div>
                )}

              <div style={{ display: "flex", gap: "10px" }}>
                {assignment.status === "pending" ? (
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1, padding: "12px" }}
                  >
                    <Upload size={16} />
                    Submit
                  </button>
                ) : (
                  <>
                    <button
                      className="btn btn-secondary"
                      style={{ flex: 1, padding: "12px" }}
                    >
                      <Download size={16} />
                      Download
                    </button>
                    <button
                      className="btn btn-ghost"
                      style={{ padding: "12px" }}
                    >
                      <Eye size={16} />
                    </button>
                  </>
                )}
              </div>

              {assignment.submittedDate && (
                <div
                  style={{
                    marginTop: "12px",
                    padding: "8px 12px",
                    background: "rgba(16, 185, 129, 0.1)",
                    borderRadius: "6px",
                    fontSize: "11px",
                    color: "var(--success)",
                  }}
                >
                  ✓ Submitted on {assignment.submittedDate}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State or More Info */}
        <div
          style={{
            marginTop: "24px",
            padding: "24px",
            background: "rgba(99, 102, 241, 0.05)",
            borderRadius: "12px",
            border: "1px dashed rgba(99, 102, 241, 0.3)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={24} color="white" />
            </div>
            <div>
              <div style={{ fontWeight: "600", marginBottom: "4px" }}>
                Pro Tip
              </div>
              <div style={{ fontSize: "13px", color: "var(--gray)" }}>
                Submit assignments early to earn bonus points! Early submissions
                get up to 5% extra marks.
              </div>
            </div>
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Assignments;
