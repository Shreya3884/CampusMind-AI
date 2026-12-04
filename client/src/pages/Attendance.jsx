
import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function Attendance() {
  const [subjects, setSubjects] = useState([]);
  const [rows, setRows] = useState([]);

  const [form, setForm] = useState({
    status: "present",
    date: new Date().toISOString().slice(0, 10),
  });

  // Load subjects and attendance records
  const load = () =>
    Promise.all([
      api.get("/subjects"),
      api.get("/attendance"),
    ]).then(([subjectsResponse, attendanceResponse]) => {
      setSubjects(subjectsResponse.data);
      setRows(attendanceResponse.data);
    });

  useEffect(() => {
    load().catch(() => {});
  }, []);

  // Handle attendance form submission
  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/attendance", form);

      toast.success("Attendance recorded");

      load();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not save. Check duplicate session/date."
      );
    }
  };

  return (
    <>
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACADEMIC TRACKER</p>
          <h1>Attendance</h1>
          <p className="muted">
            Record each class and monitor your attendance.
          </p>
        </div>
      </div>

      {/* Mark Attendance Form */}
      <form
        className="panel form-grid"
        onSubmit={submit}
      >
        <h3 className="full">Mark attendance</h3>

        {/* Subject Selection */}
        <label>
          Subject

          <select
            required
            value={form.subject || ""}
            onChange={(e) =>
              setForm({
                ...form,
                subject: e.target.value,
              })
            }
          >
            <option value="">Choose subject</option>

            {subjects.map((subject) => (
              <option
                key={subject._id}
                value={subject._id}
              >
                {subject.name}
              </option>
            ))}
          </select>
        </label>

        {/* Attendance Date */}
        <label>
          Date

          <input
            type="date"
            required
            value={form.date}
            onChange={(e) =>
              setForm({
                ...form,
                date: e.target.value,
              })
            }
          />
        </label>

        {/* Attendance Status */}
        <label>
          Status

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value,
              })
            }
          >
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>
        </label>

        {/* Optional Session Identifier */}
        <label>
          Session identifier (optional)

          <input
            placeholder="e.g. Lecture 1"
            value={form.session || ""}
            onChange={(e) =>
              setForm({
                ...form,
                session: e.target.value,
              })
            }
          />
        </label>

        {/* Submit Button */}
        <button className="btn full">
          Save attendance
        </button>
      </form>

      {/* Attendance History */}
      <div className="panel table-wrap">
        <h3>Attendance history</h3>

        {rows.length ? (
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((record) => (
                <tr key={record._id}>
                  <td>
                    {record.subject?.name || "Subject"}
                  </td>

                  <td>
                    {new Date(record.date).toLocaleDateString()}
                  </td>

                  <td>
                    <span
                      className={
                        record.status === "present"
                          ? "pill green"
                          : "pill red"
                      }
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty">
            No attendance records yet.
          </p>
        )}
      </div>
    </>
  );
}
