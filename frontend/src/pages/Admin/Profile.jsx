import { useEffect, useState, useRef } from "react";
import API from "../../api/axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Sidebar } from "../../components/Sidebar";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getInitials = (name = "") =>
  name
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// ─── Styles ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Instrument+Sans:wght@400;500;600&display=swap');

  .profile-root * { box-sizing: border-box; }

  .profile-root {
    --bg:      #eef2ff;
    --surface: #ffffff;
    --surface2:#f5f7ff;
    --border:  rgba(99,102,241,0.12);
    --border2: rgba(99,102,241,0.2);
    --accent:  #6366f1;
    --accent2: #8b5cf6;
    --text:    #1e1b4b;
    --muted:   #9ca3af;
    --muted2:  #6b7280;
    --green:   #10B981;
    font-family: 'Instrument Sans', sans-serif;
    color: var(--text);
  }

  @keyframes pr-fadeUp  { from { opacity:0; transform:translateY(14px) } to { opacity:1; transform:translateY(0) } }
  @keyframes pr-spin    { to { transform: rotate(360deg) } }
  @keyframes pr-shimmer { 0% { background-position:200% center } 100% { background-position:-200% center } }
  @keyframes pr-popIn   { from { transform:scale(0.92); opacity:0 } to { transform:scale(1); opacity:1 } }

  .pr-anim  { animation: pr-fadeUp 0.45s cubic-bezier(0.16,1,0.3,1) both }
  .pr-spin  { animation: pr-spin   0.7s  linear infinite; display:inline-block }
  .pr-popin { animation: pr-popIn  0.35s cubic-bezier(0.16,1,0.3,1) }

  /* Skeleton */
  .pr-skeleton {
    background: linear-gradient(90deg, #e0e7ff 25%, #c7d2fe 50%, #e0e7ff 75%);
    background-size: 200% 100%;
    animation: pr-shimmer 1.4s infinite;
    border-radius: 8px;
  }

  /* Card */
  .pr-card {
    background: var(--surface);
    border: 1px solid var(--border2);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(99,102,241,0.08), 0 1px 4px rgba(0,0,0,0.04);
  }
  .pr-card-grid {
    display: grid;
    grid-template-columns: 260px 1fr;
  }

  /* Left panel */
  .pr-left {
    padding: 36px 24px;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: center;
    background: linear-gradient(180deg, #f5f7ff 0%, #ffffff 100%);
  }

  /* Avatar */
  .pr-av-wrap  { position: relative; margin-bottom: 18px }
  .pr-av-ring  {
    width: 100px; height: 100px; border-radius: 50%;
    padding: 3px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .pr-av-ring:hover { transform: scale(1.04); box-shadow: 0 0 0 6px rgba(99,102,241,0.12) }
  .pr-av-inner {
    width: 100%; height: 100%; border-radius: 50%;
    overflow: hidden; background: #e0e7ff;
    border: 2px solid #fff;
    display: flex; align-items: center; justify-content: center;
  }
  .pr-av-inner img { width:100%; height:100%; object-fit:cover; display:block }
  .pr-av-initials  {
    font-family: 'Syne', sans-serif;
    font-size: 30px; font-weight: 800; color: var(--accent);
  }
  .pr-av-edit {
    position: absolute; bottom: 2px; right: 2px;
    width: 28px; height: 28px; border-radius: 50%;
    background: var(--accent); border: 2px solid #fff;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: transform 0.15s;
    box-shadow: 0 2px 8px rgba(99,102,241,0.3);
  }
  .pr-av-edit:hover { transform: scale(1.12) }
  .pr-av-edit svg  { width:13px; height:13px; color:#fff }

  .pr-username  { font-family:'Syne',sans-serif; font-size:16px; font-weight:700; color:var(--text); text-align:center; margin-bottom:3px }
  .pr-useremail { font-size:12px; color:var(--muted); text-align:center; margin-bottom:16px }

  .pr-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 14px; border-radius: 20px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase;
    background: rgba(99,102,241,0.08); color: var(--accent);
    border: 1px solid rgba(99,102,241,0.18);
    margin-bottom: 28px;
  }
  .pr-badge-dot { width:6px; height:6px; border-radius:50%; background:var(--accent) }

  /* Stats */
  .pr-stats { width:100%; display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:auto }
  .pr-stat  {
    background: #f0f4ff; border: 1px solid var(--border);
    border-radius: 10px; padding: 12px; text-align: center;
  }
  .pr-stat-val   { font-family:'Syne',sans-serif; font-size:16px; font-weight:700; color:var(--text); margin-bottom:2px }
  .pr-stat-label { font-size:10px; color:var(--muted); text-transform:uppercase; letter-spacing:0.5px }

  /* Right panel */
  .pr-right { padding: 32px 28px; background: #fff; }

  .pr-section-label {
    font-size:10.5px; font-weight:600; color:var(--muted2);
    text-transform:uppercase; letter-spacing:1px;
    margin-bottom:20px;
    display:flex; align-items:center; gap:10px;
  }
  .pr-section-label::after { content:''; flex:1; height:1px; background:#e5e7eb }

  .pr-row   { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px }
  .pr-field { display:flex; flex-direction:column; gap:7px; margin-bottom:20px }
  .pr-label {
    font-size:12px; font-weight:600; color:#374151;
    display:flex; align-items:center; gap:6px;
  }
  .pr-locked {
    font-size:10px; padding:2px 7px; border-radius:4px;
    background:#f3f4f6; color:#9ca3af;
    border:1px solid #e5e7eb; margin-left:4px;
  }

  .pr-input {
    width:100%; background:#f9fafb; border:1.5px solid #e5e7eb;
    border-radius:10px; padding:11px 14px;
    font-size:14px; color:#111827; font-family:inherit; outline:none;
    transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
  }
  .pr-input::placeholder { color: #d1d5db }
  .pr-input:hover:not(:disabled) { border-color: rgba(99,102,241,0.4) }
  .pr-input:focus {
    border-color: var(--accent);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
  }
  .pr-input:disabled { color:#9ca3af; cursor:not-allowed; border-color:#f3f4f6; background:#fafafa }

  /* Upload zone */
  .pr-upload {
    border: 1.5px dashed #d1d5db; border-radius: 10px;
    padding: 18px; text-align: center; cursor: pointer;
    transition: all 0.2s; margin-bottom: 8px;
    background: #fafafa;
  }
  .pr-upload:hover { border-color: var(--accent); background: rgba(99,102,241,0.03) }
  .pr-upload.active { border-color: var(--green); background: rgba(16,185,129,0.04) }
  .pr-upload p  { font-size:13px; color:#6b7280; margin-top:8px }
  .pr-upload span { color:var(--accent); font-weight:500 }
  .pr-upload small { font-size:11px; color:#9ca3af; margin-top:3px; display:block }

  /* Footer */
  .pr-footer {
    display:flex; align-items:center; justify-content:space-between;
    flex-wrap:wrap; gap:12px;
    margin-top:28px; padding-top:20px; border-top:1px solid #f3f4f6;
  }
  .pr-last-updated { font-size:12px; color:#9ca3af }
  .pr-btn-group    { display:flex; gap:10px }

  .pr-btn-cancel {
    padding:10px 20px; background:transparent; color:#6b7280;
    border:1px solid #e5e7eb; border-radius:10px;
    font-size:14px; font-weight:500; cursor:pointer; font-family:inherit;
    transition:all 0.15s;
  }
  .pr-btn-cancel:hover { background:#f9fafb; color:#374151; border-color:#d1d5db }

  .pr-btn-save {
    display:flex; align-items:center; gap:8px;
    padding:10px 24px; background:var(--accent); color:#fff;
    border:none; border-radius:10px;
    font-size:14px; font-weight:600; cursor:pointer; font-family:inherit;
    transition:all 0.2s;
    box-shadow: 0 2px 12px rgba(99,102,241,0.25);
  }
  .pr-btn-save:hover:not(:disabled) {
    background:#4f46e5;
    transform:translateY(-1px);
    box-shadow: 0 8px 24px rgba(99,102,241,0.3);
  }
  .pr-btn-save:active:not(:disabled) { transform:translateY(0); box-shadow:none }
  .pr-btn-save:disabled {
    background:#e5e7eb; color:#9ca3af;
    cursor:not-allowed; transform:none; box-shadow:none;
  }

  /* ─── Layout helpers ──────────────────────────────────────────────────────── */

  /* Main page wrapper */
  .pr-page-wrap {
    display: flex;
    min-height: 100vh;
    background: #eef2ff;
  }

  /* Content area — offset for sidebar */
  .pr-content {
    flex: 1;
    margin-left: 256px; /* 64 * 4 = ml-64 */
    padding: 32px;
    transition: margin-left 0.3s;
  }

  /* ─── Responsive breakpoints ─────────────────────────────────────────────── */

  /* Large tablets (≤1024px): shrink sidebar offset a bit */
  @media (max-width: 1024px) {
    .pr-content {
      margin-left: 220px;
      padding: 24px;
    }
    .pr-card-grid {
      grid-template-columns: 220px 1fr;
    }
    .pr-left {
      padding: 28px 16px;
    }
    .pr-right {
      padding: 24px 20px;
    }
  }

  /* Tablets (≤768px): stack card panels, collapsed sidebar */
  @media (max-width: 768px) {
    .pr-content {
      margin-left: 0;
      padding: 16px;
    }
    .pr-card-grid {
      grid-template-columns: 1fr;
    }
    .pr-left {
      border-right: none;
      border-bottom: 1px solid var(--border);
      padding: 28px 20px;
    }
    .pr-right {
      padding: 24px 20px;
    }
    .pr-row {
      grid-template-columns: 1fr;
    }
    .pr-stats {
      max-width: 320px;
    }
    .pr-footer {
      flex-direction: column;
      align-items: flex-start;
    }
    .pr-btn-group {
      width: 100%;
      justify-content: flex-end;
    }
  }

  /* Small phones (≤480px) */
  @media (max-width: 480px) {
    .pr-content {
      padding: 12px;
    }
    .pr-card {
      border-radius: 14px;
    }
    .pr-left {
      padding: 24px 16px;
    }
    .pr-right {
      padding: 20px 16px;
    }
    .pr-av-ring {
      width: 88px;
      height: 88px;
    }
    .pr-av-initials {
      font-size: 26px;
    }
    .pr-username {
      font-size: 15px;
    }
    .pr-stats {
      max-width: 100%;
    }
    .pr-btn-cancel,
    .pr-btn-save {
      padding: 10px 16px;
      font-size: 13px;
    }
    h1 {
      font-size: 18px !important;
    }
  }

  /* Very small phones (≤360px) */
  @media (max-width: 360px) {
    .pr-btn-group {
      flex-direction: column;
    }
    .pr-btn-cancel,
    .pr-btn-save {
      width: 100%;
      justify-content: center;
    }
  }
`;

// ─── Icons ────────────────────────────────────────────────────────────────────
const CameraIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const UserIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const MailIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const ShieldIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const UploadIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
const SpinIcon = () => (
  <span className="pr-spin">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  </span>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/users/profile");
        setUser(res.data);
        setName(res.data.name);
        setPreview(res.data.image || "");
      } catch {
        toast.error("Failed to load profile");
      }
    };
    fetchProfile();
  }, []);

  useEffect(() => {
    if (!user) return;
    setIsDirty(name !== user.name || !!image);
  }, [name, image, user]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isDirty) return;

    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      if (image) formData.append("image", image);

      const res = await API.put("/users/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Profile updated!");

      setUser(res.data.user);
      setPreview(res.data.user.image || "");
      setImage(null);
      setFileName("");
      setIsDirty(false);

      sessionStorage.setItem("name", res.data.user.name);
      sessionStorage.setItem("image", res.data.user.image);

      window.dispatchEvent(new Event("userUpdated"));
    } catch (err) {
      toast.error(err?.response?.data?.msg || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  // ── Loading skeleton ───────────────────────────────────────────────────────
  if (!user) {
    return (
      <>
        <style>{css}</style>
        <div className="profile-root">
          <div className="pr-page-wrap">
            <Sidebar />
            <div className="pr-content" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid rgba(99,102,241,0.15)",
                  borderRadius: 20,
                  padding: "2.5rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  width: 280,
                  boxShadow: "0 4px 24px rgba(99,102,241,0.08)",
                }}
              >
                <div className="pr-skeleton" style={{ width: 96, height: 96, borderRadius: "50%" }} />
                <div className="pr-skeleton" style={{ width: 150, height: 18 }} />
                <div className="pr-skeleton" style={{ width: 110, height: 13 }} />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  const isAdmin = user.role === "admin";
  const initials = getInitials(name || user.name);

  return (
    <>
      <style>{css}</style>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
        toastStyle={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          color: "#1e1b4b",
          fontFamily: "'Instrument Sans', sans-serif",
          fontSize: 13,
          boxShadow: "0 4px 20px rgba(99,102,241,0.1)",
        }}
      />

      <div className="profile-root">
        <div className="pr-page-wrap">
          <Sidebar />

          <div className="pr-content pr-anim">
            {/* Breadcrumb */}
            <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 12, display: "flex", gap: 6 }}>
              <span>Home</span>
              <span>/</span>
              <span style={{ color: "#6366f1", fontWeight: 500 }}>Profile</span>
            </div>

            {/* Page title */}
            <div style={{ marginBottom: 28 }}>
              <h1
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#1e1b4b",
                  marginBottom: 4,
                }}
              >
                Account Settings
              </h1>
              <p style={{ fontSize: 13, color: "#9ca3af" }}>
                Manage your profile information and preferences
              </p>
            </div>

            {/* Main card */}
            <div className="pr-card">
              <div className="pr-card-grid">
                {/* ── Left panel ── */}
                <div className="pr-left">
                  <div className="pr-av-wrap pr-popin">
                    <div
                      className="pr-av-ring"
                      onClick={() => fileRef.current?.click()}
                      title="Change photo"
                    >
                      <div className="pr-av-inner">
                        {preview ? (
                          <img src={preview} alt="avatar" />
                        ) : (
                          <span className="pr-av-initials">{initials}</span>
                        )}
                      </div>
                    </div>
                    <div className="pr-av-edit" onClick={() => fileRef.current?.click()}>
                      <CameraIcon />
                    </div>
                  </div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleImage}
                  />

                  <div className="pr-username">{name || user.name}</div>
                  <div className="pr-useremail">{user.email}</div>

                  <div className="pr-badge">
                    <div className="pr-badge-dot" />
                    {isAdmin ? "Administrator" : "User"}
                  </div>

                  <div className="pr-stats">
                    <div className="pr-stat">
                      <div className="pr-stat-val">142</div>
                      <div className="pr-stat-label">Actions</div>
                    </div>
                    <div className="pr-stat">
                      <div className="pr-stat-val">38</div>
                      <div className="pr-stat-label">Days</div>
                    </div>
                    <div className="pr-stat" style={{ gridColumn: "1/-1" }}>
                      <div className="pr-stat-val" style={{ color: "#10B981" }}>Active</div>
                      <div className="pr-stat-label">Account status</div>
                    </div>
                  </div>
                </div>

                {/* ── Right panel ── */}
                <div className="pr-right">
                  <div className="pr-section-label">Personal information</div>

                  <form onSubmit={handleSubmit}>
                    <div className="pr-row">
                      <div className="pr-field" style={{ marginBottom: 0 }}>
                        <label className="pr-label">
                          <UserIcon /> Full Name
                        </label>
                        <input
                          className="pr-input"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div className="pr-field" style={{ marginBottom: 0 }}>
                        <label className="pr-label">
                          <MailIcon /> Email Address
                        </label>
                        <input
                          className="pr-input"
                          type="email"
                          value={user.email}
                          disabled
                        />
                      </div>
                    </div>

                    <div className="pr-field" style={{ marginTop: 20 }}>
                      <label className="pr-label">
                        <ShieldIcon /> Role
                        <span className="pr-locked">locked</span>
                      </label>
                      <input
                        className="pr-input"
                        type="text"
                        value={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        disabled
                      />
                    </div>

                    <div className="pr-section-label" style={{ marginTop: 28 }}>
                      Profile photo
                    </div>

                    <div
                      className={`pr-upload${fileName ? " active" : ""}`}
                      onClick={() => fileRef.current?.click()}
                    >
                      <UploadIcon />
                      {fileName ? (
                        <p><span>{fileName}</span> selected ✓</p>
                      ) : (
                        <p>Drag & drop or <span>browse</span> to upload</p>
                      )}
                      <small>JPG, PNG, WEBP · Max 5 MB</small>
                    </div>

                    <div className="pr-footer">
                      <span className="pr-last-updated">
                        Last updated: {formatDate(user.updatedAt)}
                      </span>
                      <div className="pr-btn-group">
                        <button
                          type="button"
                          className="pr-btn-cancel"
                          onClick={() => {
                            setName(user.name);
                            setImage(null);
                            setFileName("");
                            setPreview(user.image || "");
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="pr-btn-save"
                          disabled={saving || !isDirty}
                        >
                          {saving ? (
                            <><SpinIcon /> Saving…</>
                          ) : (
                            <><CheckIcon /> Save changes</>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}