
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BadgeDollarSign,
  CircleDotDashed,
  GitBranch,
  HeartHandshake,
  Layers3,
  Search,
  Sparkles,
  Target,
  Users
} from "lucide-react";
import { dashboardData } from "./dashboardData";
import "./styles.css";

const PINK = "#ff4f97";
const PINK_2 = "#ff8fc4";
const PURPLE = "#8b5cf6";
const BLUE = "#38bdf8";
const GREEN = "#34d399";
const AMBER = "#fbbf24";
const RED = "#fb7185";
const INK = "#241624";

const statusColor = {
  Green: GREEN,
  Amber: AMBER,
  Red: RED,
  Neutral: "#a3a3a3"
};

const statusClass = {
  Green: "green",
  Amber: "amber",
  Red: "red",
  Neutral: "neutral"
};

function fmtValue(kpi) {
  if (kpi.unit === "$") return `$${Number(kpi.value).toFixed(2)}`;
  return `${kpi.value}${kpi.unit || ""}`;
}

function fmtDelta(kpi) {
  const d = Number(kpi.delta);
  const sign = d > 0 ? "+" : "";
  if (kpi.unit === "$") return `${sign}$${d.toFixed(2)} vs prior`;
  return `${sign}${d.toFixed(1)}pp vs prior`;
}

function Card({ children, className = "" }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

function StatusPill({ status }) {
  return <span className={`pill ${statusClass[status] || "neutral"}`}>{status}</span>;
}

function KPI({ kpi }) {
  const bad = kpi.status === "Red" || kpi.status === "Amber";
  return (
    <Card className="kpi-card">
      <div className="kpi-top">
        <span className="owner">{kpi.owner}</span>
        <StatusPill status={kpi.status} />
      </div>
      <div className="kpi-label">{kpi.label}</div>
      <div className="kpi-value-row">
        <strong>{fmtValue(kpi)}</strong>
        <span className={Number(kpi.delta) >= 0 ? "up" : "down"}>
          {Number(kpi.delta) >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {fmtDelta(kpi)}
        </span>
      </div>
      <div className="benchmark">{kpi.benchmark} | {kpi.period}</div>
      {bad ? <div className="variance-note"><AlertTriangle size={14} />{kpi.note}</div> : <div className="variance-note muted-note">{kpi.note}</div>}
    </Card>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="tooltip">
      <strong>{label}</strong>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color }}>
          {p.name || p.dataKey}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
        </div>
      ))}
    </div>
  );
}

