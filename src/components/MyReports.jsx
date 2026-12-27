import { useEffect, useState } from "react";
import { apiGet } from "../api/client";
import { useAuth } from "../context/AuthContext";

const STATUS_INFO = {
  pending: {
    label: "Waiting for review",
    className: "bg-yellow-100 text-yellow-800",
  },
  approved: {
    label: "Approved and public",
    className: "bg-green-100 text-green-800",
  },
  rejected: {
    label: "Not published",
    className: "bg-gray-100 text-gray-600",
  },
};

function MyReports({ refreshKey }) {
  const { logout } = useAuth();
  const [reports, setReports] = useState(null); // null means still loading
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { ok, status, data } = await apiGet("/reports/mine");
        if (cancelled) return;
        if (ok) {
          setReports(data);
          setError("");
        } else if (status === 401 || status === 422) {
          logout();
        } else {
          setError("Could not load your reports.");
        }
      } catch {
        if (!cancelled) {
          setError("Could not reach the server. Is the backend running?");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [refreshKey, logout]);

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold text-gray-900">Your reports</h2>

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>
      )}

      {!error && reports === null && (
        <p className="mt-3 text-gray-500">Loading...</p>
      )}

      {reports && reports.length === 0 && (
        <p className="mt-3 text-gray-500">You haven't submitted any reports yet.</p>
      )}

      {reports && reports.length > 0 && (
        <ul className="mt-3 space-y-3">
          {reports.map((report) => {
            const info = STATUS_INFO[report.status] || STATUS_INFO.pending;
            return (
              <li
                key={report.id}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-gray-900">
                    {report.product_name_text || "Unnamed product"}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${info.className}`}
                  >
                    {info.label}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-700">{report.description}</p>
                <p className="mt-2 text-xs text-gray-500">
                  {report.created_at
                    ? new Date(report.created_at).toLocaleDateString()
                    : ""}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default MyReports;