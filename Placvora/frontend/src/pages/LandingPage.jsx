
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Sparkles, BriefcaseBusiness,
  GraduationCap, Building2, Target, FileText, ChartNoAxesCombined,
  CheckCircle2, Bell, Search, ChevronRight, Zap, Users, TrendingUp,
  BrainCircuit, ShieldCheck, BarChart3, CircleHelp, Command, MoveUpRight,
  Layers3, Activity, CalendarDays, ChevronDown, Play, Star
} from "lucide-react";

const features = [
  { icon: Target, title: "Smart job matching", description: "See how your skills line up with real opportunities and focus your effort where it matters.", tag: "AI-powered insights" },
  { icon: BrainCircuit, title: "Career intelligence", description: "Turn your strengths and skill gaps into a clear, actionable plan for your next step.", tag: "Personalized growth" },
  { icon: BriefcaseBusiness, title: "Placement management", description: "Keep applications, interview rounds and placement activity organized in one workspace.", tag: "One clear journey" },
  { icon: Users, title: "Connected campus network", description: "Bring students, placement teams and recruiters into one coordinated ecosystem.", tag: "Built for colleges" },
  { icon: FileText, title: "Interview knowledge hub", description: "Prepare with company-focused questions and learn from shared interview experiences.", tag: "Prepare with purpose" },
  { icon: ChartNoAxesCombined, title: "Placement analytics", description: "Understand hiring trends and placement progress through clear, useful reporting.", tag: "Decisions backed by data" },
];

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="Placvora home">
      <span className="brand-mark"><Layers3 size={20} strokeWidth={2.4} /></span>
      <span>plac<span>vora</span></span>
    </a>
  );
}

function ChartPreview() {
  return (
    <div className="chart-card">
      <div className="chart-head">
        <div>
          <span className="eyebrow">PLACEMENT OVERVIEW</span>
          <h3>Career momentum</h3>
        </div>
        <button className="period">Last 12 months <ChevronDown size={14} /></button>
      </div>

      <div className="chart-total">
        <strong>+38.6%</strong>
        <span><TrendingUp size={14} /> Growth trend</span>
      </div>

      <div className="chart-wrap">
        <div className="chart-y">
          <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
        </div>
        <div className="chart-area">
          <div className="chart-grid"><i /><i /><i /><i /><i /></div>
          <svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Illustrative upward trend chart">
            <defs>
              <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#9b7bff" stopOpacity=".34" />
                <stop offset="100%" stopColor="#9b7bff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 150 C30 143 35 124 55 130 S95 115 109 119 S143 90 164 103 S198 96 218 84 S250 101 273 78 S310 69 327 76 S360 55 382 63 S414 48 436 51 S470 29 491 39 S532 23 545 26 S578 12 600 8 L600 190 L0 190Z" fill="url(#areaFill)" />
            <path d="M0 150 C30 143 35 124 55 130 S95 115 109 119 S143 90 164 103 S198 96 218 84 S250 101 273 78 S310 69 327 76 S360 55 382 63 S414 48 436 51 S470 29 491 39 S532 23 545 26 S578 12 600 8" fill="none" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="600" cy="8" r="5" fill="#d8c9ff" stroke="#8b5cf6" strokeWidth="3" />
          </svg>
        </div>
      </div>

      <div className="chart-months">
        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
        <span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
        <span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
      </div>

      <div className="chart-legend">
        <span><i /> Placement activity</span>
        <span className="muted-legend">Illustrative preview · Sample data</span>
      </div>
    </div>
  );
}

