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
  Plus,
  MoreVertical,
  Mail,
  Phone,
  Trash2,
  Edit,
  Eye,
  Download,
  Filter,
  Grid,
  List,
  ChevronRight,
  MapPin,
  CalendarDays,
  BookOpen,
  Star,
  Crown,
  MoreHorizontal,
  UserPlus,
  Upload,
  MessageSquare,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import AIChat from "../components/AIChat";

const Students = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("table");
  const [selectedYear, setSelectedYear] = useState("all");

  const students = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 234 567 8901",
      department: "Computer Science",
      year: "3rd Year",
      status: "active",
      attendance: 94,
      gpa: 8.7,
      avatar: "JD",
      rollNo: "CS2021001",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "+1 234 567 8902",
      department: "Computer Science",
      year: "3rd Year",
      status: "active",
      attendance: 96,
      gpa: 9.1,
      avatar: "SJ",
      rollNo: "CS2021002",
    },
    {
      id: 3,
      name: "Mike Wilson",
      email: "mike@example.com",
      phone: "+1 234 567 8903",
      department: "Information Technology",
      year: "2nd Year",
      status: "active",
      attendance: 88,
      gpa: 7.9,
      avatar: "MW",
      rollNo: "IT2022001",
    },
    {
      id: 4,
      name: "Emily Brown",
      email: "emily@example.com",
      phone: "+1 234 567 8904",
      department: "Computer Science",
      year: "4th Year",
      status: "inactive",
      attendance: 72,
      gpa: 7.2,
      avatar: "EB",
      rollNo: "CS2019001",
    },
    {
      id: 5,
      name: "David Lee",
      email: "david@example.com",
      phone: "+1 234 567 8905",
      department: "Software Engineering",
      year: "1st Year",
      status: "active",
      attendance: 91,
      gpa: 8.3,
      avatar: "DL",
      rollNo: "SE2023001",
    },
    {
      id: 6,
      name: "Lisa Anderson",
      email: "lisa@example.com",
      phone: "+1 234 567 8906",
      department: "Computer Science",
      year: "3rd Year",
      status: "active",
      attendance: 98,
      gpa: 9.4,
      avatar: "LA",
      rollNo: "CS2021003",
    },
    {
      id: 7,
      name: "James Taylor",
      email: "james@example.com",
      phone: "+1 234 567 8907",
      department: "Information Technology",
      year: "2nd Year",
      status: "active",
      attendance: 85,
      gpa: 7.5,
      avatar: "JT",
      rollNo: "IT2022002",
    },
    {
      id: 8,
      name: "Anna Martinez",
      email: "anna@example.com",
      phone: "+1 234 567 8908",
      department: "Computer Science",
      year: "4th Year",
      status: "active",
      attendance: 93,
      gpa: 8.9,
      avatar: "AM",
      rollNo: "CS2019002",
    },
  ];

  const departmentData = [
    { name: "Computer Science", value: 45, color: "#6366f1" },
    { name: "IT", value: 25, color: "#10b981" },
    { name: "Software Eng", value: 20, color: "#f59e0b" },
    { name: "Others", value: 10, color: "#ec4899" },
  ];

  const yearData = [
    { year: "1st Year", count: 280 },
    { year: "2nd Year", count: 320 },
    { year: "3rd Year", count: 350 },
    { year: "4th Year", count: 284 },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Attendance", path: "/attendance" },
    { icon: FileText, label: "Assignments", path: "/assignments" },
    { icon: Award, label: "Results", path: "/results" },
    { icon: Users, label: "Students", path: "/students", active: true },
    { icon: UserCheck, label: "Faculty", path: "/faculty" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()),
  );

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
            <input
              type="text"
              placeholder="Search students by name, email, roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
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
              <div className="user-avatar">AD</div>
              <div className="user-info">
                <span className="user-name">Admin User</span>
                <span className="user-role">Administrator</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Manage Students</h1>
            <p className="page-subtitle">
              View and manage student records, track attendance and performance
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn btn-secondary">
              <Upload size={16} />
              Import CSV
            </button>
            <button className="btn btn-primary">
              <UserPlus size={16} />
              Add Student
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid" style={{ marginBottom: "24px" }}>
          <div className="stat-card">
            <div className="stat-icon blue">
              <Users size={24} />
            </div>
            <div className="stat-value">1,234</div>
            <div className="stat-label">Total Students</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--success)",
                marginTop: "4px",
              }}
            >
              +12% from last year
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">
              <UserCheck size={24} />
            </div>
            <div className="stat-value">1,180</div>
            <div className="stat-label">Active Students</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              95.6% of total
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange">
              <CalendarDays size={24} />
            </div>
            <div className="stat-value">54</div>
            <div className="stat-label">Inactive</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              On leave / suspended
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pink">
              <Award size={24} />
            </div>
            <div className="stat-value">89%</div>
            <div className="stat-label">Pass Rate</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--success)",
                marginTop: "4px",
              }}
            >
              +3% improvement
            </div>
          </div>
        </div>

        {/* Charts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginBottom: "24px",
          }}
        >
          {/* Department Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Students by Department</h3>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: "140px", height: "140px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ marginLeft: "20px" }}>
                {departmentData.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "8px",
                      fontSize: "13px",
                    }}
                  >
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: item.color,
                      }}
                    ></div>
                    <span style={{ minWidth: "100px" }}>{item.name}</span>
                    <span style={{ fontWeight: "600" }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Year-wise Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Students by Year</h3>
            </div>
            <div style={{ height: "160px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yearData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(0,0,0,0.1)"
                  />
                  <XAxis dataKey="year" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(255,255,255,0.95)",
                      border: "none",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Filters and View Toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            <select
              className="form-select"
              style={{ width: "150px" }}
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="all">All Years</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
            <button
              className="btn btn-secondary"
              style={{ padding: "10px 16px" }}
            >
              <Filter size={16} />
              More Filters
            </button>
          </div>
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
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "13px",
              }}
            >
              <List size={16} />
              Table
            </button>
            <button
              onClick={() => setViewMode("grid")}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "6px",
                background:
                  viewMode === "grid" ? "var(--primary)" : "transparent",
                color: viewMode === "grid" ? "white" : "var(--gray)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "13px",
              }}
            >
              <Grid size={16} />
              Grid
            </button>
          </div>
        </div>

        {/* Students Table */}
        <div className="chart-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Year</th>
                <th>Attendance</th>
                <th>GPA</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div
                        className="user-avatar"
                        style={{
                          width: "44px",
                          height: "44px",
                          fontSize: "14px",
                          background:
                            student.gpa >= 9
                              ? "linear-gradient(135deg, #fbbf24, #f59e0b)"
                              : student.gpa >= 8
                                ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                                : "linear-gradient(135deg, #10b981, #059669)",
                        }}
                      >
                        {student.avatar}
                      </div>
                      <div>
                        <div
                          style={{
                            fontWeight: "600",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {student.name}
                          {student.gpa >= 9 && (
                            <Crown size={14} color="#fbbf24" />
                          )}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                          {student.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: "13px",
                        background: "rgba(99,102,241,0.1)",
                        padding: "4px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      {student.rollNo}
                    </span>
                  </td>
                  <td>{student.department}</td>
                  <td>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        background:
                          student.year === "1st Year"
                            ? "rgba(99,102,241,0.1)"
                            : student.year === "2nd Year"
                              ? "rgba(16,185,129,0.1)"
                              : student.year === "3rd Year"
                                ? "rgba(245,158,11,0.1)"
                                : "rgba(236,72,153,0.1)",
                        color:
                          student.year === "1st Year"
                            ? "#6366f1"
                            : student.year === "2nd Year"
                              ? "#10b981"
                              : student.year === "3rd Year"
                                ? "#f59e0b"
                                : "#ec4899",
                      }}
                    >
                      {student.year}
                    </span>
                  </td>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          width: "60px",
                          height: "6px",
                          background: "var(--gray-light)",
                          borderRadius: "3px",
                        }}
                      >
                        <div
                          style={{
                            width: `${student.attendance}%`,
                            height: "100%",
                            borderRadius: "3px",
                            background:
                              student.attendance >= 90
                                ? "#10b981"
                                : student.attendance >= 75
                                  ? "#6366f1"
                                  : "#f59e0b",
                          }}
                        />
                      </div>
                      <span style={{ fontSize: "13px", fontWeight: "500" }}>
                        {student.attendance}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <span
                      style={{
                        fontWeight: "700",
                        color:
                          student.gpa >= 9
                            ? "#fbbf24"
                            : student.gpa >= 8
                              ? "#6366f1"
                              : "#10b981",
                      }}
                    >
                      {student.gpa}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${student.status === "active" ? "badge-success" : "badge-warning"}`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "4px" }}>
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
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="btn btn-ghost"
                        style={{ padding: "8px" }}
                        title="Message"
                      >
                        <MessageSquare size={16} />
                      </button>
                      <button
                        className="btn btn-ghost"
                        style={{ padding: "8px", color: "var(--danger)" }}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "20px",
          }}
        >
          <div style={{ fontSize: "13px", color: "var(--gray)" }}>
            Showing {filteredStudents.length} of {students.length} students
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              className="btn btn-secondary"
              style={{ padding: "8px 16px" }}
            >
              Previous
            </button>
            <button className="btn btn-primary" style={{ padding: "8px 16px" }}>
              Next
            </button>
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Students;
