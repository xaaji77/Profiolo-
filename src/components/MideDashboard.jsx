const metrics = [
  ['Total Conversations', '1,284', '+12.8%'],
  ['Messages Handled', '9,460', '+18.4%'],
  ['Active Contacts', '942', '+8.2%'],
  ['Automations Run', '3,890', '+14.6%'],
];
const rows = [
  ['AF', 'Amina Farah', 'WhatsApp', 'Can you confirm my order?', 'Open', 'now'],
  ['JC', 'Jamaal Cafe', 'Instagram', 'Thanks for getting back to us!', 'AI Ready', '4m ago'],
  ['DT', 'Dahab Trading', 'Telegram', 'When will it be delivered?', 'Open', '12m ago'],
];

function Sparkline() {
  return (
    <svg viewBox="0 0 60 20" aria-hidden="true">
      <path
        d="M1 17 L10 14 L17 16 L25 8 L33 11 L41 5 L48 7 L59 2"
        fill="none"
        stroke="#2563eb"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MideDashboard() {
  return (
    <div
      className="art art-mide"
      role="img"
      aria-label="Illustrative MideSync analytics dashboard preview"
    >
      <div className="mide-dashboard" aria-hidden="true">
        <aside className="md-sidebar">
          <div className="md-brand">
            <span>↻</span>
            <b>MideSync</b>
          </div>
          <div className="md-nav">
            {[
              ['▦', 'Dashboard'],
              ['◫', 'Inbox'],
              ['♧', 'Contacts'],
              ['◎', 'Channels'],
              ['✧', 'AI Agents'],
              ['⌁', 'Automations'],
              ['▥', 'Analytics'],
            ].map(([icon, label], index) => (
              <div className={index === 0 ? 'md-active' : ''} key={label}>
                <span>{icon}</span>
                {label}
              </div>
            ))}
          </div>
          <div className="md-promo">
            <b>Upgrade to Pro ✨</b>
            <span>Do more with MideSync</span>
            <i>Explore plans ↗</i>
          </div>
          <div className="md-admin">
            <span>AD</span>
            <div>
              <b>Admin User</b>
              <small>Administrator</small>
            </div>
            ⌄
          </div>
        </aside>

        <div className="md-workspace">
          <div className="md-header">
            <div>
              <b>Welcome back 👋</b>
              <small>Here&apos;s what&apos;s happening today.</small>
            </div>
            <div className="md-header-actions">
              <span>＋ New message</span>
              <i>AD</i>
            </div>
          </div>

          <div className="md-analytics">
            <div className="md-kpis">
              {metrics.map(([label, value, change]) => (
                <div className="md-card md-kpi" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <div>
                    <em>↗ {change}</em>
                    <Sparkline />
                  </div>
                </div>
              ))}
            </div>
            <div className="md-card md-breakdown">
              <b>Channel Breakdown</b>
              <div className="md-donut">
                <div>
                  <strong>1,284</strong>
                  <span>conversations</span>
                </div>
              </div>
              <div className="md-legend">
                <span>● WhatsApp 45%</span>
                <span>● Instagram 32%</span>
                <span>● Other 23%</span>
              </div>
            </div>
          </div>

          <div className="md-charts">
            <div className="md-card md-chart">
              <div className="md-card-heading">
                <b>Conversation Volume</b>
                <span>Last 7 days ⌄</span>
              </div>
              <svg className="md-area" viewBox="0 0 200 60" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="mdArea" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#2563eb" stopOpacity=".22" />
                    <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 52 C20 50 24 35 42 39 S65 41 82 30 S105 35 124 23 S150 27 164 16 S185 19 200 5 L200 60 L0 60Z"
                  fill="url(#mdArea)"
                />
                <path
                  d="M0 52 C20 50 24 35 42 39 S65 41 82 30 S105 35 124 23 S150 27 164 16 S185 19 200 5"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2"
                />
              </svg>
              <div className="md-days">
                <span>MON</span>
                <span>WED</span>
                <span>FRI</span>
                <span>SUN</span>
              </div>
            </div>
            <div className="md-card md-chart">
              <div className="md-card-heading">
                <b>Channel Growth</b>
                <span>This week ⌄</span>
              </div>
              <div className="md-bars">
                {[30, 42, 37, 54, 61, 72, 88].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="md-days">
                <span>MON</span>
                <span>WED</span>
                <span>FRI</span>
                <span>SUN</span>
              </div>
            </div>
          </div>

          <div className="md-card md-table">
            <div className="md-card-heading">
              <b>Recent Conversations</b>
              <span>View all ↗</span>
            </div>
            {rows.map(([initial, name, channel, message, status, time]) => (
              <div className="md-row" key={name}>
                <i>{initial}</i>
                <div className="md-person">
                  <b>{name}</b>
                  <small>{channel}</small>
                </div>
                <span className="md-message">{message}</span>
                <em className={status === 'AI Ready' ? 'ai' : ''}>{status}</em>
                <small>{time}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
