
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate
} from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Compass,
  Target,
  Map,
  BriefcaseBusiness,
  LogOut,
  Sparkles,
  Menu,
  X
} from "lucide-react";
import api from "./api";

function Auth({ mode, onAuth }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const { data } = await api.post(
        `/auth/${mode === "signup" ? "register" : "login"}`,
        form
      );

      if (mode === "signup") {
        window.alert(
          "Account created successfully! Please log in with your new account."
        );
        navigate("/login");
      } else {
        localStorage.setItem("careerpilot_token", data.token);
        onAuth(data.user);
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        "Unable to continue. Check the API connection."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand-mark">
          <Sparkles size={21} />
        </div>

        <p className="eyebrow">YOUR NEXT MOVE STARTS HERE</p>

        <h1>
          {mode === "signup" ? "Create your account" : "Welcome back"}
        </h1>

        <p className="muted">
          A clearer path from your skills to your next opportunity.
        </p>

        <form onSubmit={submit}>
          {mode === "signup" && (
            <label>
              Full name
              <input
                required
                minLength="2"
                value={form.name}
                onChange={e =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Your name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              required
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              required
              minLength="8"
              value={form.password}
              onChange={e =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="At least 8 characters"
            />
          </label>

          {error && <div className="error">{error}</div>}

          <button className="primary full" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "signup"
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="switch">
          {mode === "signup"
            ? "Already have an account?"
            : "New to CareerPilot?"}{" "}
          <a href={mode === "signup" ? "/login" : "/signup"}>
            {mode === "signup" ? "Sign in" : "Create account"}
          </a>
        </p>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobile, setMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("careerpilot_token");

    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then(r => setUser(r.data.user))
      .catch(() => localStorage.removeItem("careerpilot_token"))
      .finally(() => setLoading(false));
  }, []);

  function logout() {
    localStorage.removeItem("careerpilot_token");
    setUser(null);
    navigate("/login");
  }

  if (loading) {
    return <div className="loading">Preparing your career workspace…</div>;
  }

  const nav = [
    ["Overview", "/", LayoutDashboard],
    ["Resume Lab", "/resume", FileText],
    ["Career Explorer", "/careers", Compass],
    ["Skill Gap", "/skills", Target],
    ["Learning Roadmap", "/roadmap", Map],
    ["Job Matches", "/jobs", BriefcaseBusiness]
  ];

  const protectedPage = element =>
    user ? element : <Navigate to="/login" />;

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/" />
          ) : (
            <Auth mode="login" onAuth={setUser} />
          )
        }
      />

      <Route
        path="/signup"
        element={
          user ? (
            <Navigate to="/" />
          ) : (
            <Auth mode="signup" onAuth={setUser} />
          )
        }
      />

      <Route
        path="*"
        element={protectedPage(
          <div className="app-shell">
            <aside className={mobile ? "sidebar open" : "sidebar"}>
              <div className="logo">
                <span>
                  <Sparkles size={19} />
                </span>
                CareerPilot
              </div>

              <p className="nav-label">WORKSPACE</p>

              {nav.map(([label, path, Icon]) => (
                <NavLink
                  end={path === "/"}
                  key={path}
                  to={path}
                  onClick={() => setMobile(false)}
                  className={({ isActive }) =>
                    isActive ? "nav-item active" : "nav-item"
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}

              <div className="side-bottom">
                <div className="user-chip">
                  <div className="avatar">
                    {user?.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <b>{user?.name}</b>
                    <small>{user?.email}</small>
                  </div>
                </div>

                <button className="logout" onClick={logout}>
                  <LogOut size={16} />
                  Sign out
                </button>
              </div>
            </aside>

            <main className="main">
              <header className="topbar">
                <button
                  className="mobile-menu"
                  onClick={() => setMobile(!mobile)}
                >
                  {mobile ? <X /> : <Menu />}
                </button>

                <div>
                  <span className="eyebrow">
                    CAREER INTELLIGENCE PLATFORM
                  </span>
                  <h2>Build your next chapter</h2>
                </div>

                <div className="top-avatar">
                  {user?.name?.[0]?.toUpperCase()}
                </div>
              </header>

              <div className="content">
                <Routes>
                  <Route
                    path="/"
                    element={<Dashboard user={user} />}
                  />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/roadmap" element={<Roadmap />} />
                  <Route path="/jobs" element={<Jobs />} />
                </Routes>
              </div>
            </main>
          </div>
        )}
      />
    </Routes>
  );
}

function PageHead({ tag, title, desc }) {
  return (
    <div className="page-head">
      <p className="eyebrow">{tag}</p>
      <h1>{title}</h1>
      <p className="muted">{desc}</p>
    </div>
  );
}

function Dashboard({ user }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    api
      .get("/dashboard")
      .then(r => setData(r.data.overview))
      .catch(e =>
        setErr(e.response?.data?.message || "Could not load overview")
      );
  }, []);

  return (
    <>
      <PageHead
        tag="YOUR OVERVIEW"
        title={`Good to see you, ${user?.name?.split(" ")[0] || "there"}.`}
        desc="Your career progress, skills and next steps — all in one place."
      />

      <div className="hero">
        <div>
          <span className="hero-pill">
            <Sparkles size={14} /> CAREER CLARITY, BUILT AROUND YOU
          </span>

          <h2>
            Turn what you know
            <br />
            into where you can go.
          </h2>

          <p>
            Analyse your resume, discover relevant roles and create a
            practical plan to close your skill gaps.
          </p>

          <a className="hero-btn" href="/resume">
            Analyse my resume <span>→</span>
          </a>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orb-core">
            <Sparkles size={35} />
          </div>
          <div className="float-card fc-one">✦ Skills insight</div>
          <div className="float-card fc-two">↗ Career growth</div>
        </div>
      </div>

      {err && <div className="error">{err}</div>}

      <div className="stat-grid">
        {[
          ["Skills identified", data?.skillsCount ?? "—", "From your profile"],
          ["Resumes analysed", data?.resumeCount ?? "—", "Uploaded documents"],
          ["Career paths", data?.availableRoles ?? "—", "Explore your options"]
        ].map(([a, b, c]) => (
          <div className="stat-card" key={a}>
            <span>{a}</span>
            <strong>{b}</strong>
            <small>{c}</small>
          </div>
        ))}
      </div>

      <div className="section-title">
        <div>
          <p className="eyebrow">GET STARTED</p>
          <h2>Your career toolkit</h2>
        </div>
      </div>

      <div className="tool-grid">
        {[
          ["01", "Resume Lab", "Extract skills and understand your current profile.", "/resume"],
          ["02", "Career Explorer", "Find roles that align with your strengths.", "/careers"],
          ["03", "Skill Gap", "See what you know and what to learn next.", "/skills"],
          ["04", "Learning Roadmap", "Turn missing skills into weekly action.", "/roadmap"]
        ].map(([n, t, d, l]) => (
          <a className="tool-card" href={l} key={n}>
            <span className="tool-no">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <span className="arrow">Explore ↗</span>
          </a>
        ))}
      </div>
    </>
  );
}

function ResumePage() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(e) {
    e.preventDefault();
    if (!file) return;

    const body = new FormData();
    body.append("resume", file);

    setBusy(true);
    setError("");

    try {
      const r = await api.post("/resumes", body);
      setResult(r.data.resume);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Upload failed. Ensure the file is a text-readable PDF."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHead
        tag="PROFILE INTELLIGENCE"
        title="Resume Lab"
        desc="Upload a PDF resume to identify skills and build a clearer picture of your strengths."
      />

      <div className="panel upload-panel">
        <div className="upload-icon">
          <FileText size={28} />
        </div>

        <h2>Bring your experience into focus</h2>
        <p className="muted">PDF only · Maximum file size 5 MB</p>

        <form onSubmit={upload}>
          <label className="file-drop">
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={e => setFile(e.target.files[0])}
            />
            <strong>
              {file ? file.name : "Choose your resume PDF"}
            </strong>
            <small>
              {file ? "Ready to analyse" : "Click to browse your files"}
            </small>
          </label>

          <button className="primary" disabled={!file || busy}>
            {busy ? "Analysing…" : "Analyse resume"}
          </button>
        </form>

        {error && <div className="error">{error}</div>}
      </div>

      {result && (
        <div className="panel result-panel">
          <p className="eyebrow">ANALYSIS COMPLETE</p>
          <h2>Skills found in your resume</h2>

          <div className="chips">
            {result.extractedSkills.length ? (
              result.extractedSkills.map(s => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))
            ) : (
              <p>
                No matching skills detected. Try a text-based PDF with
                clearly written skill names.
              </p>
            )}
          </div>

          <p className="muted">
            This starter uses transparent keyword matching. Review the
            extracted skills before relying on them.
          </p>
        </div>
      )}
    </>
  );
}

function Careers() {
  const [items, setItems] = useState([]);
  const [rec, setRec] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/careers")
      .then(r => setItems(r.data.careers))
      .catch(e =>
        setError(e.response?.data?.message || "Could not load roles")
      );

    api
      .post("/careers/recommend")
      .then(r => setRec(r.data.recommendations))
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHead
        tag="EXPLORE POSSIBILITIES"
        title="Career Explorer"
        desc="Explore career paths and see how your current skills align with each role."
      />

      <div className="section-title">
        <div>
          <p className="eyebrow">PERSONALISED SIGNALS</p>
          <h2>Top role matches</h2>
        </div>
      </div>

      <div className="role-grid">
        {rec.map(r => (
          <RoleCard key={r._id} role={r} />
        ))}
      </div>

      <div className="section-title">
        <div>
          <p className="eyebrow">THE LANDSCAPE</p>
          <h2>Explore all career paths</h2>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="role-grid">
        {items.map(r => (
          <RoleCard key={r._id} role={r} />
        ))}
      </div>
    </>
  );
}

