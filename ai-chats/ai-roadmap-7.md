
32 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\LENOVO\filesure-company-story>
Recharts installed successfully!
No vulnerabilities found. Great.

Step 6: Prepare the dashboard
Now open src → App.jsx.

Press Ctrl + A.

Delete the existing code.

Paste this starter dashboard:


import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabs = ["Overview", "Financials", "Timeline", "Data Quality"];

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>FileSure<span>.</span></h2>
        <p className="sidebar-label">WORKSPACE</p>

        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}

        <div className="sidebar-footer">Company Intelligence</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Company Intelligence / Story</span>
          <span className="status">● Live workspace</span>
        </header>

        <section className="welcome">
          <p className="eyebrow">COMPANY PROFILE</p>
          <h1>Tarangini Packaging</h1>
          <p>Explore the company's financial journey and filing history.</p>
        </section>

        <section className="section-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>{activeTab}</h2>
          </div>
          <span className="tag">FY 2016–2025</span>
        </section>

        <section className="cards">
          <div className="metric-card">
            <p>Latest reported revenue</p>
            <h2>₹1,124.60 L</h2>
            <span>FY 2024–25</span>
          </div>

          <div className="metric-card">
            <p>Latest reported profit</p>
            <h2>₹102.30 L</h2>
            <span>FY 2024–25</span>
          </div>

          <div className="metric-card">
            <p>Data review</p>
            <h2>In progress</h2>
            <span>Filing quality checks</span>
          </div>
        </section>

        <section className="content-panel">
          <h3>{activeTab} workspace</h3>
          <p>
            This section will show verified information from the company's
            filings. Financial charts, events and data-quality findings
            will be added next.
          </p>
        </section>

        <footer>FileSure · Company Story · Data-led insights</footer>
      </main>
    </div>
  );
}

export default App;

Important: The financial figures here are starter placeholders from our earlier review. We'll verify them against the actual JSON before finalizing the dashboard.

After pasting, press Ctrl + S.

Tell me when saved.

saved
Excellent! Now let's style your dashboard to make it look like a professional SaaS product.

Step 7: Open src/App.css
Click src.

Open App.css.

Press Ctrl + A.

Delete the existing code.

Paste this:


@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: #f5f7fa;
  color: #182230;
}

.app {
  min-height: 100vh;
  display: flex;
}

.sidebar {
  width: 245px;
  background: #101d2c;
  color: white;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 25px;
  margin-bottom: 38px;
}

.sidebar h2 span {
  color: #56c7a5;
}

.sidebar-label,
.eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #8492a6;
}

.sidebar-label {
  margin-bottom: 10px;
}

.nav-item {
  border: none;
  background: transparent;
  color: #aab7c7;
  text-align: left;
  padding: 13px 14px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.nav-item:hover,
.nav-item.active {
  background: #24384d;
  color: white;
}

.sidebar-footer {
  margin-top: auto;
  color: #8492a6;
  font-size: 12px;
}

.main-content {
  flex: 1;
  min-width: 0;
  padding: 30px 5%;
}

.topbar {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  color: #778395;
  font-size: 13px;
  padding-bottom: 25px;
  border-bottom: 1px solid #e5eaf0;
}

.status {
  color: #16856b;
  font-weight: 600;
}

.welcome {
  padding: 42px 0 35px;
}

.welcome h1 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(28px, 4vw, 38px);
  margin: 10px 0;
  letter-spacing: -1.5px;
}

.welcome p:last-child {
  color: #778395;
  font-size: 14px;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.section-heading h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 23px;
  margin-top: 7px;
}

.tag {
  background: #e7f5f0;
  color: #16856b;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.metric-card,
.content-panel {
  background: white;
  border: 1px solid #e8edf2;
  border-radius: 12px;
  padding: 24px;
}

.metric-card p {
  font-size: 13px;
  color: #778395;
}

.metric-card h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 25px;
  margin: 15px 0 8px;
}

.metric-card span {
  font-size: 12px;
  color: #16856b;
}

.content-panel {
  margin-top: 25px;
  min-height: 180px;
}

.content-panel h3 {
  font-size: 17px;
  margin-bottom: 12px;
}

.content-panel p {
  max-width: 650px;
  color: #778395;
  font-size: 14px;
  line-height: 1.8;
}

footer {
  margin-top: 35px;
  color: #9aa5b2;
  font-size: 12px;
}

@media (max-width: 800px) {
  .sidebar {
    width: 190px;
  }

  .main-content {
    padding: 22px;
  }

  .cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .app {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    padding: 18px;
  }

  .sidebar h2 {
    margin-bottom: 10px;
  }

  .sidebar-label,
  .sidebar-footer {
    display: none;
  }

  .sidebar {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .sidebar h2 {
    width: 100%;
  }

  .nav-item {
    padding: 10px;
  }

  .main-content {
    padding: 18px;
  }
}

Save using Ctrl + S.

Then open http://localhost:5173/ in your browser and tell me what you see.

company profile of tarangani
Company profile: Tarangini Packaging
In our FileSure assignment, Tarangini Packaging is the company whose financial filings we are using to build the company-story dashboard.

One important clarification: I couldn't verify a reliable public company profile for an Indian company with the exact name Tarangini Packaging. It may be a fictional or anonymised company name used in the assignment dataset. So we should not invent its industry, address, directors, or incorporation details.

Profile for the dashboard
Field

Information

Company name

Tarangini Packaging

Data source

FileSure-provided filings JSON

Profile type

Company financial and filing history

Financial period

FY 2016–17 to FY 2024–25

Main sections

Overview, Financials, Timeline, Data Quality

Verification status

Public identity not independently verified

What the company profile should show
Company overview – company name and verified registration details, if available.

Financial performance – year-wise revenue and profit.

Filing timeline – important filings, loans, revisions and other events.

Data quality – missing financial years, duplicate records and inconsistent dates.

Filing history – filing IDs, filing dates and revisions.

Important for your assignment: Present Tarangini Packaging as a company profile based on the supplied dataset, not as a verified real-world business. This demonstrates that you understand the difference between source data and assumptions.

The official dataset URL is FileSure filings JSON.





