import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import axios from "@/api/axios";
import { Helmet } from "react-helmet";
import CardNav from "@/components/ui/card-nav";
import TextType from "@/components/ui/TextType";
import { BorderBeam } from "@/components/ui/border-beam";

export default function UserDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // -------------------- STATE --------------------
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
  });
  const [statsLoading, setStatsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // -------------------- NAV DATA --------------------
  const items = [
    {
      label: "Core",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Dashboard", ariaLabel: "User Dashboard", href: "/user" },
        {
          label: "Consultancy",
          ariaLabel: "Consultancy Services",
          href: "/user/consultancy",
        },
        {
          label: "Prototyping",
          ariaLabel: "Prototyping Services",
          href: "/user/prototyping",
        },
      ],
    },
    {
      label: "Equipment",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        {
          label: "Book Slots",
          ariaLabel: "Book Equipment Slots",
          href: "/user/book-slots",
        },
        {
          label: "Browse Equipment",
          ariaLabel: "Browse Equipment",
          href: "/user/browse-equipment",
        },
        {
          label: "Request Equipment",
          ariaLabel: "Request New Equipment",
          href: "/user/request-equipment",
        },
      ],
    },
    {
      label: "Account",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [
        {
          label: "My Bookings",
          ariaLabel: "Your Bookings",
          href: "/user/my-bookings",
        },
        { label: "Profile", ariaLabel: "View Profile", href: "/user/profile" },
      ],
    },
  ];

  const isDashboard = location.pathname === "/user";

  // -------------------- DATA FETCH --------------------
  const fetchStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("currentUser");
      const userId = JSON.parse(user)._id;

      const res = await axios.get(
        import.meta.env.VITE_API_URI + `/api/bookings/count/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStats(
        res.data || {
          totalBookings: 0,
          pendingBookings: 0,
          completedBookings: 0,
        }
      );
    } catch (err) {
      console.error("Failed to fetch booking stats:", err);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);
  useEffect(() => {
    if (location.pathname === "/user") fetchStats();
  }, [location.pathname, fetchStats]);
  useEffect(() => {
    const onFocus = () => fetchStats();
    const onVisibility = () => {
      if (document.visibilityState === "visible") fetchStats();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [fetchStats]);

  // -------------------- ACTIONS --------------------
  const handleLogout = async () => {
    try {
      await axios.post(import.meta.env.VITE_API_URI + "/api/user/logout");
    } catch (error) {
      console.log(error);
    }
    navigate("/");
  };

  const go = (href) => {
    setMobileMenuOpen(false);
    navigate(href);
  };

  // -------------------- UI --------------------
  return (
    <>
      <Helmet>
        <title>User Dashboard | Ziksir</title>
        <meta
          name="description"
          content="Manage your research activities, bookings, and profile on Ziksir's user dashboard."
        />
        <meta
          name="keywords"
          content="research, dashboard, bookings, ziksir, equipment, consultancy, prototyping"
        />
        <meta name="author" content="Ziksir" />
        <meta property="og:title" content="User Dashboard | Ziksir" />
        <meta
          property="og:description"
          content="Manage your research activities, bookings, and profile on Ziksir's user dashboard."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ====== STICKY HEADER ====== */}
      <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <nav className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          {/* MOBILE: brand (left) */}
          <button
            onClick={() => go("/user")}
            className="md:hidden text-xl font-semibold tracking-tight text-gray-900"
            aria-label="Go to dashboard"
          >
            ziksir
          </button>

          {/* DESKTOP: only CardNav */}
          <div className="hidden md:block">
            <CardNav
              logo={"/ziksir_logo.jpeg"}
              logoAlt="Ziksir"
              items={items}
              baseColor="#fff"
              menuColor="#000"
              buttonBgColor="#111"
              buttonTextColor="#fff"
              ease="power3.out"
              handleLogout={handleLogout}
            />
          </div>

          {/* MOBILE: hamburger (right) */}
          <button
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border text-gray-700"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {/* 24px icon */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </nav>
      </header>

      {/* ====== MOBILE DRAWER ====== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl p-5 flex flex-col"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xl font-bold">Menu</span>
              <button
                className="rounded-md border px-3 py-1"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto">
              {items.map((group) => (
                <div key={group.label}>
                  <div className="text-sm font-semibold text-gray-500 mb-2">
                    {group.label}
                  </div>
                  <div className="flex flex-col gap-2">
                    {group.links.map((l) => {
                      const active = location.pathname === l.href;
                      return (
                        <button
                          key={l.href}
                          onClick={() => go(l.href)}
                          aria-label={l.ariaLabel}
                          className={`w-full text-left px-4 py-2 rounded-full border transition
                          ${
                            active
                              ? "bg-primary text-white border-primary"
                              : "bg-primary/10 text-primary hover:bg-primary/20 border-transparent"
                          }`}
                        >
                          {l.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="mt-auto border-red-600 text-red-600 font-semibold"
            >
              Logout
            </Button>
          </aside>
        </div>
      )}

      {/* ====== MAIN CONTENT ====== */}
      <div className="min-h-screen bg-gray-50 md:mt-12">
        {message.text && message.type === "success" && (
          <div className="mx-6 mt-4 p-3 rounded-lg text-white bg-green-600">
            {message.text}
          </div>
        )}

        <main className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
          {isDashboard ? (
            <div className="space-y-8">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                <TextType
                  className="flex-1 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-snug"
                  text={["Welcome to Your Research Hub"]}
                  typingSpeed={75}
                  pauseDuration={1500}
                  showCursor={true}
                  cursorCharacter="|"
                />
                <Button
                  variant="outline"
                  onClick={fetchStats}
                  disabled={statsLoading}
                  aria-label="Refresh stats"
                  className="shadow-[0_0_0_1px_#000000_inset] px-6 py-2 bg-transparent border border-black dark:border-white dark:text-white text-black rounded-lg font-poppins transform hover:-translate-y-1 transition duration-400"
                >
                  {statsLoading ? "Refreshing..." : "Refresh"}
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "My Bookings",
                    value: stats.totalBookings,
                    icon: "fas fa-calendar-check",
                  },
                  {
                    title: "Pending Requests",
                    value: stats.pendingBookings,
                    icon: "fas fa-clock",
                  },
                  {
                    title: "Completed Sessions",
                    value: stats.completedBookings,
                    icon: "fas fa-check-circle",
                  },
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-500 text-sm">{stat.title}</p>
                          <p className="text-3xl font-bold">
                            {statsLoading ? "…" : stat.value}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-foreground rounded-lg flex items-center justify-center text-white">
                          <i className={`${stat.icon} text-xl`}></i>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Announcements navigate={navigate} />
              <Tips />
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </>
  );
}

/* ----- Small presentational chunks ----- */
function Announcements({ navigate }) {
  const data = [
    {
      title: "🎉 New Equipment Added!",
      desc: "Check out the latest additions to our research equipment inventory.",
      link: "/user/browse-equipment",
      linkText: "Browse Equipment",
    },
    {
      title: "📢 Consultancy Open",
      desc: "Get expert advice for your research or startup. Submit your request today.",
      link: "/user/consultancy",
      linkText: "Request Consultancy",
    },
    {
      title: "🛠️ Prototyping Support",
      desc: "Transform your ideas into reality with our prototyping services.",
      link: "/user/prototyping",
      linkText: "Prototyping Info",
    },
  ];
  return (
    <div>
      <h3 className="text-lg font-semibold text-primary mb-3">
        Latest Announcements
      </h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map((a, i) => (
          <Card
            key={i}
            className=" relative overflow-hidden hover:shadow-lg transition-shadow"
          >
            <CardContent className="p-4 relative">
              <div className="font-bold text-foreground mb-1">{a.title}</div>
              <div className="text-gray-700 mb-2">{a.desc}</div>
              <Button
                variant="outline"
                size="sm"
                className="border-primary text-primary"
                onClick={() => navigate(a.link)}
              >
                {a.linkText}
              </Button>
            </CardContent>
            <BorderBeam
              size={150}
              colorFrom="#C084FC" // soft purple
              colorTo="#60A5FA" // soft blue
              borderWidth={1.5}
            />
          </Card>
        ))}
      </div>
    </div>
  );
}

function Tips() {
  const tips = [
    "Tip: You can track all your bookings and requests from 'My Bookings'.",
    "Tip: Use the 'Browse Equipment' page to find the best tools for your research.",
    "Tip: Need help? Reach out via Consultancy for expert guidance.",
  ];
  return (
    <div>
      <h3 className="text-lg font-semibold text-primary mb-3">Tips & Help</h3>
      <ul className="list-disc pl-6 text-gray-700 space-y-2">
        {tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
