
import { useEffect, useState } from "react";
import api from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Analytics() {
  const [data, setData] = useState([]);

  // Fetch attendance summary
  useEffect(() => {
    api
      .get("/attendance/summary")
      .then((response) => {
        setData(response.data);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">MEASURE YOUR PROGRESS</p>
          <h1>Analytics</h1>
          <p className="muted">
            A subject-wise view of your attendance.
          </p>
        </div>
      </div>

      {/* Attendance Chart */}
      <div className="panel chart-panel">
        <h3>Attendance by subject</h3>

        {data.length ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="subject" />

              <YAxis domain={[0, 100]} />

              <Tooltip />

              <Bar
                dataKey="percentage"
                fill="#6258e8"
                radius={[7, 7, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="empty">
            Add subjects and attendance records to see analytics.
          </p>
        )}
      </div>

      {/* Subject Breakdown Table */}
      <div className="panel table-wrap">
        <h3>Subject breakdown</h3>

        {data.length ? (
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Present</th>
                <th>Total</th>
                <th>Attendance</th>
                <th>Target</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>{item.subject}</td>
                  <td>{item.present}</td>
                  <td>{item.total}</td>
                  <td>{item.percentage}%</td>
                  <td>{item.target}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty">
            No attendance data available.
          </p>
        )}
      </div>
    </>
  );
}
