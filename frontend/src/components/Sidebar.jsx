import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Users, User, Key, X, ChevronRight, Shield } from "lucide-react";

// ─── Styles ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap');

  .sb-root {
    --sb-bg:          #13112e;
    --sb-surface:     #1c1945;
    --sb-border:      rgba(255,255,255,0.08);
    --sb-accent:      #6366f1;
    --sb-accent-lt:   rgba(99,102,241,0.15);
    --sb-accent-glow: rgba(99,102,241,0.4);
    --sb-text:        #f1f0ff;
    --sb-text2:       #9b9bc8;
    --sb-muted:       #5e5e8a;
    --sb-green:       #10b981;
    --sb-w:           256px;
    --sb-ease:        cubic-bezier(0.22, 1, 0.36, 1);

    font-family: 'DM Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  /* ── Sidebar shell ── */
  .sb-aside {
    position: fixed;
    top: 64px;
    left: 0;
    height: calc(100vh - 64px);
    width: var(--sb-w);
    background: var(--sb-bg);
    display: flex;
    flex-direction: column;
    z-index: 50;
    overflow: hidden;
    box-shadow: 4px 0 32px rgba(0,0,0,0.25), 1px 0 0 var(--sb-border);
    transition: transform 0.28s var(--sb-ease);
  }

  /* Decorative glow */
  .sb-aside::after {
    content: '';
    position: absolute;
    top: -60px; right: -60px;
    width: 220px; height: 220px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  .sb-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  /* ── Brand ── */
  .sb-brand {
    padding: 22px 20px 18px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-bottom: 1px solid var(--sb-border);
    flex-shrink: 0;
  }
  .sb-brand-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 14px var(--sb-accent-glow);
    flex-shrink: 0;
  }
  .sb-brand-icon svg {
    width: 17px; height: 17px;
    stroke: #fff; fill: none;
    stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;
  }
  .sb-brand-text {
    display: flex; flex-direction: column; gap: 2px;
    flex: 1; min-width: 0;
  }
  .sb-brand-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px; font-weight: 800;
    color: var(--sb-text);
    letter-spacing: -0.2px;
    line-height: 1;
  }
  .sb-brand-sub {
    font-size: 10px; font-weight: 600;
    color: var(--sb-muted);
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  /* Close button — hidden on desktop via CSS */
  .sb-close-btn {
    display: none;
    flex-shrink: 0;
    margin-left: auto;
    background: rgba(255,255,255,0.06);
    border: 1px solid var(--sb-border);
    border-radius: 8px;
    cursor: pointer;
    color: var(--sb-text2);
    width: 32px; height: 32px;
    align-items: center; justify-content: center;
    transition: background 0.15s, color 0.15s;
    line-height: 1;
  }
  .sb-close-btn:hover { background: rgba(255,255,255,0.12); color: var(--sb-text); }

  /* ── Section label ── */
  .sb-section-label {
    padding: 18px 20px 8px;
    font-size: 10px; font-weight: 700;
    color: var(--sb-muted);
    text-transform: uppercase;
    letter-spacing: 1.2px;
    flex-shrink: 0;
  }

  /* ── Nav ── */
  .sb-nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 10px;
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }
  .sb-nav::-webkit-scrollbar { display: none; }

  /* ── Nav link ── */
  .sb-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 10px;
    text-decoration: none;
    font-size: 13.5px; font-weight: 500;
    color: var(--sb-text2);
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
    transition: background 0.16s ease, color 0.16s ease, transform 0.14s ease;
  }
  .sb-link::before {
    content: '';
    position: absolute;
    inset: 0; left: -100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
    transition: left 0.45s ease;
    pointer-events: none;
  }
  .sb-link:hover::before { left: 100%; }
  .sb-link:hover {
    background: rgba(255,255,255,0.055);
    color: var(--sb-text);
    transform: translateX(2px);
  }
  .sb-link.active {
    background: var(--sb-accent-lt);
    color: var(--sb-text);
    font-weight: 600;
  }
  .sb-link.active::after {
    content: '';
    position: absolute;
    left: 0; top: 18%; bottom: 18%;
    width: 3px;
    border-radius: 0 3px 3px 0;
    background: var(--sb-accent);
    box-shadow: 0 0 10px var(--sb-accent-glow);
  }

  .sb-link-icon {
    width: 30px; height: 30px;
    border-radius: 8px;
    background: rgba(255,255,255,0.05);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background 0.16s ease;
  }
  .sb-link:hover  .sb-link-icon { background: rgba(255,255,255,0.09); }
  .sb-link.active .sb-link-icon { background: rgba(99,102,241,0.28); }

  .sb-link-label { flex: 1; }

  .sb-link-chevron {
    opacity: 0;
    transform: translateX(-5px);
    color: var(--sb-accent);
    transition: opacity 0.16s ease, transform 0.16s ease;
    flex-shrink: 0;
  }
  .sb-link:hover  .sb-link-chevron,
  .sb-link.active .sb-link-chevron {
    opacity: 1;
    transform: translateX(0);
  }

  /* ── Divider ── */
  .sb-divider {
    height: 1px;
    background: var(--sb-border);
    margin: 8px 18px;
    flex-shrink: 0;
  }

  /* ── User card ── */
  .sb-user {
    margin: 6px 10px 16px;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--sb-surface);
    border: 1px solid var(--sb-border);
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .sb-user-avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 12px; font-weight: 800; color: #fff;
    flex-shrink: 0;
    overflow: hidden;
  }
  .sb-user-avatar img { width:100%; height:100%; object-fit:cover; display:block; }
  .sb-user-info { flex: 1; min-width: 0; }
  .sb-user-name {
    font-size: 13px; font-weight: 600;
    color: var(--sb-text);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .sb-user-status {
    display: flex; align-items: center; gap: 5px;
    font-size: 10.5px; color: var(--sb-green);
    font-weight: 500; margin-top: 2px;
  }
  .sb-user-dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: var(--sb-green);
    box-shadow: 0 0 5px var(--sb-green);
    flex-shrink: 0;
  }

  /* ══════════════════════
     MOBILE
  ══════════════════════ */

  .sb-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(8,8,24,0.6);
    backdrop-filter: blur(3px);
    z-index: 49;
  }
  .sb-overlay.sb-open { display: block; animation: fadeIn 0.2s ease; }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }

  .sb-hamburger {
    display: none;
    position: fixed;
    top: 70px; left: 14px;
    z-index: 60;
    width: 38px; height: 38px;
    border-radius: 10px;
    background: #13112e;
    border: 1px solid rgba(255,255,255,0.1);
    color: #f1f0ff;
    align-items: center; justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
    transition: background 0.15s, transform 0.15s;
  }
  .sb-hamburger:hover { background: #1c1945; transform: scale(1.05); }
  .sb-hamburger svg  {
    width: 18px; height: 18px;
    stroke: currentColor; fill: none;
    stroke-width: 2.2; stroke-linecap: round;
  }

  @media (max-width: 768px) {
    .sb-hamburger  { display: flex; }
    .sb-close-btn  { display: flex; }

   .sb-aside {
    top: 64px; /* header height */
    height: calc(100vh - 64px);
    transform: translateX(-100%);
    box-shadow: none;
  }

  .sb-aside.sb-open {
    transform: translateX(0);
    box-shadow: 6px 0 40px rgba(0,0,0,0.4);
  }

  /* ALSO FIX OVERLAY */
  .sb-overlay {
    top: 64px;
    height: calc(100vh - 64px);
  }
  }

  /* Staggered entrance */
  @keyframes linkSlide {
    from { opacity:0; transform:translateX(-10px); }
    to   { opacity:1; transform:translateX(0); }
  }
  .sb-aside.sb-open .sb-link                  { animation: linkSlide 0.3s var(--sb-ease) both; }
  .sb-aside.sb-open .sb-link:nth-child(1)     { animation-delay: 0.06s; }
  .sb-aside.sb-open .sb-link:nth-child(2)     { animation-delay: 0.12s; }
  .sb-aside.sb-open .sb-link:nth-child(3)     { animation-delay: 0.18s; }
`;

// ─── Config ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { to: "/dashboard", label: "Users", Icon: Users },
  { to: "/profile", label: "Profile", Icon: User },
  { to: "/change-password", label: "Change Password", Icon: Key },
];

const getInitials = (name = "") =>
  name
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

// ─── Component ────────────────────────────────────────────────────────────────
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when open on mobile
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Sync user info — listen for Profile page updates
  const [userData, setUserData] = useState({
    name: sessionStorage.getItem("name") || "Admin",
    image: sessionStorage.getItem("image") || "",
  });
  useEffect(() => {
    const sync = () =>
      setUserData({
        name: sessionStorage.getItem("name") || "Admin",
        image: sessionStorage.getItem("image") || "",
      });
    window.addEventListener("userUpdated", sync);
    return () => window.removeEventListener("userUpdated", sync);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <>
      <style>{css}</style>

      {/* Hamburger — mobile only */}
      <button
        className="sb-hamburger"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation"
      >
        <svg viewBox="0 0 24 24">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Backdrop */}
      <div
        className={`sb-overlay${isOpen ? " sb-open" : ""}`}
        onClick={close}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <div className="sb-root">
        <aside
          className={`sb-aside${isOpen ? " sb-open" : ""}`}
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="sb-content">
            {/* Brand */}
            <div className="sb-brand">
              <div className="sb-brand-icon">
                <Shield />
              </div>
              <div className="sb-brand-text">
                <span className="sb-brand-title">AdminPanel</span>
                <span className="sb-brand-sub">Management</span>
              </div>
              <button
                className="sb-close-btn"
                onClick={close}
                aria-label="Close navigation"
              >
                <X size={16} />
              </button>
            </div>

            {/* Section label */}
            <div className="sb-section-label">Main Menu</div>

            {/* Nav */}
            <nav className="sb-nav">
              {NAV_ITEMS.map(({ to, label, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `sb-link${isActive ? " active" : ""}`
                  }
                >
                  <span className="sb-link-icon">
                    <Icon size={15} />
                  </span>
                  <span className="sb-link-label">{label}</span>
                  <ChevronRight size={13} className="sb-link-chevron" />
                </NavLink>
              ))}
            </nav>

            <div className="sb-divider" />

            {/* User card */}
            <div className="sb-user">
              <div className="sb-user-avatar">
                {userData.image ? (
                  <img src={userData.image} alt={userData.name} />
                ) : (
                  getInitials(userData.name)
                )}
              </div>
              <div className="sb-user-info">
                <div className="sb-user-name">{userData.name}</div>
                <div className="sb-user-status">
                  <span className="sb-user-dot" />
                  Online
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

export { Sidebar };
