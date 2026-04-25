import { useState } from "react";
import API from "../../api/axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Sidebar } from "../../components/Sidebar";

export default function ChangePassword() {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleShow = (field) => {
    setShowPass((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const getStrength = (pwd) => {
    if (!pwd) return 0;
    let s = 0;
    if (pwd.length >= 6) s++;
    if (pwd.length >= 10) s++;
    if (/[A-Z]/.test(pwd)) s++;
    if (/[0-9]/.test(pwd)) s++;
    if (/[^A-Za-z0-9]/.test(pwd)) s++;
    return s;
  };

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  const strengthColor = ["", "#f87171", "#fb923c", "#facc15", "#4ade80", "#22c55e"];
  const strength = getStrength(form.newPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.oldPassword || !form.newPassword || !form.confirmPassword)
      return toast.error("All fields are required");
    if (form.newPassword.length < 6)
      return toast.error("New password must be at least 6 characters");
    if (form.newPassword !== form.confirmPassword)
      return toast.error("Passwords do not match");
    try {
      setLoading(true);
      const res = await API.put("/users/change-password", {
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });
      toast.success(res.data.message);
      setForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "oldPassword",     placeholder: "Current Password", label: "Current Password" },
    { name: "newPassword",     placeholder: "New Password",     label: "New Password"     },
    { name: "confirmPassword", placeholder: "Confirm Password", label: "Confirm Password" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        .cp-root *, .cp-root *::before, .cp-root *::after { box-sizing: border-box; }

        .cp-root {
          font-family: 'Sora', sans-serif;
          min-height: 100vh;
          display: flex;
          background: #f0f4ff;
          background-image:
            radial-gradient(ellipse 80% 60% at 70% -10%, #dbeafe 0%, transparent 60%),
            radial-gradient(ellipse 50% 50% at 10% 90%, #ede9fe 0%, transparent 55%);
        }

        /* ── Main content area ── */
        .cp-main {
          flex: 1;
          margin-left: 256px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
          min-height: 100vh;
        }

        /* ── Card ── */
        .cp-card {
          width: 100%;
          max-width: 460px;
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(99,102,241,0.12);
          border-radius: 28px;
          padding: 44px 40px;
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.8) inset,
            0 24px 64px rgba(99,102,241,0.1),
            0 4px 16px rgba(0,0,0,0.04);
          animation: cardIn 0.5s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* ── Icon ── */
        .cp-icon-wrap {
          width: 64px; height: 64px;
          background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
          border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 8px 24px rgba(99,102,241,0.3);
        }
        .cp-icon-wrap svg {
          width: 30px; height: 30px;
          stroke: #fff; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }

        /* ── Text ── */
        .cp-title {
          font-size: 1.75rem; font-weight: 700;
          color: #1e1b4b; text-align: center;
          margin: 0 0 6px; letter-spacing: -0.03em;
        }
        .cp-sub {
          font-size: 0.85rem; color: #6b7280;
          text-align: center; margin: 0 0 32px; font-weight: 400;
        }

        /* ── Fields ── */
        .cp-field {
          margin-bottom: 18px;
          animation: fieldIn 0.4s cubic-bezier(0.22,1,0.36,1) both;
        }
        .cp-field:nth-child(1) { animation-delay: 0.10s; }
        .cp-field:nth-child(2) { animation-delay: 0.18s; }
        .cp-field:nth-child(3) { animation-delay: 0.26s; }
        @keyframes fieldIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .cp-label {
          display: block;
          font-size: 0.78rem; font-weight: 600;
          color: #4f46e5; margin-bottom: 7px;
          letter-spacing: 0.04em; text-transform: uppercase;
        }

        .cp-input-wrap { position: relative; }

        .cp-input {
          width: 100%;
          padding: 13px 48px 13px 16px;
          border-radius: 14px;
          border: 1.5px solid #e0e7ff;
          background: rgba(255,255,255,0.9);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.88rem; color: #1e1b4b;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          letter-spacing: 0.05em;
        }
        .cp-input::placeholder {
          font-family: 'Sora', sans-serif;
          color: #c7d2fe; letter-spacing: 0;
        }
        .cp-input:focus {
          border-color: #6366f1; background: #fff;
          box-shadow: 0 0 0 4px rgba(99,102,241,0.1);
        }

        /* ── Eye button ── */
        .cp-eye {
          position: absolute; right: 14px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          padding: 4px; color: #a5b4fc;
          display: flex; align-items: center;
          transition: color 0.2s;
          min-width: 36px; min-height: 36px; justify-content: center;
        }
        .cp-eye:hover { color: #6366f1; }
        .cp-eye svg {
          width: 18px; height: 18px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }

        /* ── Strength ── */
        .cp-strength-bar { margin-top: 8px; display: flex; gap: 5px; }
        .cp-strength-seg {
          flex: 1; height: 4px; border-radius: 4px;
          background: #e0e7ff; transition: background 0.3s;
        }
        .cp-strength-label {
          font-size: 0.72rem; font-weight: 600;
          margin-top: 4px; transition: color 0.3s;
        }

        /* ── Divider ── */
        .cp-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, #e0e7ff, transparent);
          margin: 24px 0;
        }

        /* ── Button ── */
        .cp-btn {
          width: 100%; padding: 14px;
          border-radius: 14px; border: none;
          font-family: 'Sora', sans-serif;
          font-size: 0.95rem; font-weight: 600; color: #fff;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          cursor: pointer; margin-top: 8px;
          transition: transform 0.15s, box-shadow 0.2s, opacity 0.2s;
          box-shadow: 0 6px 20px rgba(99,102,241,0.35);
          letter-spacing: 0.01em;
          position: relative; overflow: hidden;
        }
        .cp-btn::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, #818cf8 0%, #a78bfa 100%);
          opacity: 0; transition: opacity 0.2s;
        }
        .cp-btn:hover:not(:disabled)::before { opacity: 1; }
        .cp-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 10px 28px rgba(99,102,241,0.4);
        }
        .cp-btn:active:not(:disabled) { transform: translateY(0); }
        .cp-btn:disabled {
          background: linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%);
          box-shadow: none; cursor: not-allowed;
        }
        .cp-btn span {
          position: relative; z-index: 1;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }

        /* ── Spinner ── */
        .cp-spinner {
          display: inline-block; width: 16px; height: 16px;
          border: 2.5px solid rgba(255,255,255,0.4);
          border-top-color: #fff; border-radius: 50%;
          animation: spin 0.7s linear infinite; flex-shrink: 0;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Footer ── */
        .cp-footer {
          text-align: center; font-size: 0.76rem; color: #a5b4fc;
          margin-top: 20px; font-weight: 400;
          display: flex; align-items: center;
          justify-content: center; gap: 6px;
        }
        .cp-footer svg {
          width: 13px; height: 13px;
          stroke: #a5b4fc; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ══════════════════════════════════════
           RESPONSIVE
        ══════════════════════════════════════ */

        /* Tablet (sidebar still visible) */
        @media (max-width: 1024px) {
          .cp-main {
            margin-left: 256px;
            padding: 32px 20px;
          }
        }

        /* Mobile — sidebar slides in as overlay, no margin needed */
        @media (max-width: 768px) {
          .cp-main {
            margin-left: 0;
            padding: 68px 20px 80px; /* top: space for hamburger; bottom: mobile nav gap */
          }
          .cp-card {
            padding: 36px 28px;
            border-radius: 24px;
          }
        }

        /* Small mobile */
        @media (max-width: 480px) {
          .cp-main {
            padding: 64px 16px 72px;
          }
          .cp-card {
            padding: 28px 20px;
            border-radius: 20px;
            /* drop blur on low-end devices */
            backdrop-filter: none;
            background: rgba(255,255,255,0.97);
          }
          .cp-title  { font-size: 1.45rem; }
          .cp-sub    { font-size: 0.80rem; margin-bottom: 24px; }
          .cp-icon-wrap {
            width: 56px; height: 56px;
            border-radius: 16px; margin-bottom: 16px;
          }
          .cp-icon-wrap svg { width: 26px; height: 26px; }
          .cp-input  { padding: 12px 44px 12px 14px; }
          .cp-btn    { padding: 13px; }
          .cp-divider { margin: 18px 0; }
        }

        /* Very small */
        @media (max-width: 360px) {
          .cp-card { padding: 22px 14px; }
          .cp-title { font-size: 1.3rem; }
        }
      `}</style>

      <div className="cp-root">
        <Sidebar />
        <div className="cp-main">
          <ToastContainer position="top-right" autoClose={3000} />

          <div className="cp-card">

            {/* Icon */}
            <div className="cp-icon-wrap">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>

            <h2 className="cp-title">Change Password</h2>
            <p className="cp-sub">Keep your account secure with a strong password</p>

            <form onSubmit={handleSubmit}>
              {fields.map(({ name, placeholder, label }) => (
                <div className="cp-field" key={name}>
                  <label className="cp-label">{label}</label>
                  <div className="cp-input-wrap">
                    <input
                      type={showPass[name] ? "text" : "password"}
                      name={name}
                      placeholder={placeholder}
                      value={form[name]}
                      onChange={handleChange}
                      className="cp-input"
                    />
                    <button
                      type="button"
                      className="cp-eye"
                      onClick={() => toggleShow(name)}
                      tabIndex={-1}
                      aria-label={showPass[name] ? "Hide password" : "Show password"}
                    >
                      {showPass[name] ? (
                        <svg viewBox="0 0 24 24">
                          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C7 19 2.73 15.11 1 12c.74-1.48 1.85-2.8 3.22-3.81M9.53 9.53A3.5 3.5 0 0 1 15.47 15.47M1 1l22 22"/>
                          <path d="M10.38 5.08A10.94 10.94 0 0 1 12 5c5 0 9.27 3.89 11 7a11.27 11.27 0 0 1-1.94 2.94"/>
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24">
                          <path d="M1 12S5 5 12 5s11 7 11 7-4 7-11 7S1 12 1 12z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      )}
                    </button>
                  </div>

                  {name === "newPassword" && form.newPassword && (
                    <>
                      <div className="cp-strength-bar">
                        {[1,2,3,4,5].map(i => (
                          <div
                            key={i}
                            className="cp-strength-seg"
                            style={{ background: i <= strength ? strengthColor[strength] : undefined }}
                          />
                        ))}
                      </div>
                      <div className="cp-strength-label" style={{ color: strengthColor[strength] }}>
                        {strengthLabel[strength]}
                      </div>
                    </>
                  )}
                </div>
              ))}

              <div className="cp-divider" />

              <button type="submit" disabled={loading} className="cp-btn">
                <span>
                  {loading && <span className="cp-spinner" />}
                  {loading ? "Updating..." : "Update Password"}
                </span>
              </button>
            </form>

            <p className="cp-footer">
              <svg viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Protected with end-to-end encryption
            </p>
          </div>
        </div>
      </div>
    </>
  );
}