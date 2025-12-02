import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import axios from "@/api/axios";
import userProfileStore from "@/store/userProfileStore";
import { motion } from "framer-motion";
import {
  FlaskRound,
  Timer,
  Lightbulb,
  BadgeDollarSign,
  ShieldCheck,
  Sparkles,
  Users2,
  Building2,
  ArrowRight,
  CheckCircle2,
  Rocket,
  Globe2,
} from "lucide-react";

const FEATURES = [
  {
    id: 1,
    icon: <FlaskRound size={28} />,
    title: "Pan‑India Lab Access",
    desc: "10,000+ certified facilities at your fingertips",
    details: [
      "NABL/ISO accredited partner network across India",
      "Real-time slot visibility and booking",
      "Pickup assistance for samples in major cities",
    ],
  },
  {
    id: 2,
    icon: <Timer size={28} />,
    title: "Fast Processing",
    desc: "Priority slots with live tracking",
    details: [
      "Expedited turnaround options for urgent studies",
      "Live status updates at each stage",
      "Escalation path for time-critical projects",
    ],
  },
  {
    id: 3,
    icon: <Lightbulb size={28} />,
    title: "Expert Guidance",
    desc: "Top scientists on every decision",
    details: [
      "IIT-backed domain experts curated for your use case",
      "Method selection and protocol design support",
      "Review calls and result interpretation",
    ],
  },
  {
    id: 4,
    icon: <BadgeDollarSign size={28} />,
    title: "Budget‑Optimized",
    desc: "Compare quotes, pick smart",
    details: [
      "Transparent multi-lab quotations",
      "Cost-performance tradeoff recommendations",
      "Scope trimming without compromising outcomes",
    ],
  },
  {
    id: 5,
    icon: <ShieldCheck size={28} />,
    title: "Compliance Reports",
    desc: "NABL/ISO aligned outcomes",
    details: [
      "Audit-ready documentation and data sheets",
      "Report formatting aligned to standards",
      "IP-safe handling and NDA workflow",
    ],
  },
];

const DOMAINS = [
  "Material Science", "Chemical Research", "AI & Data Science", "Food & Agriculture",
  "Pharma & Healthcare", "Industrial Scale‑up", "IP & Patent Support",
];

const TESTIMONIALS = [
  { quote: "Ziksir matched us with the right lab in days. Execution was flawless.", author: "Ritika • Founder, AgriTech" },
  { quote: "Their advisory helped us secure funding. Reports were top‑notch.", author: "Aman • CTO, MedDevices" },
];

// Lightweight modal
const Modal = ({ open, onClose, children, title }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-3 md:px-4 py-6 md:py-10">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl w-full
                   max-w-[min(92vw,44rem)] md:max-w-2xl lg:max-w-3xl border border-violet-100
                   flex flex-col max-h-[85vh]"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-violet-100/60">
          <h3 className="text-xl font-extrabold text-violet-800">{title}</h3>
          <button
            aria-label="Close"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 rounded-full w-8 h-8 grid place-items-center"
          >
            ✕
          </button>
        </div>

        {/* scrollable body */}
        <div className="px-6 py-5 overflow-y-auto overscroll-contain">
          {children}
        </div>
      </div>
    </div>
  );
};