function ExecutiveView() {
  const { nsm, execKpis, trends } = dashboardData;
  const redCount = execKpis.filter(k => k.status === "Red").length;
  const greenCount = execKpis.filter(k => k.status === "Green").length;

  return (
    <div className="view">
      <div className="hero-grid">
        <Card className="nsm-card">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={16}/> Monday CEO view</span>
            <h1>Bumble Premium Health</h1>
            <p>
              The premium business is not a pricing problem first. It is an activation-quality and conversation-quality problem that shows up later as concentrated churn.
            </p>
          </div>
          <div className="nsm-metric">
            <span>North Star</span>
            <strong>${nsm.value.toLocaleString()}</strong>
            <div className="delta down"><ArrowDownRight size={18}/>{nsm.deltaPct}% MoM premium revenue run-rate</div>
            <div className="nsm-grid">
              <div><b>{nsm.subscribers}</b><span>Subscribers</span><em>{nsm.subscribersDeltaPct}% MoM</em></div>
              <div><b>{nsm.healthyPremium}</b><span>Healthy premium</span><em>{nsm.healthyPremium - nsm.healthyPremiumPrior >= 0 ? "+" : ""}{nsm.healthyPremium - nsm.healthyPremiumPrior} vs prior</em></div>
            </div>
          </div>
        </Card>
        <Card className="summary-card">
          <h3>At-a-glance RAG</h3>
          <div className="rag-donut">
            <div className="donut" style={{ "--green": greenCount, "--red": redCount }} />
            <div>
              <strong>{redCount} red</strong>
              <span>{greenCount} green KPIs</span>
            </div>
          </div>
          <p>
            Fix the red activation and conversation metrics before scaling paid premium growth.
          </p>
        </Card>
      </div>

      <div className="kpi-grid">
        {execKpis.map(kpi => <KPI kpi={kpi} key={kpi.id} />)}
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Monthly finance trend" title="Revenue declines as subscriber count falls">
            ARPU is green in November, but subscriber count and total revenue are shrinking.
          </SectionTitle>
          <ResponsiveContainer width="100%" height={310}>
            <ComposedChart data={trends.financeMonthly} margin={{ top: 18, right: 24, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={PINK} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={PINK} stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="month" stroke="#b5a7bd" />
              <YAxis yAxisId="left" stroke="#b5a7bd" />
              <YAxis yAxisId="right" orientation="right" stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area yAxisId="left" name="Revenue" type="monotone" dataKey="revenue" stroke={PINK} fill="url(#revFill)" strokeWidth={3} />
              <Line yAxisId="right" name="Subscribers" type="monotone" dataKey="subscribers" stroke={BLUE} strokeWidth={3} dot={{ r: 4 }} />
              <Line yAxisId="right" name="Churn %" type="monotone" dataKey="churn" stroke={RED} strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle eyebrow="Causal warning" title="Red metrics sit upstream">
            Profile completion and conversation depth are red, which explains why retention and premium health are fragile.
          </SectionTitle>
          <div className="signal-stack">
            {dashboardData.drilldown.slice(0, 3).map((step, i) => (
              <div className="signal" key={step.stage}>
                <span>{i + 1}</span>
                <div>
                  <strong>{step.headline}</strong>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function MarketingView() {
  const { trends, segments } = dashboardData;
  return (
    <div className="view">
      <SectionTitle eyebrow="Layer 2a" title="Marketing view: acquisition quality and early outcomes">
        Weekly funnel quality, segment imbalances, and downstream conversion/retention outcomes.
      </SectionTitle>

      <div className="three-col">
        <Card className="metric-mini"><Users/><span>Dec signups</span><strong>160</strong><em>+8.1% vs Nov</em></Card>
        <Card className="metric-mini danger"><Target/><span>Profile completion</span><strong>33.8%</strong><em>Red vs 65% target</em></Card>
        <Card className="metric-mini"><HeartHandshake/><span>First-week match</span><strong>67.5%</strong><em>Green, but slipping</em></Card>
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Weekly activation" title="Profile completion is the early bottleneck" />
          <ResponsiveContainer width="100%" height={310}>
            <LineChart data={trends.marketingWeekly} margin={{ top: 14, right: 18, left: 0, bottom: 28 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="week" angle={-35} textAnchor="end" interval={3} stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line name="Profile %" type="monotone" dataKey="profile" stroke={RED} strokeWidth={3} dot={false} />
              <Line name="Match %" type="monotone" dataKey="match" stroke={GREEN} strokeWidth={3} dot={false} />
              <Line name="D30 %" type="monotone" dataKey="d30" stroke={PURPLE} strokeWidth={3} dot={false} />
              <Line name="Premium %" type="monotone" dataKey="premium" stroke={PINK} strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <SectionTitle eyebrow="Completion impact" title="Complete profiles create the funnel lift" />
          <ResponsiveContainer width="100%" height={310}>
            <BarChart data={segments.marketingProfileEffect} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="profileComplete" stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar name="Match %" dataKey="match" fill={GREEN} radius={[10, 10, 0, 0]} />
              <Bar name="D30 %" dataKey="d30" fill={PURPLE} radius={[10, 10, 0, 0]} />
              <Bar name="Conversation start %" dataKey="conv" fill={PINK} radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Segment quality" title="Tier 2/3 male users are supply-constrained" />
          <div className="table">
            <div className="table-row head"><span>Segment</span><span>n</span><span>Female share</span><span>Match</span><span>D30</span><span>Premium</span></div>
            {segments.marketingCityGender.map(row => (
              <div className="table-row" key={`${row.city}-${row.gender}`}>
                <span>{row.city} / {row.gender}</span><span>{row.n}</span><span>{row.female}%</span><span>{row.match}%</span><span>{row.d30}%</span><span>{row.premium}%</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle eyebrow="Channel quality" title="Organic/referral outperform paid on quality" />
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={segments.marketingChannel} layout="vertical" margin={{ top: 10, right: 24, left: 80, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis type="number" stroke="#b5a7bd" />
              <YAxis type="category" dataKey="channel" stroke="#b5a7bd" width={100} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar name="D30 %" dataKey="d30" fill={PURPLE} radius={[0, 10, 10, 0]} />
              <Bar name="Premium %" dataKey="premium" fill={PINK} radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

function ProductView() {
  const { trends, segments } = dashboardData;
  return (
    <div className="view">
      <SectionTitle eyebrow="Layer 2b" title="Product view: conversation quality and retention-linked engagement">
        The product bottleneck is not matches; it is moving matches into meaningful conversations.
      </SectionTitle>

      <div className="three-col">
        <Card className="metric-mini"><Activity/><span>Nov first message</span><strong>53.6%</strong><em>-3.6pp vs Oct</em></Card>
        <Card className="metric-mini danger"><CircleDotDashed/><span>Conversation depth</span><strong>13.7%</strong><em>Red vs 25% target</em></Card>
        <Card className="metric-mini"><Sparkles/><span>Date Prompt usage</span><strong>0.9%</strong><em>Directionally powerful, tiny sample</em></Card>
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Weekly quality" title="Conversation depth fell into red territory" />
          <ResponsiveContainer width="100%" height={310}>
            <LineChart data={trends.productWeekly} margin={{ top: 14, right: 18, left: 0, bottom: 28 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="week" angle={-35} textAnchor="end" interval={3} stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line name="First message %" type="monotone" dataKey="firstMessage" stroke={BLUE} strokeWidth={3} dot={false} />
              <Line name="Reply %" type="monotone" dataKey="reply" stroke={PURPLE} strokeWidth={3} dot={false} />
              <Line name="Depth %" type="monotone" dataKey="depth" stroke={RED} strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle eyebrow="Match source" title="Spotlight drives weak depth, not strong conversations" />
          <ResponsiveContainer width="100%" height={310}>
            <BarChart data={segments.productSource} margin={{ top: 20, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="source" stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar name="Conversation depth %" dataKey="depth" fill={PINK} radius={[10, 10, 0, 0]} />
              <Bar name="Avg messages" dataKey="avg_msgs" fill={BLUE} radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Completeness x conversation" title="Both-complete profiles clear the depth target" />
          <ResponsiveContainer width="100%" height={310}>
            <BarChart data={segments.productProfileCombo} margin={{ top: 20, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey={(r) => `${r.userAProfile}/${r.userBProfile}`} stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar name="Depth %" dataKey="depth" fill={GREEN} radius={[10, 10, 0, 0]} />
              <Bar name="Retention any %" dataKey="ret_any" fill={PURPLE} radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="insight-card">
          <SectionTitle eyebrow="Feature hypothesis" title="Date Prompt is the experiment lever" />
          <div className="feature-callout">
            <strong>100%</strong>
            <span>Conversation depth where Date Prompt was used</span>
            <p>Only 7 matches used it, so treat this as directional evidence. The dashboard recommendation is to test it as a triggered nudge, not declare it solved.</p>
          </div>
          <div className="experiment-box">
            <b>Experiment</b>
            <p>Trigger Date Prompt after 3 messages or after a 12-hour reply delay, only where both users have complete profiles.</p>
            <b>Guardrails</b>
            <p>Reply rate, report/block rate, ARPU, and churn by trial cohort.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function FinanceView() {
  const { trends, segments } = dashboardData;
  return (
    <div className="view">
      <SectionTitle eyebrow="Layer 2c" title="Finance view: revenue mix, subscriber health and churn concentration">
        The overall November churn rate is green, but the red pockets are clear.
      </SectionTitle>

      <div className="three-col">
        <Card className="metric-mini danger"><BadgeDollarSign/><span>Revenue</span><strong>$2,245</strong><em>-7.3% MoM</em></Card>
        <Card className="metric-mini"><Users/><span>Subscribers</span><strong>81</strong><em>-10.0% MoM</em></Card>
        <Card className="metric-mini"><Target/><span>ARPU</span><strong>$27.71</strong><em>Green vs target</em></Card>
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Revenue mix" title="Subscription revenue falls faster than IAP grows" />
          <ResponsiveContainer width="100%" height={310}>
            <ComposedChart data={trends.financeMonthly} margin={{ top: 20, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="month" stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar name="Subscription revenue" dataKey="subscriptionRevenue" stackId="revenue" fill={PINK} radius={[8, 8, 0, 0]} />
              <Bar name="IAP revenue" dataKey="iapRevenue" stackId="revenue" fill={BLUE} radius={[8, 8, 0, 0]} />
              <Line name="ARPU" type="monotone" dataKey="arpu" stroke={GREEN} strokeWidth={3} />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle eyebrow="Churn concentration" title="Low engagement and trial users churn most" />
          <ResponsiveContainer width="100%" height={310}>
            <BarChart data={segments.financeEngagement} margin={{ top: 20, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="engagement" stroke="#b5a7bd" />
              <YAxis stroke="#b5a7bd" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar name="Churn %" dataKey="churn" fill={RED} radius={[10, 10, 0, 0]} />
              <Bar name="Avg conversations" dataKey="avg_convs" fill={BLUE} radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <SectionTitle eyebrow="Segment table" title="Tier 2/3 male churn is the financial risk pocket" />
          <div className="table">
            <div className="table-row head"><span>Segment</span><span>n</span><span>Churn</span><span>ARPU</span><span>Low eng.</span><span>Avg conv.</span></div>
            {segments.financeCityGender.map(row => (
              <div className="table-row" key={`${row.city}-${row.gender}`}>
                <span>{row.city} / {row.gender}</span><span>{row.n}</span><span>{row.churn}%</span><span>${row.arpu}</span><span>{row.low_eng}%</span><span>{row.avg_convs}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="insight-card">
          <SectionTitle eyebrow="Pricing caution" title="Do not solve a supply problem with price first" />
          <div className="finance-punch">
            <strong>14.1%</strong>
            <span>Tier 2/3 male churn across subscriber-months</span>
          </div>
          <p>
            These users show fewer conversations, so cutting them off or discounting premium would treat the symptom. The better intervention is to improve match supply and conversation quality.
          </p>
          <div className="table compact">
            {segments.financeTrial.map(row => (
              <div className="table-row" key={row.trialUsed}>
                <span>Trial used: {row.trialUsed}</span>
                <span>{row.churn}% churn</span>
                <span>{row.low_eng}% low engagement</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function DrilldownView() {
  const { drilldown, metricTree, meta } = dashboardData;
  return (
    <div className="view">
      <SectionTitle eyebrow="Layer 3" title="Connected drilldown: one organism, three lenses">
        A leader can start from the red business signal and trace it to the segment, product mechanism, and intervention owner.
      </SectionTitle>

      <div className="storyline">
        {drilldown.map((step, i) => (
          <Card className="story-step" key={step.stage}>
            <div className="story-number">{i + 1}</div>
            <span>{step.stage}</span>
            <h3>{step.headline}</h3>
            <p>{step.detail}</p>
          </Card>
        ))}
      </div>

      <div className="two-col">
        <Card className="recommendation">
          <SectionTitle eyebrow="Beat 1 + Beat 5" title="Recommendation for the 4-minute presentation" />
          <h3>{meta.recommendation}</h3>
          <p>{meta.guardrails}</p>
          <div className="owner-grid">
            <div><b>Marketing</b><span>Shift Tier 2/3 acquisition toward female supply and higher-quality channels.</span></div>
            <div><b>Product</b><span>Build profile gate + Date Prompt nudge experiment.</span></div>
            <div><b>Finance</b><span>Track trial churn, ARPU, downgrade and revenue per retained subscriber.</span></div>
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="Metric tree" title="Ownership map" />
          <div className="tree-root"><GitBranch size={18}/>{metricTree.root}</div>
          <div className="tree">
            {metricTree.branches.map(branch => (
              <div className="branch" key={branch.name}>
                <strong>{branch.name}</strong>
                {branch.children.map(child => <span key={child}>{child}</span>)}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Executive");
  const tabs = [
    { name: "Executive", icon: Layers3, component: <ExecutiveView /> },
    { name: "Marketing", icon: Users, component: <MarketingView /> },
    { name: "Product", icon: Activity, component: <ProductView /> },
    { name: "Finance", icon: BadgeDollarSign, component: <FinanceView /> },
    { name: "Drilldown", icon: Search, component: <DrilldownView /> }
  ];

  const activeTab = tabs.find(t => t.name === active) || tabs[0];

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="topbar">
        <div className="brand">
          <div className="brand-mark">b</div>
          <div>
            <strong>Premium Health OS</strong>
            <span>Bumble Session 24 dashboard</span>
          </div>
        </div>
        <div className="tabs">
          {tabs.map(({ name, icon: Icon }) => (
            <button key={name} className={active === name ? "active" : ""} onClick={() => setActive(name)}>
              <Icon size={16} />
              {name}
            </button>
          ))}
        </div>
      </nav>
      {activeTab.component}
      <footer>
        Data is aggregated analytically across separate Marketing, Product and Finance datasets; no row-level user join is assumed.
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
