import React, { useState, useEffect } from "react";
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
  Clock,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  Star,
  Heart,
  MessageSquare,
  Share2,
  MoreHorizontal,
  ChevronRight,
  BookMarked,
  Target,
  Zap,
  Crown,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import AIChat from "../components/AIChat";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hour = currentTime.getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, [currentTime]);

  const stats = [
    {
      label: "Total Students",
      value: "1,234",
      trend: "+12%",
      trendUp: true,
      icon: Users,
      color: "blue",
      description: "Active enrolled students",
    },
    {
      label: "Attendance %",
      value: "94.5%",
      trend: "+2.3%",
      trendUp: true,
      icon: UserCheck,
      color: "green",
      description: "Average attendance rate",
    },
    {
      label: "Pending Assignments",
      value: "8",
      trend: "-3",
      trendUp: true,
      icon: FileText,
      color: "orange",
      description: "Assignments due this week",
    },
    {
      label: "Performance Score",
      value: "87.2",
      trend: "+5.1%",
      trendUp: true,
      icon: Award,
      color: "pink",
      description: "Average GPA this semester",
    },
  ];

  const performanceData = [
    { month: "Jan", score: 75, rank: 45 },
    { month: "Feb", score: 78, rank: 38 },
    { month: "Mar", score: 82, rank: 30 },
    { month: "Apr", score: 79, rank: 35 },
    { month: "May", score: 85, rank: 22 },
    { month: "Jun", score: 87, rank: 18 },
  ];

  const attendanceData = [
    { name: "Present", value: 85, color: "#10b981" },
    { name: "Absent", value: 10, color: "#ef4444" },
    { name: "Leave", value: 5, color: "#f59e0b" },
  ];

  const activities = [
    {
      title: "New assignment uploaded: Database Management",
      time: "2 hours ago",
      icon: FileText,
      color: "blue",
      user: "Prof. Robert Smith",
    },
    {
      title: "Attendance marked for today's classes",
      time: "4 hours ago",
      icon: CheckCircle,
      color: "green",
      user: "System",
    },
    {
      title: "Exam schedule updated for Final Semester",
      time: "1 day ago",
      icon: Calendar,
      color: "orange",
      user: "Admin Office",
    },
    {
      title: "New announcement from Computer Science Dept",
      time: "2 days ago",
      icon: AlertCircle,
      color: "pink",
      user: "CS Department",
    },
    {
      title: 'Your assignment "React Portfolio" graded - A',
      time: "3 days ago",
      icon: Award,
      color: "green",
      user: "Prof. Sarah Johnson",
    },
  ];

  const upcomingEvents = [
    {
      title: "Database Management Exam",
      date: "Tomorrow, 9:00 AM",
      type: "exam",
    },
    {
      title: "Web Dev Project Submission",
      date: "Jan 18, 11:59 PM",
      type: "assignment",
    },
    {
      title: "Guest Lecture: AI Trends",
      date: "Jan 20, 2:00 PM",
      type: "event",
    },
  ];

  const quickLinks = [
    { icon: BookOpen, label: "My Courses", color: "#6366f1", count: 6 },
    { icon: FileText, label: "Assignments", color: "#f59e0b", count: 8 },
    { icon: Calendar, label: "Schedule", color: "#10b981", count: 0 },
    { icon: MessageSquare, label: "Messages", color: "#ec4899", count: 3 },
  ];

  const navItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: "/dashboard",
      active: true,
    },
    { icon: Calendar, label: "Attendance", path: "/attendance" },
    { icon: FileText, label: "Assignments", path: "/assignments" },
    { icon: Award, label: "Results", path: "/results" },
    { icon: Users, label: "Students", path: "/students" },
    { icon: UserCheck, label: "Faculty", path: "/faculty" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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

        {/* User info in sidebar */}
        <div
          style={{
            marginTop: "auto",
            padding: "16px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "12px",
            border: "1px solid var(--glass-border)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "12px",
            }}
          >
            <div
              className="user-avatar"
              style={{ width: "44px", height: "44px", fontSize: "16px" }}
            >
              JD
            </div>
            <div>
              <div
                style={{
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "var(--dark)",
                }}
              >
                John Doe
              </div>
              <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                Computer Science
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <div
              style={{
                flex: 1,
                textAlign: "center",
                padding: "8px",
                background: "rgba(99, 102, 241, 0.1)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            >
              <div style={{ fontWeight: "700", color: "var(--primary)" }}>
                8.7
              </div>
              <div style={{ fontSize: "10px", color: "var(--gray)" }}>GPA</div>
            </div>
            <div
              style={{
                flex: 1,
                textAlign: "center",
                padding: "8px",
                background: "rgba(16, 185, 129, 0.1)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            >
              <div style={{ fontWeight: "700", color: "var(--success)" }}>
                94%
              </div>
              <div style={{ fontSize: "10px", color: "var(--gray)" }}>
                Attendance
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navbar */}
        <div className="top-navbar">
          <div className="search-bar">
            <Search size={18} color="var(--gray)" />
            <input
              type="text"
              placeholder="Search courses, assignments, faculty..."
            />
          </div>

          <div className="navbar-actions">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "8px",
                fontSize: "13px",
                color: "var(--gray)",
              }}
            >
              <Calendar size={16} />
              <span>{formatDate(currentTime)}</span>
            </div>
            <button
              className="nav-icon-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu size={20} />
            </button>
            <button className="nav-icon-btn">
              <Bell size={20} />
              <span className="badge">5</span>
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

        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-content">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "8px",
              }}
            >
              <span style={{ fontSize: "32px" }}>👋</span>
              <h1 className="welcome-title">{greeting}, John!</h1>
            </div>
            <p
              className="welcome-subtitle"
              style={{ fontSize: "16px", maxWidth: "600px" }}
            >
              You have <strong>3 assignments</strong> due this week and your
              attendance is <strong>excellent</strong> at 94.5%. Keep up the
              great work!
            </p>
          </div>
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "20px",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 16px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            >
              <Target size={16} />
              <span>Rank: #18 in Class</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 16px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            >
              <Crown size={16} />
              <span>Top 5% This Month</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          {quickLinks.map((link, index) => (
            <div
              key={index}
              className="info-card"
              style={{
                cursor: "pointer",
                border: "1px solid var(--glass-border)",
                background: "rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: `${link.color}20`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "12px",
                }}
              >
                <link.icon size={24} color={link.color} />
              </div>
              <div style={{ fontWeight: "600", marginBottom: "4px" }}>
                {link.label}
              </div>
              <div style={{ fontSize: "13px", color: "var(--gray)" }}>
                {link.count > 0 ? `${link.count} items` : "View all"}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-card-header">
                <div className={`stat-icon ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className={`stat-trend ${stat.trendUp ? "up" : "down"}`}>
                  {stat.trendUp ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  <span>{stat.trend}</span>
                </div>
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--gray)",
                  marginTop: "4px",
                }}
              >
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
            marginBottom: "24px",
          }}
        >
          {/* Charts */}
          <div
            style={{
              display: "grid",
              gridTemplateRows: "1fr 1fr",
              gap: "20px",
            }}
          >
            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">Performance Trend</h3>
                <select
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    border: "1px solid var(--glass-border)",
                    background: "rgba(255,255,255,0.1)",
                    fontSize: "12px",
                  }}
                >
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                  <option>All Time</option>
                </select>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(0,0,0,0.1)"
                    />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} domain={[60, 100]} />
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
                      dataKey="score"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ fill: "#6366f1", strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8 }}
                      name="Score"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">Attendance Overview</h3>
                <div style={{ fontSize: "12px", color: "var(--gray)" }}>
                  This Semester
                </div>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={attendanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {attendanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "24px",
                    marginTop: "-20px",
                  }}
                >
                  {attendanceData.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "12px",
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
                      <span>
                        {item.name}: {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {/* Upcoming Events */}
            <div className="activity-card">
              <div className="chart-header">
                <h3 className="chart-title">Upcoming Events</h3>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--primary)",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  View All
                </button>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {upcomingEvents.map((event, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "12px",
                      background:
                        event.type === "exam"
                          ? "rgba(239, 68, 68, 0.1)"
                          : event.type === "assignment"
                            ? "rgba(245, 158, 11, 0.1)"
                            : "rgba(99, 102, 241, 0.1)",
                      borderRadius: "8px",
                      borderLeft: `3px solid ${
                        event.type === "exam"
                          ? "#ef4444"
                          : event.type === "assignment"
                            ? "#f59e0b"
                            : "#6366f1"
                      }`,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: "500",
                        fontSize: "13px",
                        marginBottom: "4px",
                      }}
                    >
                      {event.title}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--gray)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <Clock size={12} />
                      {event.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="activity-card">
              <div className="chart-header">
                <h3 className="chart-title">Recent Achievements</h3>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Star size={20} color="white" fill="white" />
                  </div>
                  <div>
                    <div style={{ fontWeight: "500", fontSize: "13px" }}>
                      Perfect Attendance
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--gray)" }}>
                      3 weeks streak
                    </div>
                  </div>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #10b981, #059669)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Award size={20} color="white" />
                  </div>
                  <div>
                    <div style={{ fontWeight: "500", fontSize: "13px" }}>
                      Assignment Excellence
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--gray)" }}>
                      5 assignments submitted early
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="activity-card">
          <div className="chart-header">
            <h3 className="chart-title">Recent Activity</h3>
            <button
              style={{
                background: "none",
                border: "none",
                color: "var(--primary)",
                fontSize: "12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="activity-list">
            {activities.map((activity, index) => (
              <div key={index} className="activity-item">
                <div
                  className="activity-icon"
                  style={{
                    background:
                      activity.color === "blue"
                        ? "rgba(99, 102, 241, 0.2)"
                        : activity.color === "green"
                          ? "rgba(16, 185, 129, 0.2)"
                          : activity.color === "orange"
                            ? "rgba(245, 158, 11, 0.2)"
                            : "rgba(236, 72, 153, 0.2)",
                    color:
                      activity.color === "blue"
                        ? "#6366f1"
                        : activity.color === "green"
                          ? "#10b981"
                          : activity.color === "orange"
                            ? "#f59e0b"
                            : "#ec4899",
                  }}
                >
                  <activity.icon size={20} />
                </div>
                <div className="activity-content">
                  <div className="activity-title">{activity.title}</div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginTop: "4px",
                    }}
                  >
                    <span className="activity-time">{activity.time}</span>
                    <span style={{ color: "var(--gray)" }}>•</span>
                    <span style={{ fontSize: "12px", color: "var(--gray)" }}>
                      {activity.user}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--gray)",
                    }}
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--gray)",
                    }}
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Dashboard;