const ConsultancyUpgraded = () => {
  const { userData } = userProfileStore();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    organization: "",
    category: "",
    description: "",
    timeline: "",
    budget: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [myRequests, setMyRequests] = useState([]);
  const [requestsOpen, setRequestsOpen] = useState(false);

  // UI-only helpers (styling)
  const inputBase =
    "w-full rounded-xl border border-violet-200/70 bg-white/70 px-3 py-2.5 text-sm outline-none " +
    "focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400 placeholder:text-gray-400";
  const labelBase = " block text-l font-medium  text-violet-900 mb-1.5";
  const hintBase = "mt-1 text-[11px] text-gray-500";

  const fetchMyRequests = async () => {
    if (!userData?.email) return;
    try {
      const res = await axios.post(
        import.meta.env.VITE_API_URI + "/api/consulting/userConsulting",
        { email: userData.email }
      );
      setMyRequests(res.data || []);
    } catch {
      setMyRequests([]);
    }
  };

  useEffect(() => {
    if (userData?.email) fetchMyRequests();
  }, [userData?.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = { ...formData, email: userData?.email || "" }; // no userName
    try {
      await axios.post(
        import.meta.env.VITE_API_URI + "/api/consulting/addConsulting",
        payload
      );
      setMessage({ type: "success", text: "Submitted successfully!" });
      setFormData({ phone: "", organization: "", category: "", description: "", timeline: "", budget: "" });
      fetchMyRequests();
      setShowModal(false);
    } catch {
      setMessage({ type: "error", text: "Failed to submit. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  // ORBIT CONFIG (ring + icon geometry)
  const ORBIT_DIAMETER = 380;  // ring width/height (px)
  const ICON_SIZE = 56;        // w-14 h-14 => 56px
  const RADIUS = ORBIT_DIAMETER / 2 - ICON_SIZE / 2; // keep full icon inside ring
  const POPOVER_OFFSET = 140;  // distance to push tooltip away from icon (radially outward)

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#eef4ff] via-white to-[#f7f5ff] py-12 px-4 font-poppins overflow-hidden">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-gradient-to-tr from-violet-300/30 to-blue-300/20 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-[30rem] h-[30rem] bg-gradient-to-tr from-blue-300/30 to-cyan-300/20 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_top,rgba(99,102,241,0.08),transparent_60%)]" />

      <Helmet>
        <title>Ziksir Consultancy</title>
      </Helmet>

      <div className="max-w-7xl mx-auto space-y-16">
        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[28px] p-8 md:p-10 border border-violet-200/50 bg-white/70 backdrop-blur-xl shadow-[0_20px_60px_rgba(79,70,229,0.15)] overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-32 right-12 w-96 h-96 bg-gradient-to-br from-[#7c3aed33] to-[#3b82f633] blur-3xl rounded-full" />
          <div className="pointer-events-none absolute -bottom-24 -left-12 w-80 h-80 bg-gradient-to-br from-[#22d3ee33] to-[#6366f133] blur-3xl rounded-full" />

          <div className="relative flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-semibold border border-violet-100">
                <Sparkles size={16} /> IIT-backed Experts • Fast Turnaround
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-violet-900 via-blue-800 to-cyan-700 bg-clip-text text-transparent">
                  Consultancy that accelerates your research
                </span>
              </h1>
              <p className="text-gray-700 text-lg">
                Get guided by top scientists, access verified labs, and receive
                compliant reports—without the paperwork.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  onClick={() => setShowModal(true)}
                  className="bg-gradient-to-r from-violet-700 to-blue-600 hover:from-violet-800 hover:to-blue-700 text-white shadow-lg shadow-violet-400/30"
                >
                  Raise a Request <ArrowRight className="ml-2" size={18} />
                </Button>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="text-green-600" size={18} />
                  No upfront charges
                </div>
              </div>

              {/* stats */}
              <div className="mt-6 grid grid-cols-3 gap-3 max-w-lg">
                <div className="rounded-2xl bg-white/70 border border-violet-100 p-4 text-center">
                  <Building2 className="mx-auto text-violet-700" size={22} />
                  <div className="text-xl font-bold text-violet-800">10k+</div>
                  <div className="text-xs text-gray-600">Partner Labs</div>
                </div>
                <div className="rounded-2xl bg-white/70 border border-violet-100 p-4 text-center">
                  <Timer className="mx-auto text-blue-700" size={22} />
                  <div className="text-xl font-bold text-blue-800">2x</div>
                  <div className="text-xs text-gray-600">Faster Turnaround</div>
                </div>
                <div className="rounded-2xl bg-white/70 border border-violet-100 p-4 text-center">
                  <Users2 className="mx-auto text-cyan-700" size={22} />
                  <div className="text-xl font-bold text-cyan-800">97%</div>
                  <div className="text-xs text-gray-600">Satisfied Teams</div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full md:w-[420px] relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-violet-400/20 via-blue-400/20 to-cyan-400/20 blur-2xl rounded-[28px]" />
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=70"
                alt="Consultancy"
                className="relative rounded-[22px] shadow-2xl border border-violet-100"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* VALUE + DOMAINS: side-by-side */}
        <section className="relative rounded-[28px] p-6 md:p-8 bg-white/70 backdrop-blur-xl border shadow-[0_16px_50px_rgba(99,102,241,0.12)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {/* LEFT: WHAT YOU GET – Orbital Showcase */}
            <div>
              <h2 className="text-3xl font-extrabold text-violet-900 mb-2">What You Get</h2>
              <p className="text-gray-600 mb-6">Orbiting benefits around your mission</p>

              {/* centered square wrapper exactly equals the ring size */}
              <div className="relative mx-auto" style={{ width: ORBIT_DIAMETER, height: ORBIT_DIAMETER }}>
                {/* ring fills the wrapper -> always perfectly centered */}
                <motion.div
                  className="absolute inset-0 rounded-full border border-violet-200/70"
                  style={{ willChange: "transform", zIndex: 10 }} // ring below everything else
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
                />

                {/* Advisory Core inside the ring, centered */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                             w-[180px] h-[180px] rounded-full bg-gradient-to-br from-violet-600 to-blue-600
                             text-white flex items-center justify-center shadow-2xl ring-8 ring-white/70"
                  style={{ zIndex: 20 }} // core sits above ring
                >
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 text-sm opacity-90">
                      <Globe2 size={18} /> Ziksir
                    </div>
                    <div className="text-2xl font-extrabold mt-1">Advisory Core</div>
                    <div className="text-[11px] opacity-90 mt-1">Labs • Experts • Reports</div>
                  </div>
                  <Rocket className="absolute -right-3 -top-3 text-white/90" size={18} />
                </div>

                {/* orbiting icons: positioned from the exact center, radius keeps them inside the ring */}
                <motion.div
                  className="absolute inset-0"
                  style={{ transformOrigin: "50% 50%", willChange: "transform", zIndex: 30 }} // orbits + tooltips above core
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
                >
                  {FEATURES.map((f, idx) => {
                    const angle = (360 / FEATURES.length) * idx - 90; // start at top, evenly spaced
                    return (
                      <div
                        key={f.id}
                        className="absolute left-1/2 top-1/2"
                        style={{
                          transformOrigin: "0 0",
                          transform: `rotate(${angle}deg) translateX(${RADIUS}px)`,
                        }}
                      >
                        <div
                          className="group relative"
                          style={{
                            width: ICON_SIZE,
                            height: ICON_SIZE,
                            transform: "translate(-50%, -50%)",
                          }}
                        >
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-white ring-4 ring-white shadow-xl flex items-center justify-center">
                            {f.icon}
                          </div>
                          {/* BIG, READABLE POPOVER – pushed radially outward and layered on top */}
                          <div
                            className="absolute left-1/2 top-1/2 z-50 pointer-events-none
                                       opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all"
                            style={{
                              // from icon center: center it, then push outward along the orbit normal
                              transform: `translate(-50%, -50%) translateX(${POPOVER_OFFSET}px)`,
                            }}
                          >
                            <div className="pointer-events-auto w-[22rem] max-w-[80vw] bg-white/95 backdrop-blur-md border border-violet-100 rounded-2xl shadow-2xl px-5 py-4">
                              <p className="text-sm font-semibold text-violet-900">{f.title}</p>
                              <p className="text-[13px] text-gray-700 mt-1">{f.desc}</p>
                              {Array.isArray(f.details) && f.details.length > 0 && (
                                <ul className="mt-2 space-y-1.5 text-[12px] text-gray-600 list-disc pl-4">
                                  {f.details.map((li, i) => (
                                    <li key={i}>{li}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                            {/* radial arrow */}
                            <div className="mx-0 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white/95 drop-shadow" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              <div className="mt-4 text-center text-xs text-gray-500">Hover or tap icons to learn more</div>
            </div>

            {/* RIGHT: DOMAINS WE SUPPORT */}
            <div>
              <h3 className="text-3xl font-extrabold text-violet-900 mb-2">Domains We Support</h3>
              <p className="text-gray-600 mb-6">From research to scale-up across industries</p>

              <div className="rounded-[20px] border border-violet-100 bg-white/75 p-6 shadow-sm">
                <div className="flex flex-wrap gap-3">
                  {DOMAINS.map((d, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-gradient-to-br from-blue-50 to-violet-50 text-sm rounded-full border border-violet-100"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS – curved timeline */}
        <section className="bg-white/70 p-8 rounded-[28px] border shadow-lg">
          <h3 className="text-2xl font-extrabold text-violet-900 mb-6">Simple 4‑step Process</h3>
          <div className="relative">
            <div className="absolute left-0 right-0 top-8 h-[2px] bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 rounded-full" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {[

                { t: "Share requirements", d: "Tell us your domain & constraints" },
                { t: "Expert match", d: "We shortlist the right IIT experts & labs" },
                { t: "Execute fast", d: "Priority access to facilities & teams" },
                { t: "Compliant reports", d: "NABL/ISO formatted documentation" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="relative p-[1px] rounded-2xl bg-gradient-to-br from-violet-400/50 to-blue-400/50"
                >
                  <div className="h-full rounded-2xl bg-white/90 p-5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-white flex items-center justify-center font-bold mb-3 shadow">
                      {i + 1}
                    </div>
                    <div className="font-semibold text-violet-900">{s.t}</div>
                    <div className="text-sm text-gray-600 mt-1">{s.d}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS – glass bubbles */}
        <section className="bg-white/60 p-8 rounded-[28px] border shadow-lg">
          <h3 className="text-2xl font-extrabold text-violet-900 mb-4">Success Stories</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="relative p-5 bg-white/90 rounded-2xl border shadow"
              >
                <p className="italic text-gray-700">"{t.quote}"</p>
                <p className="mt-3 font-semibold text-violet-700 text-sm">{t.author}</p>
                <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-white flex items-center justify-center shadow-lg">
                  <Sparkles size={16} />
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* MY REQUESTS */}
        <section className="mt-6 max-w-3xl mx-auto">
          <button
            onClick={() => setRequestsOpen(!requestsOpen)}
            className="w-full flex justify-between items-center bg-gradient-to-r from-violet-700 to-blue-600 text-white px-6 py-3 rounded-2xl shadow hover:shadow-2xl transition-all"
          >
            <span className="font-semibold text-lg">My Requests ({myRequests.length})</span>
            <span>{requestsOpen ? "▲" : "▼"}</span>
          </button>
          {requestsOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.5 }} className="mt-4 space-y-3">
              {myRequests.length === 0 ? (
                <div className="p-4 bg-white/60 border border-blue-100 rounded-xl text-gray-600 text-center">No requests yet.</div>
              ) : (
                myRequests.map((r, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.01 }} className="p-4 bg-white/70 border border-blue-100 rounded-xl shadow flex flex-col sm:flex-row justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-violet-900">{r.category}</h4>
                      <p className="text-gray-600 text-sm">{r.description}</p>
                      {r.timeline && <p className="text-gray-500 text-xs mt-1">Timeline: {r.timeline}</p>}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        r.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : r.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {r.status || "Pending"}
                    </span>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}
        </section>
      </div>

      {/* MODAL */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Raise a Consultancy Request">
        <form onSubmit={handleSubmit} className="space-y-6">
          {message.text && (
            <div
              role="status"
              aria-live="polite"
              className={`p-2.5 text-sm rounded-lg ${
                message.type === "success"
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Contact */}
           <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="org" className={labelBase}>Organization</label>
                <input
                  id="org"
                  required
                  type="text"
                  placeholder="Your company/institution"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className={inputBase}
                />
              </div>
              <div>
                <label htmlFor="phone" className={labelBase}>Phone</label>
                <input
                  id="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  pattern="^[0-9+\-() ]{7,15}$"
                  title="Enter a valid phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputBase}
                />
                <p className={hintBase}>Use digits, +, -, or spaces</p>
              </div>
            </div>
          

          {/* Project */}
          <div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="domain" className={labelBase}>Domain</label>
                <input
                  id="domain"
                  required
                  list="domain-options"
                  placeholder="Select or type a domain"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className={inputBase}
                />
                <datalist id="domain-options">
                  {DOMAINS.map((d, i) => (
                    <option key={i} value={d} />
                  ))}
                </datalist>
                <p className={hintBase}>Choose a domain or type your own</p>
              </div>
              <div>
                <label htmlFor="timeline" className={labelBase}>Timeline</label>
                <input
                  id="timeline"
                  type="text"
                  placeholder="e.g., 2–4 weeks"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className={inputBase}
                />
                <p className={hintBase}>If flexible, leave a range</p>
              </div>
              <div>
                <label htmlFor="budget" className={labelBase}>Budget (optional)</label>
                <input
                  id="budget"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1000}
                  placeholder="e.g., 50000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className={inputBase}
                />
                <p className={hintBase}>INR estimate helps optimize quotes</p>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="desc" className={labelBase}>Requirement Description</label>
                <div className="relative">
                  <textarea
                    id="desc"
                    required
                    rows={6}
                    maxLength={1000}
                    placeholder="Describe goals, constraints, standards (NABL/ISO), samples, prior work..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className={`${inputBase} resize-y`}
                  />
                  <span className="absolute bottom-2 right-3 text-[11px] text-gray-400">
                    {formData.description.length}/1000
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                setFormData({
                  phone: "",
                  organization: "",
                  category: "",
                  description: "",
                  timeline: "",
                  budget: "",
                })
              }
              className="px-4 py-2 text-sm rounded-xl border border-violet-200 text-violet-700 hover:bg-violet-50"
            >
              Reset
            </button>

            <Button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-violet-700 to-blue-600 text-white px-5"
              aria-busy={submitting}
            >
              {submitting ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin text-white/90" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3A5 5 0 007 12H4z" />
                  </svg>
                  Submitting…
                </span>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ConsultancyUpgraded;