function RoleCard({ role }) {
  return (
    <div className="role-card">
      <span className="role-category">{role.category}</span>
      <h3>{role.title}</h3>
      <p>{role.description}</p>

      <div className="chips">
        {role.skills.slice(0, 5).map(s => (
          <span className="chip" key={s}>
            {s}
          </span>
        ))}
      </div>

      {role.matchPercent !== undefined && (
        <div className="match">
          <div>
            <span>Skill alignment</span>
            <b>{role.matchPercent}%</b>
          </div>
          <div className="bar">
            <i style={{ width: `${role.matchPercent}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

function Skills() {
  const [roles, setRoles] = useState([]);
  const [roleId, setRoleId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/careers")
      .then(r => setRoles(r.data.careers))
      .catch(() => setError("Could not load career roles"));
  }, []);

  async function analyse() {
    if (!roleId) {
      setError("Please select a career role first.");
      return;
    }

    try {
      const r = await api.post("/skills/gap", { roleId });
      setResult(r.data.analysis);
      setError("");
    } catch (e) {
      setError(e.response?.data?.message || "Analysis failed");
    }
  }

  return (
    <>
      <PageHead
        tag="GROW WITH INTENTION"
        title="Skill Gap Analysis"
        desc="Select the career role you want to pursue. We will compare its required skills with your current profile."
      />

      <div className="panel skill-selector">
        <label htmlFor="career-role-select">
          Select your target career role
        </label>

        <select
          id="career-role-select"
          value={roleId}
          onChange={e => {
            setRoleId(e.target.value);
            setResult(null);
            setError("");
          }}
        >
          <option value="">-- Select a career role --</option>

          {roles.map(r => (
            <option value={r._id} key={r._id}>
              {r.title}
            </option>
          ))}
        </select>

        <p className="muted">
          Choose a role from the dropdown to view the skills required
          for that career.
        </p>

        <button
          className="primary"
          disabled={!roleId}
          onClick={analyse}
        >
          Analyse skill gap
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {result && (
        <div className="panel gap-result">
          <div className="readiness">
            <strong>{result.readiness}%</strong>
            <span>skill readiness for {result.role}</span>
          </div>

          <div className="bar large">
            <i style={{ width: `${result.readiness}%` }} />
          </div>

          <div className="two-col">
            <div>
              <h3 className="green">
                Skills you already have · {result.matched.length}
              </h3>
              <div className="chips">
                {result.matched.map(s => (
                  <span className="chip success" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="orange">
                Skills to build · {result.missing.length}
              </h3>
              <div className="chips">
                {result.missing.map(s => (
                  <span className="chip warning" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Roadmap() {
  const [roles, setRoles] = useState([]);
  const [roleId, setRoleId] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get("/careers")
      .then(r => setRoles(r.data.careers))
      .catch(() => setError("Could not load career roles"));
  }, []);

  async function loadRoadmap() {
    if (!roleId) {
      setError("Please select a career role first.");
      return;
    }

    setBusy(true);
    setError("");
    setData(null);

    try {
      const r = await api.get(`/roadmap?roleId=${roleId}`);
      setData(r.data);
    } catch (e) {
      setError(
        e.response?.data?.message || "Could not load roadmap"
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHead
        tag="MAKE PROGRESS VISIBLE"
        title="Your learning roadmap"
        desc="Choose your target career role to get a learning plan based on the skills you need to develop."
      />

      <div className="panel skill-selector">
        <label htmlFor="roadmap-role">
          Select your target career role
        </label>

        <select
          id="roadmap-role"
          value={roleId}
          onChange={e => {
            setRoleId(e.target.value);
            setData(null);
            setError("");
          }}
        >
          <option value="">-- Select a career role --</option>

          {roles.map(role => (
            <option key={role._id} value={role._id}>
              {role.title}
            </option>
          ))}
        </select>

        <p className="muted">
          Select a career role to create a weekly learning plan.
        </p>

        <button
          className="primary"
          disabled={!roleId || busy}
          onClick={loadRoadmap}
        >
          {busy ? "Generating roadmap..." : "Generate roadmap"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {data && (
        <div className="panel">
          <p className="eyebrow">YOUR LEARNING PLAN</p>
          <h2>{data.targetRole}</h2>

          {data.roadmap.length ? (
            data.roadmap.map((item, i) => (
              <div className="road-item" key={item.skill}>
                <div className="road-number">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div>
                  <span className="eyebrow">
                    WEEK {item.week}
                  </span>
                  <h3>{item.skill}</h3>
                  <p>{item.task}</p>
                </div>

                <span className="status">To learn</span>
              </div>
            ))
          ) : (
            <p className="muted">
              No missing skills found for this role. Great work!
            </p>
          )}
        </div>
      )}
    </>
  );
}

function Jobs() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/jobs/matches")
      .then(r => setData(r.data))
      .catch(e =>
        setError(
          e.response?.data?.message || "Could not load job matches"
        )
      );
  }, []);

  return (
    <>
      <PageHead
        tag="OPPORTUNITY RADAR"
        title="Job Matches"
        desc="See sample opportunities ranked against the skills in your profile."
      />

      <div className="notice">
        Demo data only · These are sample listings, not verified live vacancies.
      </div>

      {error && <div className="error">{error}</div>}

      <div className="job-list">
        {data?.matches.map(j => (
          <div className="job-card" key={j.id}>
            <div className="job-icon">
              <BriefcaseBusiness />
            </div>

            <div className="job-info">
              <h3>{j.title}</h3>
              <p>{j.company} · {j.location}</p>

              <div className="chips">
                {j.matchedSkills.map(s => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="job-match">
              <b>{j.matchPercent}%</b>
              <small>skill match</small>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
