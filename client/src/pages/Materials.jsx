
import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function Materials() {
  const [items, setItems] = useState([]);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState("");

  // Load uploaded study materials
  const load = () =>
    api.get("/ai/materials").then((response) => {
      setItems(response.data);
    });

  useEffect(() => {
    load().catch(() => {});
  }, []);

  // Upload PDF
  const upload = async (e) => {
    e.preventDefault();

    if (!file) return;

    const data = new FormData();

    data.append("pdf", file);
    data.append("title", file.name);

    setBusy(true);

    try {
      await api.post("/ai/materials", data);

      toast.success("PDF uploaded and text extracted");

      setFile(null);

      load();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Upload failed"
      );
    } finally {
      setBusy(false);
    }
  };

  // Generate AI summary
  const summarize = async (id) => {
    setBusy(true);

    try {
      const response = await api.post(
        `/ai/materials/${id}/summarize`
      );

      setSummary(response.data.summary);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Summary failed"
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR KNOWLEDGE LIBRARY</p>

          <h1>Study materials</h1>

          <p className="muted">
            Upload notes and turn them into revision summaries.
          </p>
        </div>
      </div>

      {/* PDF Upload Section */}
      <form
        className="panel upload-box"
        onSubmit={upload}
      >
        <h3>Upload a PDF</h3>

        <input
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          className="btn"
          disabled={!file || busy}
        >
          {busy ? "Working…" : "Upload PDF"}
        </button>

        <small>PDF only · maximum 8 MB</small>
      </form>

      {/* Uploaded Documents */}
      <div className="panel">
        <h3>Your documents</h3>

        {items.length ? (
          items.map((material) => (
            <div
              className="material-row"
              key={material._id}
            >
              <div>
                <b>{material.title}</b>
                <small>{material.originalName}</small>
              </div>

              <button
                className="btn secondary"
                disabled={busy}
                onClick={() => summarize(material._id)}
              >
                Generate summary
              </button>
            </div>
          ))
        ) : (
          <p className="empty">
            No study materials uploaded yet.
          </p>
        )}
      </div>

      {/* AI Summary Result */}
      {summary && (
        <div className="panel result">
          <h3>AI summary</h3>

          <p className="prewrap">{summary}</p>
        </div>
      )}
    </>
  );
}
