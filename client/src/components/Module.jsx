
import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function Module({
  title,
  endpoint,
  fields,
  columns,
}) {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);

  // Fetch records from backend
  const load = () => {
    return api
      .get(endpoint)
      .then((response) => {
        setRows(response.data);
      })
      .catch((error) => {
        toast.error(
          error.response?.data?.message ||
            "Could not load records"
        );
      });
  };

  // Load records when endpoint changes
  useEffect(() => {
    load();
  }, [endpoint]);

  // Handle form submission
  const submit = async (e) => {
    e.preventDefault();

    setBusy(true);

    try {
      await api.post(endpoint, form);

      setForm({});

      toast.success("Saved successfully");

      load();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Save failed"
      );
    } finally {
      setBusy(false);
    }
  };

  // Delete record
  const del = async (id) => {
    if (!confirm("Delete this record?")) return;

    try {
      await api.delete(`${endpoint}/${id}`);

      load();

      toast.success("Deleted");
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <>
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>

          <h1>{title}</h1>

          <p className="muted">
            Create and manage your academic records.
          </p>
        </div>
      </div>

      {/* Add New Record Form */}
      <form
        className="panel form-grid"
        onSubmit={submit}
      >
        <h3 className="full">
          Add new {title.toLowerCase().replace(/s$/, "")}
        </h3>

        {/* Dynamic Form Fields */}
        {fields.map((field) => (
          <label key={field.name}>
            {field.label}

            {field.type === "select" ? (
              <select
                required={field.required !== false}
                value={form[field.name] || field.options[0]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [field.name]: e.target.value,
                  })
                }
              >
                {field.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                required={field.required !== false}
                type={field.type || "text"}
                placeholder={field.placeholder || field.label}
                value={form[field.name] || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [field.name]: e.target.value,
                  })
                }
              />
            )}
          </label>
        ))}

        {/* Submit Button */}
        <button
          className="btn full"
          disabled={busy}
        >
          {busy ? "Saving…" : "＋ Add record"}
        </button>
      </form>

      {/* Records Table */}
      <div className="panel table-wrap">
        <h3>
          All records{" "}
          <span className="count">{rows.length}</span>
        </h3>

        {rows.length === 0 ? (
          <p className="empty">
            Nothing here yet. Add your first record above.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key}>
                    {column.label}
                  </th>
                ))}

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr key={row._id}>
                  {/* Dynamic Table Columns */}
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.render
                        ? column.render(row)
                        : String(row[column.key] ?? "—")}
                    </td>
                  ))}

                  {/* Delete Action */}
                  <td>
                    <button
                      className="text-danger"
                      onClick={() => del(row._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
