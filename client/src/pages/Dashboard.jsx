
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import {
  BookOpen,
  CalendarCheck,
  ClipboardList,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const [data, setData] = useState(null);

  // Fetch dashboard data
  useEffect(() => {
    api
      .get("/dashboard")
      .then((response) => {
        setData(response.data);
      })
      .catch(() => {
        setData({});
      });
  }, []);

  // Dashboard statistics cards
  const cards = [
    ["Subjects", data?.subjects ?? "—", BookOpen],
    [
      "Attendance",
      `${data?.attendancePercentage ?? 0}%`,
      CalendarCheck,
    ],
    [
      "Pending assignments",
      data?.pendingAssignments ?? "—",
      ClipboardList,
    ],
    [
      "Completed assignments",
      data?.completedAssignments ?? "—",
      CheckCircle2,
    ],
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <div>
          <p className="eyebrow light">
            YOUR STUDENT OVERVIEW
          </p>

          <h1>
            Good to see you, {user?.name?.split(" ")[0]} 👋
          </h1>

          <p>
            Make today count. Your academic journey, all in one place.
          </p>
        </div>

        <div className="hero-mark">✦</div>
      </div>

      {/* Statistics Cards */}
      <div className="stats">
        {cards.map(([label, value, Icon]) => (
          <div className="stat-card" key={label}>
            <div className="stat-top">
              <span>{label}</span>
              <Icon size={19} />
            </div>

            <strong>{value}</strong>

            <small>Live from your workspace</small>
          </div>
        ))}
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">

        {/* Attendance Snapshot */}
        <div className="panel">
          <div className="panel-title">
            <h3>Attendance snapshot</h3>
            <ArrowUpRight size={18} />
          </div>

          <div className="big-number">
            {data?.attendancePercentage ?? 0}
            <small>%</small>
          </div>

          {/* Attendance Progress Bar */}
          <div className="progress">
            <span
              style={{
                width: `${Math.min(
                  100,
                  data?.attendancePercentage || 0
                )}%`,
              }}
            />
          </div>

          <p className="muted">
            {data?.presentClasses ?? 0} present out of{" "}
            {data?.totalClasses ?? 0} recorded classes
          </p>

          {/* Attendance Warning */}
          {(data?.attendancePercentage ?? 100) < 75 && (
            <p className="warning">
              Your attendance is below 75%. Review your
              subject-wise attendance.
            </p>
          )}
        </div>

        {/* AI Study Companion */}
        <div className="panel tip">
          <div className="ai-icon">✦</div>

          <h3>Your AI study companion</h3>

          <p>
            Generate a personalized timetable, ask academic
            questions, and turn your notes into revision material.
          </p>

          <a href="/ai">Explore AI tools →</a>
        </div>
      </div>

      {/* Welcome Panel */}
      <div className="panel welcome-panel">
        <h3>Start building your study workspace</h3>

        <p className="muted">
          Add your subjects first, then record attendance and
          organize assignments. Your dashboard updates automatically.
        </p>
      </div>
    </>
  );
}
