
import React, { useState } from "react";
import {
  Shield, LayoutDashboard, ArrowLeftRight,
  Network, AlertTriangle, Search, Bell,
  Settings, Menu, X, Activity, Users,
  IndianRupee, TrendingUp, Eye, ChevronRight,
  ShieldCheck, Clock, FileSearch, LogOut
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell
} from "recharts";

import ForceGraph2D from "react-force-graph-2d";

import {
  transactions, fraudTrends, networkData
} from "./data/mockData";

import "./index.css";

const money = (amount) =>
  "₹" + amount.toLocaleString("en-IN");

function App() {
  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Transactions", icon: ArrowLeftRight },
    { name: "Fraud Detection", icon: Shield },
    { name: "Network Analysis", icon: Network },
    { name: "Investigations", icon: FileSearch },
    { name: "Analytics", icon: Activity }
  ];

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.sender.toLowerCase().includes(search.toLowerCase()) ||
      t.receiver.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || t.status === filter;

    return matchesSearch && matchesFilter;
  });

  const fraudCount = transactions.filter(
    t => t.risk >= 70
  ).length;

  const stats = [
    {
      title: "Total Transactions",
      value: "24,891",
      change: "+12.8%",
      icon: ArrowLeftRight,
      color: "#8b9cff"
    },
    {
      title: "Fraud Detected",
      value: "1,284",
      change: "+8.4%",
      icon: AlertTriangle,
      color: "#ff667d"
    },
    {
      title: "High Risk Accounts",
      value: "342",
      change: "+5.2%",
      icon: Users,
      color: "#ffb45c"
    },
    {
      title: "Amount Protected",
      value: "₹8.42 Cr",
      change: "+18.6%",
      icon: ShieldCheck,
      color: "#48d9a0"
    }
  ];

  const pieData = [
    { name: "Safe", value: 72 },
    { name: "Medium", value: 15 },
    { name: "High Risk", value: 9 },
    { name: "Critical", value: 4 }
  ];

  const pieColors = [
    "#39d6a0", "#f6b94d", "#ff8c66", "#fa526d"
  ];

  function badge(status) {
    const cls = {
      Safe: "safe",
      Medium: "medium",
      "High Risk": "high",
      Critical: "critical"
    };

    return <span className={`badge ${cls[status]}`}>
      {status}
    </span>;
  }

  function transactionTable(data) {
    return (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Sender</th>
              <th>Receiver</th>
              <th>Amount</th>
              <th>Risk Score</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map(t => (
              <tr key={t.id}>
                <td className="transaction-id">{t.id}</td>
                <td>{t.sender}</td>
                <td>{t.receiver}</td>
                <td>{money(t.amount)}</td>
                <td>
                  <div className="risk-cell">
                    <div className="risk-bar">
                      <div
                        className="risk-fill"
                        style={{
                          width: `${t.risk}%`,
                          background: t.risk >= 70
                            ? "#fa526d" : "#39d6a0"
                        }}
                      />
                    </div>
                    {t.risk}
                  </div>
                </td>
                <td>{badge(t.status)}</td>
                <td>
                  <button
                    className="icon-button"
                    onClick={() => setSelected(t)}
                  >
                    <Eye size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <p className="empty">No matching transactions found.</p>
        )}
      </div>
    );
  }

  function Dashboard() {
    return (
      <>
        <div className="welcome">
          <div>
            <h2>Security Overview</h2>
            <p>Monitor transactions and identify suspicious activity.</p>
          </div>
          <span className="live">
            <span /> Live Monitoring
          </span>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div className="stat-card" key={i}>
                <div className="stat-top">
                  <span>{s.title}</span>
                  <Icon size={21} color={s.color} />
                </div>
                <h2>{s.value}</h2>
                <p className="positive">
                  <TrendingUp size={14} />
                  {s.change} <span>vs last week</span>
                </p>
              </div>
            );
          })}
        </div>

        <div className="dashboard-grid">
          <div className="panel chart-panel">
            <div className="panel-heading">
              <div>
                <h3>Transaction Activity</h3>
                <p>Fraud vs normal transactions</p>
              </div>
              <span className="period">Last 7 days</span>
            </div>

            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={fraudTrends}>
                <defs>
                  <linearGradient id="fraudGradient"
                    x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fa526d"
                      stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#fa526d"
                      stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#242b3c"
                  strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="#818ba1" />
                <YAxis stroke="#818ba1" />
                <Tooltip
                  contentStyle={{
                    background: "#171e2e",
                    border: "1px solid #30394d",
                    borderRadius: "10px"
                  }}
                />
                <Area type="monotone" dataKey="normal"
                  stroke="#8b9cff" fill="#8b9cff"
                  fillOpacity={0.08} />
                <Area type="monotone" dataKey="fraud"
                  stroke="#fa526d"
                  fill="url(#fraudGradient)" />
              </AreaChart>
            </ResponsiveContainer>

            <div className="chart-legend">
              <span><i className="blue-dot" /> Normal</span>
              <span><i className="red-dot" /> Suspicious</span>
            </div>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Risk Distribution</h3>
                <p>Transaction classification</p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={4}>
                  {pieData.map((item, i) => (
                    <Cell key={i} fill={pieColors[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="risk-legend">
              {pieData.map((item, i) => (
                <div key={item.name}>
                  <span>
                    <i style={{ background: pieColors[i] }} />
                    {item.name}
                  </span>
                  <b>{item.value}%</b>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Transactions</h3>
              <p>Latest monitored activities</p>
            </div>
            <button className="text-button"
              onClick={() => setPage("Transactions")}>
              View all <ChevronRight size={16} />
            </button>
          </div>
          {transactionTable(transactions.slice(0, 5))}
        </div>
      </>
    );
  }

  function Transactions() {
    return (
      <div className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Transaction Monitoring</h3>
            <p>Search and inspect all monitored transactions.</p>
          </div>
        </div>

        <div className="filters">
          <div className="search-box">
            <Search size={17} />
            <input
              placeholder="Search transaction or account..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select value={filter}
            onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Safe</option>
            <option>Medium</option>
            <option>High Risk</option>
            <option>Critical</option>
          </select>
        </div>

        {transactionTable(filteredTransactions)}
      </div>
    );
  }

  function FraudDetection() {
    const suspicious = transactions.filter(t => t.risk >= 70);

    return (
      <>
        <div className="alert-banner">
          <AlertTriangle size={25} />
          <div>
            <h3>Suspicious activity detected</h3>
            <p>{suspicious.length} high-risk transactions require investigation.</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span>Critical Transactions</span>
            <h2>{transactions.filter(t => t.risk >= 90).length}</h2>
          </div>
          <div className="stat-card">
            <span>High Risk Transactions</span>
            <h2>{suspicious.length}</h2>
          </div>
          <div className="stat-card">
            <span>Detection Model</span>
            <h2 className="model-status">Active</h2>
          </div>
          <div className="stat-card">
            <span>Detection Method</span>
            <h2 className="model-status">Graph AI</h2>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Flagged Transactions</h3>
              <p>Transactions with elevated risk scores</p>
            </div>
          </div>
          {transactionTable(suspicious)}
        </div>
      </>
    );
  }

  function NetworkAnalysis() {
    return (
      <div className="panel network-panel">
        <div className="panel-heading">
          <div>
            <h3>Transaction Network Analysis</h3>
            <p>Explore relationships between financial accounts.</p>
          </div>
          <span className="live"><span /> Network View</span>
        </div>

        <div className="graph-container">
          <ForceGraph2D
            graphData={networkData}
            backgroundColor="#111827"
            nodeLabel={node =>
              `${node.id} | Risk: ${node.risk}%`
            }
            nodeColor={node =>
              node.risk >= 70 ? "#fa526d" :
              node.risk >= 40 ? "#ffb45c" : "#39d6a0"
            }
            nodeRelSize={7}
            linkColor={() => "#65718d"}
            linkWidth={link =>
              Math.min(1 + link.amount / 100000, 3)
            }
            linkDirectionalParticles={2}
            linkDirectionalParticleWidth={2}
            cooldownTicks={100}
          />
        </div>

        <div className="graph-legend">
          <span><i className="green-dot" /> Low Risk</span>
          <span><i className="orange-dot" /> Medium Risk</span>
          <span><i className="red-dot" /> High Risk</span>
        </div>

        <div className="graph-insight">
          <AlertTriangle size={20} />
          <div>
            <b>Suspicious cluster identified</b>
            <p>ACC-2041, ACC-3092 and ACC-5011 form a connected group
              with elevated risk scores.</p>
          </div>
        </div>
      </div>
    );
  }

  function Investigations() {
    return (
      <div className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Investigation Center</h3>
            <p>Review suspicious transactions and their explanations.</p>
          </div>
        </div>

        {transactions.filter(t => t.risk >= 70).map(t => (
          <div className="investigation-item" key={t.id}>
            <div className="investigation-icon">
              <AlertTriangle />
            </div>
            <div className="investigation-info">
              <b>{t.id} · {t.sender}</b>
              <p>{t.reason}</p>
              <small>{t.location} · {t.time}</small>
            </div>
            <div className="investigation-right">
              <b>{t.risk}%</b>
              {badge(t.status)}
              <button className="text-button"
                onClick={() => setSelected(t)}>
                Investigate <ChevronRight size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  function Analytics() {
    return (
      <>
        <div className="welcome">
          <div>
            <h2>Fraud Analytics</h2>
            <p>Understand patterns and trends in transaction activity.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Weekly Fraud Trends</h3>
                <p>Detected suspicious activities</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={fraudTrends}>
                <CartesianGrid stroke="#242b3c" />
                <XAxis dataKey="day" stroke="#818ba1" />
                <YAxis stroke="#818ba1" />
                <Tooltip />
                <Area dataKey="fraud"
                  stroke="#fa526d"
                  fill="#fa526d"
                  fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Risk Overview</h3>
                <p>Classification of transactions</p>
              </div>
            </div>
            {pieData.map((item, i) => (
              <div className="analytics-row" key={item.name}>
                <span>{item.name}</span>
                <div className="analytics-track">
                  <div style={{
                    width: `${item.value}%`,
                    background: pieColors[i]
                  }} />
                </div>
                <b>{item.value}%</b>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  const pages = {
    Dashboard,
    Transactions,
    "Fraud Detection": FraudDetection,
    "Network Analysis": NetworkAnalysis,
    Investigations,
    Analytics
  };

  const CurrentPage = pages[page];

  return (
    <div className="app-layout">
      {mobileMenu && (
        <div className="mobile-overlay"
          onClick={() => setMobileMenu(false)} />
      )}

      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Shield size={24} /></div>
          <div>
            <h2>FinShield</h2>
            <small>INTELLIGENT SECURITY</small>
          </div>
          <button className="close-menu"
            onClick={() => setMobileMenu(false)}>
            <X />
          </button>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {navigation.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${page === item.name ? "active" : ""}`}
                onClick={() => {
                  setPage(item.name);
                  setMobileMenu(false);
                  setSelected(null);
                }}>
                <Icon size={19} />
                {item.name}
                {item.name === "Fraud Detection" && (
                  <span className="nav-count">{fraudCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="green-dot" />
            <div>
              <b>System Operational</b>
              <small>All services running</small>
            </div>
          </div>

          <button className="nav-item">
            <Settings size={19} /> Settings
          </button>
          <button className="nav-item">
            <LogOut size={19} /> Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-button"
              onClick={() => setMobileMenu(true)}>
              <Menu />
            </button>
            <div>
              <h1>{page}</h1>
              <p>FinShield / {page}</p>
            </div>
          </div>

          <div className="topbar-right">
            <div className="date-label">
              <Clock size={16} /> Security Center
            </div>
            <button className="notification-button"
              title="Notifications">
              <Bell size={20} />
              <span />
            </button>
            <div className="profile">
              <div className="avatar">FS</div>
              <div>
                <b>Security Admin</b>
                <small>Administrator</small>
              </div>
            </div>
          </div>
        </header>

        <section className="content">
          {selected ? (
            <div className="panel investigation-detail">
              <button className="text-button"
                onClick={() => setSelected(null)}>
                ← Back
              </button>

              <h2>Transaction Investigation</h2>
              <p className="muted">
                Detailed analysis of {selected.id}
              </p>

              <div className="detail-grid">
                <div><small>Transaction ID</small><b>{selected.id}</b></div>
                <div><small>Sender</small><b>{selected.sender}</b></div>
                <div><small>Receiver</small><b>{selected.receiver}</b></div>
                <div><small>Amount</small><b>{money(selected.amount)}</b></div>
                <div><small>Location</small><b>{selected.location}</b></div>
                <div><small>Risk Score</small><b>{selected.risk}%</b></div>
              </div>

              <div className="graph-insight">
                <AlertTriangle size={21} />
                <div>
                  <b>Why was this transaction flagged?</b>
                  <p>{selected.reason}</p>
                </div>
              </div>

              <div className="investigation-explanation">
                <h3>Investigation recommendation</h3>
                <p>
                  Review the sender and receiver account history,
                  examine their connected accounts and verify whether
                  related transactions are part of a suspicious network.
                  This is a demonstration recommendation, not an
                  automated blocking decision.
                </p>
              </div>
            </div>
          ) : (
            <CurrentPage />
          )}

          <footer>
            <span>© 2026 FinShield. Intelligent Fraud Detection.</span>
            <span>Secure Financial Intelligence Platform</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
