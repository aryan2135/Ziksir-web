import React, { useEffect, useMemo, useState } from "react";
import axios from "@/api/axios";
import {
  Search, RefreshCw, Filter, Download, Eye, X, Loader2,
  Building2, Phone, Mail, BadgeDollarSign, Clock, Tag, FileText,
  CheckCircle2, MessageSquareText,
} from "lucide-react";

const LIST_URL = `${import.meta.env.VITE_API_URI}/api/consulting/allConsulting`;
const UPDATE_URL = (id) => `${import.meta.env.VITE_API_URI}/api/consulting/updateConsulting/${id}`;  

const STATUSES = ["pending", "approved", "rejected"];

// ---- small helpers (UI + utils) ----
const fmtDate = (d) => (d ? new Date(d).toLocaleString() : "-");
const fmtMoney = (n) => (n || n === 0 ? new Intl.NumberFormat("en-IN").format(Number(n)) : "-");
const titleCase = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s || "-");
const getEmail = (r) => r?.email || r?.user?.email || r?.userEmail || "-";
const useDebounced = (val, ms = 400) => {
  const [d, setD] = useState(val);
  useEffect(() => { const t = setTimeout(() => setD(val), ms); return () => clearTimeout(t); }, [val, ms]);
  return d;
};

const statusStyles = (s) => {
  const v = (s || "pending").toLowerCase();
  if (v === "approved") return "bg-emerald-50 text-emerald-800 border-emerald-200";
  if (v === "rejected") return "bg-rose-50 text-rose-800 border-rose-200";
  return "bg-amber-50 text-amber-800 border-amber-200";
};
const StatusPill = ({ status }) => (
  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] border ${statusStyles(status)}`}>
    <CheckCircle2 size={12} /> {titleCase(status || "pending")}
  </span>
);
const Chip = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] border border-black/10 bg-black/5 text-slate-800">
    {Icon && <Icon size={12} />} {children}
  </span>
);
const IconText = ({ icon: Icon, children, className = "", iconClassName = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <Icon size={14} className={iconClassName} /> <span className="truncate">{children}</span>
  </div>
);
const CardSkeleton = () => (
  <div className="rounded-2xl border border-black/10 bg-white p-4 animate-pulse space-y-3 shadow-sm">
    <div className="flex items-center justify-between">
      <div className="h-4 w-28 bg-slate-200 rounded" />
      <div className="h-6 w-20 bg-slate-200 rounded-full" />
    </div>
    <div className="h-5 w-40 bg-slate-200 rounded" />
    <div className="h-4 w-64 bg-slate-200 rounded" />
    <div className="h-16 w-full bg-slate-200 rounded" />
  </div>
);
const isNew = (d) => (d ? Date.now() - new Date(d).getTime() < 48 * 3600e3 : false);
const OrgAvatar = ({ name }) => {
  const l = (name || "?").trim()[0]?.toUpperCase() || "?";
  return (
    <div className="h-8 w-8 shrink-0 rounded-full bg-black/10 text-black grid place-items-center text-xs font-bold">
      {l}
    </div>
  );
};

// Compact, reusable card
const RequestCard = ({ r, onView, onUpdate }) => {
  const stat = (r.status || "pending").toLowerCase();
  const accent =
    stat === "approved" ? "border-l-4 border-l-emerald-400" :
    stat === "rejected" ? "border-l-4 border-l-rose-400" :
    "border-l-4 border-l-amber-400";

  const btn = "h-8 w-8 grid place-items-center rounded-lg border border-black/15 hover:bg-black/5";

  return (
    <div
      className={`group relative h-full rounded-2xl border border-black/10 bg-white p-4 hover:border-violet-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all cursor-pointer flex flex-col `}
      onClick={() => onView(r)}
    >
      {/* Top row: date + status */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-[12px] text-slate-600 inline-flex items-center gap-2">
          {fmtDate(r.createdAt)}
          {isNew(r.createdAt) && (
            <span className="px-1.5 py-0.5 rounded-md bg-black text-white text-[10px] font-semibold">NEW</span>
          )}
        </div>
        <StatusPill status={stat} />
      </div>

      {/* Org + avatar */}
      <div className="mt-1 flex items-center gap-2 text-slate-900">
        <OrgAvatar name={r.organization} />
        <span className="font-semibold truncate">{r.organization || "-"}</span>
      </div>

      {/* Chips */}
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip icon={Tag}>{r.category || "-"}</Chip>
        {!!r.timeline && <Chip icon={Clock}>{r.timeline}</Chip>}
        <Chip icon={BadgeDollarSign}>₹ {fmtMoney(r.budget)}</Chip>
      </div>

      {/* Contact */}
      <div className="mt-3 grid grid-cols-1 gap-1 text-[13px] text-slate-800">
        <IconText icon={Phone} iconClassName="text-black">{r.phone || "-"}</IconText>
        <IconText icon={Mail} iconClassName="text-black">{getEmail(r)}</IconText>
      </div>

      {/* Problem preview */}
      <div className="mt-3 text-[13px] text-slate-800">
        <span className="inline-flex items-center gap-1 font-medium text-slate-900">
          <MessageSquareText size={14} className="text-black" /> Problem
        </span>
        <div className="mt-1 text-slate-800/90 line-clamp-3 min-h-[54px]">
          {r.details || r.description || "-"}
        </div>
      </div>

      {/* Footer actions: View + quick approve/reject */}
      <div className="mt-4 flex items-center gap-2 justify-end">
        <button
          onClick={(e) => { e.stopPropagation(); onView(r); }}
          className="px-2.5 py-1.5 rounded-lg border border-black/15 hover:bg-black/5 inline-flex items-center gap-1 text-sm text-slate-900"
          title="View"
        >
          <Eye size={14} /> View
        </button>
        <button
          aria-label="Approve"
          title="Approve"
          onClick={(e) => { e.stopPropagation(); onUpdate(r._id, "approved"); }}
          className={`${btn} text-emerald-700`}
        >
          <CheckCircle2 size={16} />
        </button>
        <button
          aria-label="Reject"
          title="Reject"
          onClick={(e) => { e.stopPropagation(); onUpdate(r._id, "rejected"); }}
          className={`${btn} text-rose-700`}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default function ConsultingReq() {
  const [raw, setRaw] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // filters (client-side)
  const [q, setQ] = useState(""); const dq = useDebounced(q, 400);
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState(""); const [to, setTo] = useState("");

  // paging (client-side)
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  // modal
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  // lock scroll + ESC to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [open]);

  const fetchData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      setError("");
      const res = await axios.get(LIST_URL);
      const list = Array.isArray(res.data) ? res.data : (res.data?.items || []);
      setRaw(list || []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load requests.");
      setRaw([]);
    } finally {
      setLoading(false); setRefreshing(false);
    }
  };
  useEffect(() => { fetchData(); }, []);

  const filtered = useMemo(() => {
    const qv = (dq || "").trim().toLowerCase();
    const fromTs = from ? new Date(from + "T00:00:00").getTime() : null;
    const toTs = to ? new Date(to + "T23:59:59").getTime() : null;

    return (raw || []).filter((r) => {
      if (status && (r?.status || "pending").toLowerCase() !== status) return false;
      const ts = r?.createdAt ? new Date(r.createdAt).getTime() : null;
      if (fromTs && ts && ts < fromTs) return false;
      if (toTs && ts && ts > toTs) return false;
      if (!qv) return true;
      const hay = [r?.organization, getEmail(r), r?.phone, r?.category, r?.details, r?.description]
        .filter(Boolean).join(" ").toLowerCase();
      return hay.includes(qv);
    });
  }, [raw, dq, status, from, to]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageStart = (page - 1) * pageSize;
  const paged = filtered.slice(pageStart, pageStart + pageSize);

  useEffect(() => { setPage(1); }, [dq, status, from, to, pageSize]);

  // numbered pager (with ellipsis)
  const pageButtons = useMemo(() => {
    const max = 5;
    if (totalPages <= max) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const first = 1, last = totalPages;
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    const arr = [first];
    if (start > 2) arr.push("dots");
    for (let p = start; p <= end; p++) arr.push(p);
    if (end < totalPages - 1) arr.push("dots");
    arr.push(last);
    return arr;
  }, [page, totalPages]);

  const onRefresh = async () => { setRefreshing(true); await fetchData(true); };
  const onRowClick = (row) => { setSelected(row); setOpen(true); };

  const updateStatus = async (id, next) => {
    try {
      await axios.patch(UPDATE_URL(id), { status: next });
      setRaw((prev) => prev.map((r) => (r._id === id ? { ...r, status: next } : r)));
      if (selected?._id === id) setSelected((s) => ({ ...s, status: next }));
    } catch (e) { alert(e?.response?.data?.message || "Failed to update status"); }
  };

  const exportCSV = () => {
    const headers = ["Requested At","Organization","Phone","Email","Domain","Timeline","Budget","Status"];
    const rows = paged.map((r) => [fmtDate(r.createdAt), r.organization || "", r.phone || "", getEmail(r) || "",
      r.category || "", r.timeline || "", r.budget || "", (r.status || "pending").toLowerCase()]);
    const csv = [headers, ...rows].map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n") + "\n";
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" })); const a = document.createElement("a");
    a.href = url; a.download = `consulting-requests-p${page}.csv`; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="mb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 className="text-2xl md:text-3xl font-extrabold text-black">Consultancy Requests</h1>
        <div className="flex items-center gap-2">
          <button onClick={exportCSV} className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-black/20 text-black hover:bg-black/5">
            <Download size={16} /> Export
          </button>
          <button onClick={onRefresh} className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50">
            {refreshing ? <Loader2 className="animate-spin" size={16} /> : <RefreshCw size={16} />} Refresh
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search org, email, phone, domain..."
              className="w-full rounded-xl border border-black/15 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-violet-500/30"
            />
          </div>
        </div>
        <div className="md:col-span-3">
          <div className="relative">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={status} onChange={(e) => setStatus(e.target.value)}
              className="w-full appearance-none rounded-xl border border-black/15 bg-white pl-9 pr-8 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-violet-500/30"
            >
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
            </select>
            <Tag size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
        </div>
        <div className="md:col-span-2">
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500/30" />
        </div>
        <div className="md:col-span-2">
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)}
            className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500/30" />
        </div>
      </div>

      {/* Summary */}
      <div className="mb-3 text-[12px] text-slate-600">
        Showing {total === 0 ? 0 : pageStart + 1}–{Math.min(pageStart + pageSize, total)} of {total} requests
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading && Array.from({ length: pageSize }).map((_, i) => <CardSkeleton key={i} />)}

        {!loading && paged.length === 0 && (
          <div className="col-span-full rounded-2xl border border-black/10 bg-white p-8 text-center text-slate-600 shadow-sm">
            {error || "No requests found."}
          </div>
        )}

        {!loading && paged.map((r) => (
          <RequestCard key={r._id} r={r} onView={onRowClick} onUpdate={updateStatus} />
        ))}
      </div>

      {/* Paging */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-[12px] text-slate-600">
          Page {page} of {totalPages}
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage(1)}
            className="px-3 py-1.5 rounded-lg border border-black/15 disabled:opacity-40"
            title="First"
          >
            First
          </button>
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg border border-black/15 disabled:opacity-40"
            title="Previous"
          >
            Prev
          </button>

          <div className="flex items-center gap-1">
            {pageButtons.map((p, i) =>
              p === "dots" ? (
                <span key={`dots-${i}`} className="px-2 text-slate-500 select-none">…</span>
              ) : (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1.5 rounded-lg border ${
                    p === page
                      ? "bg-black text-white border-black"
                      : "border-black/15 hover:bg-black/5 text-slate-900"
                  }`}
                >
                  {p}
                </button>
              )
            )}
          </div>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1.5 rounded-lg border border-black/15 disabled:opacity-40"
            title="Next"
          >
            Next
          </button>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage(totalPages)}
            className="px-3 py-1.5 rounded-lg border border-black/15 disabled:opacity-40"
            title="Last"
          >
            Last
          </button>
        </div>
      </div>

      {/* Centered Modal */}
      {open && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" onClick={() => setOpen(false)} />
          <div
            role="dialog" aria-modal="true" aria-label="Consultancy Request Details"
            className="relative w-full max-w-[min(92vw,48rem)] sm:max-w-2xl lg:max-w-3xl bg-white rounded-2xl border border-black/10 shadow-[0_24px_80px_rgba(0,0,0,0.25)] flex flex-col max-h-[85vh] overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-black/10 bg-gradient-to-r from-white to-black/[0.03]">
              <div>
                <div className="text-[12px] text-slate-600">{fmtDate(selected.createdAt)}</div>
                <h3 className="text-base sm:text-lg font-semibold text-black">Request #{selected._id?.slice(-8)}</h3>
              </div>
              <button className="w-9 h-9 grid place-items-center rounded-full hover:bg-black/5" onClick={() => setOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
              <section className="rounded-xl border border-black/10 p-3 sm:p-4 bg-white/90">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-2 text-slate-900">
                    <Building2 size={18} />
                    <span className="font-medium">{selected.organization || "-"}</span>
                  </div>
                  <StatusPill status={selected.status} />
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-slate-900">
                  <IconText icon={Phone} iconClassName="text-black">{selected.phone || "-"}</IconText>
                  <IconText icon={Mail} iconClassName="text-black">{getEmail(selected)}</IconText>
                  <IconText icon={Tag}>{selected.category || "-"}</IconText>
                  <IconText icon={Clock}>{selected.timeline || "-"}</IconText>
                  <IconText icon={BadgeDollarSign}>₹ {fmtMoney(selected.budget)}</IconText>
                </div>
              </section>

              <section className="rounded-xl border border-black/10 p-3 sm:p-4 bg-white/90">
                <div className="flex items-center gap-2 text-slate-900 font-medium mb-1">
                  <FileText size={16} /> Description
                </div>
                <p className="text-sm text-slate-900 whitespace-pre-line">
                  {selected.details || selected.description || "-"}
                </p>
              </section>
            </div>

            <div className="px-5 sm:px-6 py-3 border-t border-black/10 bg-black/[0.03] flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
              <div className="text-[12px] text-slate-600">ID: {selected._id}</div>
              <div className="flex items-center gap-2">
                <select
                  value={(selected.status || "pending").toLowerCase()}
                  onChange={(e) => updateStatus(selected._id, e.target.value)}
                  className="px-3 py-2 rounded-lg border border-black/15 bg-white text-sm text-slate-900"
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
                </select>
                <button onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg border border-black/15 text-slate-900 hover:bg-black/5 text-sm">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}