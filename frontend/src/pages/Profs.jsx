import React, { useEffect, useMemo, useState } from "react";
import axios from "@/api/axios";
import { motion } from "framer-motion";
import {
  Search,
  Building2,
  Tag,
  Clock,
  BadgeDollarSign,
  FileText,
  ChevronRight,
} from "lucide-react";

const LIST_URL = `${import.meta.env.VITE_API_URI}/api/consulting/allConsulting`;

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "-";

const fmtMoney = (n) =>
  n || n === 0 ? new Intl.NumberFormat("en-IN").format(Number(n)) : "-";

const OrgAvatar = ({ name }) => {
  const l = (name || "?").trim()[0]?.toUpperCase() || "?";
  return (
    <div className="h-10 w-10 rounded-full bg-violet-100 text-violet-700 grid place-items-center text-sm font-bold shadow-sm">
      {l}
    </div>
  );
};

const Chip = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] border border-violet-200 bg-violet-50 text-violet-700">
    {Icon && <Icon size={12} />} {children}
  </span>
);

export default function Profs() {
  const [raw, setRaw] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(LIST_URL);
        setRaw(Array.isArray(res.data) ? res.data : res.data?.items || []);
      } catch {
        setRaw([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userType");
    try {
      await axios.post(
        import.meta.env.VITE_API_URI + "/api/user/logout",
        {},
        { withCredentials: true }
      );
      window.location.href = "/";
    } catch (error) {
      console.log(error);
      alert("Error while logging out.");
    }
  };
  const filtered = useMemo(() => {
    const v = q.trim().toLowerCase();
    if (!v) return raw;
    return raw.filter((r) =>
      [r.organization, r.category, r.details, r.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(v)
    );
  }, [raw, q]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-violet-50 p-4 md:p-8">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-b from-slate-50/90 to-transparent backdrop-blur-md pb-4 z-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          Professor Dashboard
          <span><button
            onClick={handleLogout}
            className="ml-4 px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600 transition"
          >
            Logout
          </button> </span>
        </h1>

        <div className="relative max-w-xl">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search problem statements, organization, domain..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-violet-500/30 shadow-sm"
          />
        </div>

        <div className="text-[12px] text-slate-600 mt-2">
          {loading
            ? "Loading..."
            : `Showing ${filtered.length} problem statement${
                filtered.length === 1 ? "" : "s"
              }`}
        </div>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="mt-6 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-4 animate-pulse space-y-3 shadow-sm"
            >
              <div className="h-4 w-28 bg-slate-200 rounded" />
              <div className="h-5 w-40 bg-slate-200 rounded" />
              <div className="h-16 w-full bg-slate-200 rounded" />
            </div>
          ))}

        {!loading && filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
            No problem statements found.
          </div>
        )}

        {!loading &&
          filtered.map((r, i) => (
            <motion.div
              key={r._id || i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg hover:border-violet-200 transition-all flex flex-col"
            >
              <div className="flex items-center justify-between text-[12px] text-slate-500 mb-3">
                <span>{fmtDate(r.createdAt)}</span>
              </div>

              <div className="flex items-center gap-3">
                <OrgAvatar name={r.organization} />
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    {r.organization || "-"}
                  </h3>
                  <p className="text-xs text-slate-500">{r.domain || ""}</p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <Chip icon={Tag}>{r.category || "-"}</Chip>
                {!!r.timeline && <Chip icon={Clock}>{r.timeline}</Chip>}
                <Chip icon={BadgeDollarSign}>₹ {fmtMoney(r.budget)}</Chip>
              </div>

              <div className="mt-3 text-[13px] text-slate-900 flex-1">
                <span className="inline-flex items-center gap-1 font-medium text-black">
                  <FileText size={14} className="text-violet-500" /> Problem
                </span>
                <p className="mt-1 text-slate-800/90 line-clamp-4 leading-snug">
                  {r.details || r.description || "-"}
                </p>
              </div>

              <div className="mt-4 flex justify-end">
                <button className="inline-flex items-center gap-1 text-violet-600 text-sm font-medium hover:text-violet-700 transition">
                  View Details <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
      </motion.div>
    </div>
  );
}
