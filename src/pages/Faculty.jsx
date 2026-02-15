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
  Mail,
  Phone,
  Trash2,
  Edit,
  BookOpen,
  MessageSquare,
  Filter,
  Grid,
  List,
  ChevronRight,
  MapPin,
  CalendarDays,
  Clock,
  Users2,
  GraduationCap as GradCap,
  FileCheck,
  MoreHorizontal,
  UserPlus,
  Upload,
  Star,
  Award as AwardIcon,
  BookMarked,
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

const Faculty = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("table");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const faculty = [
    {
      id: 1,
      name: "Dr. Robert Smith",
      email: "robert@university.edu",
      phone: "+1 234 567 8901",
      department: "Computer Science",
      designation: "Professor",
      subjects: ["Data Structures", "Algorithms"],
      status: "active",
      experience: "15 years",
      students: 450,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Dr. Sarah Johnson",
      email: "sarah@university.edu",
      phone: "+1 234 567 8902",
      department: "Computer Science",
      designation: "Associate Professor",
      subjects: ["Database Management", "SQL"],
      status: "active",
      experience: "10 years",
      students: 380,
      rating: 4.9,
    },
    {
      id: 3,
      name: "Prof. Michael Brown",
      email: "michael@university.edu",
      phone: "+1 234 567 8903",
      department: "Information Technology",
      designation: "Professor",
      subjects: ["Web Development", "React"],
      status: "active",
      experience: "12 years",
      students: 320,
      rating: 4.7,
    },
    {
      id: 4,
      name: "Dr. Emily Davis",
      email: "emily@university.edu",
      phone: "+1 234 567 8904",
      department: "Computer Science",
      designation: "Assistant Professor",
      subjects: ["Machine Learning", "AI"],
      status: "active",
      experience: "5 years",
      students: 280,
      rating: 4.6,
    },
    {
      id: 5,
      name: "Prof. David Wilson",
      email: "david@university.edu",
      phone: "+1 234 567 8905",
      department: "Software Engineering",
      designation: "Professor",
      subjects: ["Software Engineering", "Testing"],
      status: "on-leave",
      experience: "18 years",
      students: 0,
      rating: 4.5,
    },
    {
      id: 6,
      name: "Dr. Lisa Anderson",
      email: "lisa@university.edu",
      phone: "+1 234 567 8906",
      department: "Computer Science",
      designation: "Associate Professor",
      subjects: ["Computer Networks", "Security"],
      status: "active",
      experience: "8 years",
      students: 290,
      rating: 4.8,
    },
  ];

  const departmentData = [
    { name: "Computer Science", count: 45, color: "#6366f1" },
    { name: "Information Technology", count: 20, color: "#10b981" },
    { name: "Software Engineering", count: 15, color: "#f59e0b" },
    { name: "Data Science", count: 10, color: "#ec4899" },
  ];

  const experienceData = [
    { range: "0-3 yrs", count: 15 },
    { range: "4-7 yrs", count: 25 },
    { range: "8-12 yrs", count: 30 },
    { range: "13+ yrs", count: 20 },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Attendance", path: "/attendance" },
    { icon: FileText, label: "Assignments", path: "/assignments" },
    { icon: Award, label: "Results", path: "/results" },
    { icon: Users, label: "Students", path: "/students" },
    { icon: UserCheck, label: "Faculty", path: "/faculty", active: true },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const filteredFaculty = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.department.toLowerCase().includes(searchTerm.toLowerCase()),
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
              placeholder="Search faculty by name, department..."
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
            <h1 className="page-title">Manage Faculty</h1>
            <p className="page-subtitle">
              View and manage faculty members, track their performance
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn btn-secondary">
              <Upload size={16} />
              Import
            </button>
            <button className="btn btn-primary">
              <UserPlus size={16} />
              Add Faculty
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid" style={{ marginBottom: "24px" }}>
          <div className="stat-card">
            <div className="stat-icon blue">
              <UserCheck size={24} />
            </div>
            <div className="stat-value">85</div>
            <div className="stat-label">Total Faculty</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--success)",
                marginTop: "4px",
              }}
            >
              +5 this year
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">
              <BookOpen size={24} />
            </div>
            <div className="stat-value">78</div>
            <div className="stat-label">Active</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              92% of total
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange">
              <CalendarDays size={24} />
            </div>
            <div className="stat-value">7</div>
            <div className="stat-label">On Leave</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              Sabbatical / Medical
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pink">
              <BookMarked size={24} />
            </div>
            <div className="stat-value">156</div>
            <div className="stat-label">Subjects</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--gray)",
                marginTop: "4px",
              }}
            >
              Across all departments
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
              <h3 className="chart-title">Faculty by Department</h3>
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
                      dataKey="count"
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
                    <span style={{ minWidth: "120px" }}>{item.name}</span>
                    <span style={{ fontWeight: "600" }}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Distribution */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Faculty by Experience</h3>
            </div>
            <div style={{ height: "140px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={experienceData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(0,0,0,0.1)"
                  />
                  <XAxis dataKey="range" stroke="#64748b" fontSize={11} />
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

        {/* Filters */}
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
              style={{ width: "180px" }}
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="all">All Departments</option>
              <option value="cs">Computer Science</option>
              <option value="it">Information Technology</option>
              <option value="se">Software Engineering</option>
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

        {/* Faculty Table */}
        <div className="chart-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Faculty Member</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Subjects</th>
                <th>Experience</th>
                <th>Students</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFaculty.map((member) => (
                <tr key={member.id}>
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
                            member.rating >= 4.8
                              ? "linear-gradient(135deg, #fbbf24, #f59e0b)"
                              : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        }}
                      >
                        {member.name
                          .split(" ")
                          .slice(1)
                          .map((n) => n[0])
                          .join("")}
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
                          {member.name}
                          {member.rating >= 4.8 && (
                            <Star size={14} fill="#fbbf24" color="#fbbf24" />
                          )}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                          {member.email}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "var(--gray)",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Phone size={10} />
                          {member.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      style={{
                        padding: "4px 10px",
                        background: "rgba(99,102,241,0.1)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "var(--primary)",
                      }}
                    >
                      {member.designation}
                    </span>
                  </td>
                  <td>{member.department}</td>
                  <td>
                    <div
                      style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}
                    >
                      {member.subjects.map((sub, i) => (
                        <span
                          key={i}
                          className="badge badge-info"
                          style={{ fontSize: "10px", padding: "2px 8px" }}
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ fontSize: "13px" }}>{member.experience}</td>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <Users2 size={14} color="var(--gray)" />
                      <span>{member.students}</span>
                    </div>
                  </td>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Star size={14} fill="#fbbf24" color="#fbbf24" />
                      <span style={{ fontWeight: "600" }}>{member.rating}</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${member.status === "active" ? "badge-success" : "badge-warning"}`}
                    >
                      {member.status === "active" ? "Active" : "On Leave"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "4px" }}>
                      <button
                        className="btn btn-ghost"
                        style={{ padding: "8px" }}
                        title="View Details"
                      >
                        <ChevronRight size={16} />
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

        {/* Performance Summary */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginTop: "24px",
          }}
        >
          <div
            className="stat-card"
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              color: "white",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <AwardIcon size={24} />
              <span style={{ fontWeight: "600" }}>Top Rated</span>
            </div>
            <div
              style={{ fontSize: "28px", fontWeight: "700", marginTop: "12px" }}
            >
              4.8
            </div>
            <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "4px" }}>
              Average Faculty Rating
            </div>
          </div>
          <div
            className="stat-card"
            style={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "white",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <GradCap size={24} />
              <span style={{ fontWeight: "600" }}>Experience</span>
            </div>
            <div
              style={{ fontSize: "28px", fontWeight: "700", marginTop: "12px" }}
            >
              12 yrs
            </div>
            <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "4px" }}>
              Average Experience
            </div>
          </div>
          <div
            className="stat-card"
            style={{
              background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
              color: "white",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Users2 size={24} />
              <span style={{ fontWeight: "600" }}>Coverage</span>
            </div>
            <div
              style={{ fontSize: "28px", fontWeight: "700", marginTop: "12px" }}
            >
              1,720
            </div>
            <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "4px" }}>
              Total Students
            </div>
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Faculty;