function DashboardPreview() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="dashboard-shell" style={{ position: "relative", overflow: "visible" }}>
      <div className="dashboard-top">
        <div className="window-dots"><i /><i /><i /></div>
        <span>PLACVORA / OVERVIEW</span>
        <div className="dash-avatar">S</div>
      </div>

      <div className="dash-layout">
        <aside className="dash-side">
          <div className="mini-logo"><Layers3 size={17} /></div>
          {[BarChart3, BriefcaseBusiness, GraduationCap, FileText, CalendarDays].map((Icon, i) => (
            <span className={i === 0 ? "selected" : ""} key={i}>
              <Icon size={16} />
            </span>
          ))}
          <div className="side-bottom"><CircleHelp size={16} /></div>
        </aside>

        <div className="dash-main">
          <div className="dash-welcome" style={{ position: "relative", zIndex: 1 }}>
            <div>
              <small>{today.toUpperCase()}</small>
              <h3>Good morning, Alex <span>✦</span></h3>
              <p>Your next opportunity is closer than you think.</p>
            </div>
            <div className="dash-bell"><Bell size={16} /><i /></div>
          </div>

          <div className="metric-grid">
            <div className="metric">
              <span>Profile strength</span>
              <strong>86<small>%</small></strong>
              <div className="progress"><i style={{ width: "86%" }} /></div>
              <em>↑ 12% this month</em>
            </div>

            <div className="metric">
              <span>Matched roles</span>
              <strong>24</strong>
              <em className="positive">8 new this week</em>
              <div className="metric-icon"><Target size={17} /></div>
            </div>

            <div className="metric">
              <span>Applications</span>
              <strong>08</strong>
              <em>3 in progress</em>
              <div className="metric-icon"><BriefcaseBusiness size={17} /></div>
            </div>
          </div>

          <div className="placement-insights" style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "12px",
            margin: "16px 0",
          }}>
            <div style={{
              padding: "15px",
              borderRadius: "14px",
              background: "rgba(139, 92, 246, 0.12)",
              border: "1px solid rgba(167, 139, 250, 0.25)",
            }}>
              <span style={{ color: "#c4b5fd", fontSize: "11px" }}>PLACEMENT MATCH SCORE</span>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#c4b5fd", marginTop: "5px" }}>87%</div>
              <div style={{ fontSize: "11px", color: "#86efac" }}>
                <CheckCircle2 size={12} style={{ display: "inline", verticalAlign: "middle" }} /> Strong profile match
              </div>
            </div>

            <div style={{
              padding: "15px",
              borderRadius: "14px",
              background: "rgba(249, 115, 22, 0.09)",
              border: "1px solid rgba(251, 146, 60, 0.22)",
            }}>
              <span style={{ color: "#fdba74", fontSize: "11px" }}>SKILL GAP ANALYSIS</span>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#fdba74", marginTop: "5px" }}>3 Skills</div>
              <div style={{ fontSize: "11px", color: "#cbd5e1" }}>Skills to improve</div>
            </div>
          </div>

          <div className="dash-chart-row">
            <ChartPreview />

            <div className="activity-card">
              <div className="activity-title">
                <b>Next steps</b>
                <span>View all <ArrowUpRight size={12} /></span>
              </div>

              <div className="activity-item">
                <i className="activity-purple"><FileText size={14} /></i>
                <div><b>Update your resume</b><small>Make your profile stand out</small></div>
              </div>

              <div className="activity-item">
                <i className="activity-blue"><Search size={14} /></i>
                <div><b>Explore 8 new roles</b><small>Matched to your skills</small></div>
              </div>

              <div className="activity-item">
                <i className="activity-green"><CalendarDays size={14} /></i>
                <div><b>Interview prep</b><small>Keep your momentum going</small></div>
              </div>

              <div className="readiness">
                <div><span>Career readiness</span><b>Good progress</b></div>
                <div className="readiness-ring">78%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="float-note note-one" style={{
        position: "absolute",
        top: "-24px",
        right: "-18px",
        zIndex: 5,
      }}>
        <span><TrendingUp size={16} /></span>
        <div>
          <b>On the right track</b>
          <small>Your profile is getting stronger</small>
        </div>
      </div>

      <div className="float-note note-two">
        <span><Zap size={16} /></span>
        <div>
          <b>24 smart matches</b>
          <small>Opportunities picked for you</small>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site" id="top">
      <header className="navbar">
        <nav className="nav-inner">
          <Logo />

          <div className="nav-links">
            <a href="#features">Platform</a>
            <a href="#how-it-works">How it works</a>
            <a href="#insights">Insights</a>
            <a href="#about">About</a>
          </div>

          <div className="nav-actions">
            <a className="login-link" href="/student-auth?mode=login">Sign in</a>
            <a className="button button-primary nav-cta" href="/student-auth">
              Explore Placvora <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-menu">
            <a onClick={closeMenu} href="#features">Platform</a>
            <a onClick={closeMenu} href="#how-it-works">How it works</a>
            <a onClick={closeMenu} href="#insights">Insights</a>
            <a onClick={closeMenu} href="#about">About</a>
            <a onClick={closeMenu} href="/student-auth?mode=login">Sign in</a>
            <a onClick={closeMenu} href="/student-auth" className="button button-primary">
              Explore Placvora <ArrowRight size={16} />
            </a>
          </div>
        )}
      </header>

      <main>
        <section className="hero">
          <div className="hero-orb orb-a" />
          <div className="hero-orb orb-b" />
          <div className="hero-grid" />

          <div className="hero-inner">
            <div className="hero-copy">
              <div className="pill">
                <span className="live-dot" />
                THE FUTURE OF CAMPUS CAREERS <Sparkles size={13} />
              </div>

              <h1>
                Make your next move<br />
                your <span className="gradient-text">best move.</span>
              </h1>

              <p className="hero-description" style={{ color: "#cbd5e1" }}>
                One intelligent space to discover opportunities, build career confidence and turn your potential into progress.
              </p>

              <div className="hero-buttons" style={{ flexWrap: "wrap", gap: "12px" }}>
                <a href="/student-auth" className="button button-primary">
                  <GraduationCap size={17} /> I'm a Student
                </a>

                <a href="/recruiter-auth" className="button button-ghost" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                  <BriefcaseBusiness size={17} /> I'm a Recruiter
                </a>

                <a href="/tpo" className="button button-ghost" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                  <Building2 size={17} /> I'm a TPO
                </a>
              </div>

              <div className="hero-proof">
                <div className="proof-avatars">
                  <i>A</i><i>R</i><i>K</i><i>+</i>
                </div>
                <div>
                  <b>Built around your next step</b>
                  <small>Students · Colleges · Recruiters</small>
                </div>
                <div className="proof-divider" />
                <div className="proof-stars">
                  <span>★★★★★</span>
                  <small>One connected ecosystem</small>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <DashboardPreview />
            </div>
          </div>

          <div className="hero-bottom">
            <span>CAREERS, CONNECTED.</span>
            <span>DISCOVER <i /> PREPARE <i /> PROGRESS</span>
          </div>
        </section>

        <section className="trust-strip">
          <span>DESIGNED FOR THE PEOPLE SHAPING TOMORROW</span>
          <div>
            <b><GraduationCap /> Students</b>
            <b><Building2 /> Institutions</b>
            <b><BriefcaseBusiness /> Recruiters</b>
            <b><ShieldCheck /> Secure ecosystem</b>
          </div>
        </section>

        <section id="features" className="section features-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">THE PLACVORA PLATFORM</span>
              <h2>Everything clicks.<br /><span>Careers move forward.</span></h2>
            </div>
            <p>From the first profile update to the final offer, bring every part of the campus career journey into focus.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-top">
                    <span className="feature-icon"><Icon size={21} /></span>
                    <span className="feature-number">0{index + 1}</span>
                  </div>
                  <span className="feature-tag">{feature.tag}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#how-it-works" aria-label={`Learn about ${feature.title}`}>
                    <MoveUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section id="insights" className="insights-section">
          <div className="section insight-inner">
            <div className="insight-copy">
              <span className="section-kicker">SEE THE BIGGER PICTURE</span>
              <h2>Better visibility.<br /><span>Smarter decisions.</span></h2>
              <p>Turn scattered placement activity into a clearer picture of progress. Placvora brings meaningful insights closer to the people who need them.</p>
              <ul>
                <li><CheckCircle2 /> Track progress across the journey</li>
                <li><CheckCircle2 /> Spot patterns and opportunities</li>
                <li><CheckCircle2 /> Keep every stakeholder aligned</li>
              </ul>
              <a href="#about" className="text-link">
                Discover the Placvora approach <ArrowRight size={16} />
              </a>
            </div>

            <div className="insight-visual">
              <div className="insight-glow" />
              <ChartPreview />
              <div className="insight-stat">
                <span className="stat-icon"><Activity size={17} /></span>
                <div>
                  <small>CAREER MOMENTUM</small>
                  <b>Progress, made visible.</b>
                </div>
                <span className="stat-arrow"><ArrowUpRight size={18} /></span>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section journey-section">
          <div className="center-heading">
            <span className="section-kicker">A CLEARER WAY FORWARD</span>
            <h2>Four steps. <span>One direction.</span></h2>
            <p>Make every step of your career journey feel more intentional.</p>
          </div>

          <div className="journey-grid">
            {[
              { n: "01", icon: GraduationCap, title: "Build your profile", desc: "Bring your education, skills, projects and experience together." },
              { n: "02", icon: Search, title: "Find your fit", desc: "Explore opportunities that align with your strengths and goals." },
              { n: "03", icon: Target, title: "Prepare & apply", desc: "Understand what employers need and put your best foot forward." },
              { n: "04", icon: ChartNoAxesCombined, title: "Move with clarity", desc: "Follow your progress and keep building toward what's next." }
            ].map(step => {
              const Icon = step.icon;
              return (
                <article className="journey-step" key={step.n}>
                  <span className="step-number">{step.n}</span>
                  <div className="step-icon"><Icon size={22} /></div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="about" className="cta-section">
          <div className="cta-glow" />
          <div className="cta-content">
            <span className="section-kicker">YOUR POTENTIAL. YOUR POSSIBILITIES.</span>
            <h2>Ready to make<br />something <span>happen?</span></h2>
            <p>The next chapter of your career starts with one good move. Make it with Placvora.</p>
            <a href="/student-auth" className="button button-light">
              Get started with Placvora <ArrowUpRight size={17} />
            </a>
            <div className="cta-sparkle"><Star /><Sparkles /></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <Logo />
            <p>Where potential finds its opportunity.</p>
          </div>

          <div className="footer-links">
            <a href="#features">Platform</a>
            <a href="#how-it-works">How it works</a>
            <a href="#insights">Insights</a>
            <a href="#about">About</a>
            <a href="/student-auth?mode=login">Sign in</a>
          </div>

          <a className="back-top" href="#top">Back to top ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Placvora. All rights reserved.</span>
          <span>Made for the next generation of careers <span className="footer-heart">✦</span></span>
        </div>
      </footer>
    </div>
  );
}
