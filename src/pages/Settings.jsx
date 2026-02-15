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
  Settings as SettingsIcon,
  Search,
  Bell,
  Menu,
  Moon,
  Sun,
  Bell as BellIcon,
  Lock,
  Globe,
  Shield,
  HelpCircle,
  Info,
  Camera,
  Save,
  User,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Eye,
  EyeOff,
  Key,
  Smartphone,
  Shield as ShieldIcon,
  Palette,
  BellRing,
  Volume2,
  Monitor,
  Keyboard,
  Mouse,
  Wifi,
  Database,
  Server,
  Cloud,
  RefreshCw,
  Trash2,
  Download,
  Upload,
  LogOut,
} from "lucide-react";
import AIChat from "../components/AIChat";

const Settings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [soundEffects, setSoundEffects] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@university.edu",
    phone: "+1 234 567 8901",
    department: "Computer Science",
    year: "3rd Year",
    rollNo: "CS2021001",
    address: "123 University Street, Campus City",
    bio: "Computer Science student passionate about AI and Machine Learning",
    dob: "2002-05-15",
    gender: "Male",
  });

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Attendance", path: "/attendance" },
    { icon: FileText, label: "Assignments", path: "/assignments" },
    { icon: Award, label: "Results", path: "/results" },
    { icon: Users, label: "Students", path: "/students" },
    { icon: UserCheck, label: "Faculty", path: "/faculty" },
    { icon: SettingsIcon, label: "Settings", path: "/settings", active: true },
  ];

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: BellRing },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "privacy", label: "Privacy", icon: Lock },
    { id: "devices", label: "Devices", icon: Smartphone },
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
            <input type="text" placeholder="Search settings..." />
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
            <h1 className="page-title">Settings</h1>
            <p className="page-subtitle">
              Manage your account settings and preferences
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr",
            gap: "24px",
          }}
        >
          {/* Tabs Sidebar */}
          <div
            className="settings-section"
            style={{ padding: "16px", height: "fit-content" }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 16px",
                  border: "none",
                  borderRadius: "8px",
                  background:
                    activeTab === tab.id
                      ? "rgba(99, 102, 241, 0.1)"
                      : "transparent",
                  color:
                    activeTab === tab.id ? "var(--primary)" : "var(--gray)",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: activeTab === tab.id ? "600" : "400",
                  marginBottom: "4px",
                  transition: "all 0.2s ease",
                }}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div>
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <>
                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <User size={20} />
                    Personal Information
                  </h3>

                  <div
                    style={{
                      display: "flex",
                      gap: "24px",
                      marginBottom: "24px",
                    }}
                  >
                    <div style={{ position: "relative" }}>
                      <div
                        className="profile-avatar-large"
                        style={{
                          width: "100px",
                          height: "100px",
                          fontSize: "32px",
                        }}
                      >
                        {profileData.firstName[0]}
                        {profileData.lastName[0]}
                        <button
                          className="profile-edit-btn"
                          style={{
                            width: "32px",
                            height: "32px",
                            bottom: "0",
                            right: "0",
                          }}
                        >
                          <Camera size={14} />
                        </button>
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "16px",
                        }}
                      >
                        <div className="form-group">
                          <label className="form-label">First Name</label>
                          <input
                            type="text"
                            className="form-input"
                            value={profileData.firstName}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                firstName: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Last Name</label>
                          <input
                            type="text"
                            className="form-input"
                            value={profileData.lastName}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                lastName: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Roll Number</label>
                        <input
                          type="text"
                          className="form-input"
                          value={profileData.rollNo}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              rollNo: e.target.value,
                            })
                          }
                          style={{ background: "rgba(99, 102, 241, 0.05)" }}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "16px",
                    }}
                  >
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-input"
                        value={profileData.email}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            email: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        value={profileData.phone}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            phone: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date of Birth</label>
                      <input
                        type="date"
                        className="form-input"
                        value={profileData.dob}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            dob: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Gender</label>
                      <select
                        className="form-select"
                        value={profileData.gender}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            gender: e.target.value,
                          })
                        }
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                        <option>Prefer not to say</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Department</label>
                      <input
                        type="text"
                        className="form-input"
                        value={profileData.department}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            department: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Year</label>
                      <input
                        type="text"
                        className="form-input"
                        value={profileData.year}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            year: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-input"
                      value={profileData.address}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          address: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Bio</label>
                    <textarea
                      className="form-input"
                      rows="3"
                      value={profileData.bio}
                      onChange={(e) =>
                        setProfileData({ ...profileData, bio: e.target.value })
                      }
                    ></textarea>
                  </div>

                  <button className="btn btn-primary">
                    <Save size={18} />
                    Save Changes
                  </button>
                </div>
              </>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <>
                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Lock size={20} />
                    Change Password
                  </h3>

                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        className="form-input"
                        placeholder="Enter current password"
                        style={{ paddingRight: "48px" }}
                      />
                      <button
                        onClick={() =>
                          setShowCurrentPassword(!showCurrentPassword)
                        }
                        style={{
                          position: "absolute",
                          right: "14px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "var(--gray)",
                        }}
                      >
                        {showCurrentPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={showNewPassword ? "text" : "password"}
                        className="form-input"
                        placeholder="Enter new password"
                        style={{ paddingRight: "48px" }}
                      />
                      <button
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        style={{
                          position: "absolute",
                          right: "14px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "var(--gray)",
                        }}
                      >
                        {showNewPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Confirm new password"
                    />
                  </div>

                  <button className="btn btn-primary">
                    <Key size={18} />
                    Update Password
                  </button>
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <ShieldIcon size={20} />
                    Two-Factor Authentication
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">
                        Enable Two-Factor Authentication
                      </div>
                      <div className="settings-description">
                        Add an extra layer of security to your account
                      </div>
                    </div>
                    <div
                      className={`toggle-switch ${twoFactor ? "active" : ""}`}
                      onClick={() => setTwoFactor(!twoFactor)}
                    ></div>
                  </div>

                  {twoFactor && (
                    <div
                      style={{
                        padding: "16px",
                        background: "rgba(99, 102, 241, 0.05)",
                        borderRadius: "8px",
                        marginTop: "16px",
                      }}
                    >
                      <p style={{ fontSize: "13px", marginBottom: "12px" }}>
                        Two-factor authentication is enabled. You'll be asked
                        for a verification code when signing in.
                      </p>
                      <button
                        className="btn btn-secondary"
                        style={{ padding: "8px 16px" }}
                      >
                        Configure 2FA
                      </button>
                    </div>
                  )}
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Smartphone size={20} />
                    Active Sessions
                  </h3>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        padding: "16px",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <Monitor size={24} color="var(--primary)" />
                        <div>
                          <div style={{ fontWeight: "500" }}>
                            Current Device
                          </div>
                          <div
                            style={{ fontSize: "12px", color: "var(--gray)" }}
                          >
                            Chrome on Windows - Last active now
                          </div>
                        </div>
                      </div>
                      <span className="badge badge-success">Active</span>
                    </div>

                    <div
                      style={{
                        padding: "16px",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <Smartphone size={24} color="var(--gray)" />
                        <div>
                          <div style={{ fontWeight: "500" }}>Mobile Device</div>
                          <div
                            style={{ fontSize: "12px", color: "var(--gray)" }}
                          >
                            iOS App - Last active 2 hours ago
                          </div>
                        </div>
                      </div>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--danger)",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          fontSize: "13px",
                        }}
                      >
                        <LogOut size={14} />
                        Revoke
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <>
                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <BellRing size={20} />
                    Push Notifications
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Enable Notifications</div>
                      <div className="settings-description">
                        Receive push notifications on your device
                      </div>
                    </div>
                    <div
                      className={`toggle-switch ${notifications ? "active" : ""}`}
                      onClick={() => setNotifications(!notifications)}
                    ></div>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Assignment Reminders</div>
                      <div className="settings-description">
                        Get notified about upcoming deadlines
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Grade Updates</div>
                      <div className="settings-description">
                        Get notified when grades are posted
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Attendance Alerts</div>
                      <div className="settings-description">
                        Get notified about attendance status
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Mail size={20} />
                    Email Notifications
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Email Updates</div>
                      <div className="settings-description">
                        Receive email about updates and news
                      </div>
                    </div>
                    <div
                      className={`toggle-switch ${emailUpdates ? "active" : ""}`}
                      onClick={() => setEmailUpdates(!emailUpdates)}
                    ></div>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Weekly Digest</div>
                      <div className="settings-description">
                        Receive weekly summary of activity
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Volume2 size={20} />
                    Sound Settings
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Sound Effects</div>
                      <div className="settings-description">
                        Play sounds for notifications
                      </div>
                    </div>
                    <div
                      className={`toggle-switch ${soundEffects ? "active" : ""}`}
                      onClick={() => setSoundEffects(!soundEffects)}
                    ></div>
                  </div>
                </div>
              </>
            )}

            {/* Appearance Tab */}
            {activeTab === "appearance" && (
              <>
                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Palette size={20} />
                    Theme
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Dark Mode</div>
                      <div className="settings-description">
                        Switch between light and dark themes
                      </div>
                    </div>
                    <div
                      className={`toggle-switch ${darkMode ? "active" : ""}`}
                      onClick={() => setDarkMode(!darkMode)}
                    ></div>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Compact Mode</div>
                      <div className="settings-description">
                        Use smaller spacing and font sizes
                      </div>
                    </div>
                    <div
                      className={`toggle-switch ${compactMode ? "active" : ""}`}
                      onClick={() => setCompactMode(!compactMode)}
                    ></div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Globe size={20} />
                    Language & Region
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Language</div>
                      <div className="settings-description">
                        Choose your preferred language
                      </div>
                    </div>
                    <select className="form-select" style={{ width: "150px" }}>
                      <option>English (US)</option>
                      <option>English (UK)</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Timezone</div>
                      <div className="settings-description">
                        Set your local timezone
                      </div>
                    </div>
                    <select className="form-select" style={{ width: "200px" }}>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC-6 (Central Time)</option>
                      <option>UTC-7 (Mountain Time)</option>
                      <option>UTC-8 (Pacific Time)</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {/* Privacy Tab */}
            {activeTab === "privacy" && (
              <>
                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Lock size={20} />
                    Privacy Settings
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Profile Visibility</div>
                      <div className="settings-description">
                        Who can see your profile
                      </div>
                    </div>
                    <select className="form-select" style={{ width: "150px" }}>
                      <option>Everyone</option>
                      <option>Friends Only</option>
                      <option>Only Me</option>
                    </select>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Show Online Status</div>
                      <div className="settings-description">
                        Let others see when you're online
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Show Activity Status</div>
                      <div className="settings-description">
                        Let others see your activity
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Database size={20} />
                    Data & Storage
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Download Your Data</div>
                      <div className="settings-description">
                        Get a copy of all your data
                      </div>
                    </div>
                    <button className="btn btn-secondary">
                      <Download size={16} />
                      Request Download
                    </button>
                  </div>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Clear Cache</div>
                      <div className="settings-description">
                        Free up storage space
                      </div>
                    </div>
                    <button className="btn btn-secondary">
                      <Trash2 size={16} />
                      Clear Cache
                    </button>
                  </div>
                </div>

                <div
                  className="settings-section"
                  style={{ borderColor: "var(--danger)" }}
                >
                  <h3
                    className="settings-section-title"
                    style={{ color: "var(--danger)" }}
                  >
                    <LogOut size={20} />
                    Danger Zone
                  </h3>

                  <div
                    className="settings-row"
                    style={{ borderBottom: "none" }}
                  >
                    <div>
                      <div className="settings-label">Delete Account</div>
                      <div className="settings-description">
                        Permanently delete your account and data
                      </div>
                    </div>
                    <button
                      className="btn"
                      style={{ background: "var(--danger)", color: "white" }}
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Devices Tab */}
            {activeTab === "devices" && (
              <>
                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Monitor size={20} />
                    Connected Devices
                  </h3>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        padding: "16px",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <Monitor size={24} color="var(--primary)" />
                        <div>
                          <div style={{ fontWeight: "500" }}>Windows PC</div>
                          <div
                            style={{ fontSize: "12px", color: "var(--gray)" }}
                          >
                            Chrome - Last active now
                          </div>
                        </div>
                      </div>
                      <span className="badge badge-success">Current</span>
                    </div>

                    <div
                      style={{
                        padding: "16px",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <Smartphone size={24} color="var(--gray)" />
                        <div>
                          <div style={{ fontWeight: "500" }}>iPhone 14 Pro</div>
                          <div
                            style={{ fontSize: "12px", color: "var(--gray)" }}
                          >
                            iOS App - Last active 2 hours ago
                          </div>
                        </div>
                      </div>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--danger)",
                          cursor: "pointer",
                          fontSize: "13px",
                        }}
                      >
                        Remove
                      </button>
                    </div>

                    <div
                      style={{
                        padding: "16px",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <Monitor size={24} color="var(--gray)" />
                        <div>
                          <div style={{ fontWeight: "500" }}>MacBook Pro</div>
                          <div
                            style={{ fontSize: "12px", color: "var(--gray)" }}
                          >
                            Safari - Last active yesterday
                          </div>
                        </div>
                      </div>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--danger)",
                          cursor: "pointer",
                          fontSize: "13px",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3 className="settings-section-title">
                    <Wifi size={20} />
                    Network
                  </h3>

                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Remember This Device</div>
                      <div className="settings-description">
                        Stay signed in on this device
                      </div>
                    </div>
                    <div className={`toggle-switch active`}></div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  );
};

export default Settings;
