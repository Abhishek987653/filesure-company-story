
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [filings, setFilings] = useState([]);
  const [loading, setLoading] = useState(true);
  const totalFilings = filings.length;

const uniqueFilings = new Set(
  filings.map((filing) => filing.id)
).size;
  const duplicateIds = filings
  .map((filing) => filing.id)
  .filter((id, index, arr) => arr.indexOf(id) !== index);

const uniqueDuplicateIds = [...new Set(duplicateIds)];
  useEffect(() => {
  fetch("/filings.json")
    
    .then((response) => response.json())
    .then((data) => {
      setFilings(data.filings);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error loading filings:", error);
      setLoading(false);
    });
}, []);

  const tabs = ["Overview", "Financials", "Timeline", "Data Quality"];
  const financialData = filings
  .filter((filing) => filing.form === "Accounts")
  .reduce((result, filing) => {
    const year = filing.financial_year;

    let revenue = filing.revenue;
    let profit = filing.profit;

    if (filing.unit === "rupees") {
      revenue = revenue / 100000;
      profit = profit / 100000;
    }

    if (filing.unit === "crores") {
      revenue = revenue * 100;
      profit = profit * 100;
    }

    const existing = result.find((item) => item.year === year);

    if (!existing || filing.note === "Revised") {
      const newRecord = { year, revenue, profit };

      if (existing) {
        result[result.indexOf(existing)] = newRecord;
      } else {
        result.push(newRecord);
      }
    }

    return result;
  }, [])
  .sort((a, b) => a.year.localeCompare(b.year));

const allYears = [
  "2016-17",
  "2017-18",
  "2018-19",
  "2019-20",
  "2020-21",
  "2021-22",
  "2022-23",
  "2023-24",
  "2024-25",
];

const completeFinancialData = allYears.map((year) => {
  return (
    financialData.find((item) => item.year === year) || {
      year,
      revenue: null,
      profit: null,
    }
    
  );
});
  
  
  const highestRevenue = financialData.reduce(
  (max, item) =>
    item.revenue !== null &&
    (max === null || item.revenue > max.revenue)
      ? item
      : max,
  null
);

const highestProfit = financialData.reduce(
  (max, item) =>
    item.profit !== null &&
    (max === null || item.profit > max.profit)
      ? item
      : max,
  null
);const lossYears = financialData
  .filter((item) => item.profit < 0)
  .map((item) => item.year);
  const latestFinancial = financialData.length > 0
  ? financialData[financialData.length - 1]
  : null;

const timelineData = [
  {
    date: "2016-07-11",
    title: "Company incorporated",
    description: "Tarangini Packaging Private Limited was incorporated with initial directors Meera Joshi and Arvind Rao.",
    id: "S1001",
  },
  {
    date: "2017-10-28",
    title: "First financial results",
    description: "FY 2016–17 reported revenue of ₹18.4 lakh and a loss of ₹3.1 lakh.",
    id: "S1014",
  },
  {
    date: "2018-10-30",
    title: "Return to profitability",
    description: "FY 2017–18 revenue reached ₹96.4 lakh with a profit of ₹4.1 lakh.",
    id: "S1042",
  },
  {
    date: "2019-02-15",
    title: "Share allotment",
    description: "15,000 shares allotted; ₹45 lakh raised.",
    id: "S1077",
  },
  {
    date: "2019-06-30",
    title: "Loan repayment recorded",
    description: "A ₹1.2 crore repayment was recorded before the loan registration date. Chronology requires verification.",
    id: "S1190",
  },
  {
    date: "2020-01-20",
    title: "Loan registration",
    description: "A ₹1.2 crore loan registration with Sample Bank was filed.",
    id: "S1102",
  },
  {
    date: "2020-12-02",
    title: "Director changes",
    description: "Arvind Rao left and Farah Khan joined.",
    id: "S1130 / S1131",
  },
  {
    date: "2021-01-12",
    title: "Financial loss reported",
    description: "FY 2019–20 reported revenue of ₹198.3 lakh and a loss of ₹22.6 lakh.",
    id: "S1129",
  },
  {
    date: "2022-12-15",
    title: "Revised financial statements",
    description: "FY 2021–22 revised to revenue of ₹412.9 lakh and profit of ₹29.8 lakh.",
    id: "S1171",
  },
  {
    date: "2023-10-29",
    title: "Revenue growth",
    description: "FY 2022–23 accounts reported revenue of ₹638 lakh and profit of ₹54 lakh.",
    id: "S1204",
  },
  {
    date: "2025-10-30",
    title: "Latest financial filing",
    description: "FY 2024–25 reported revenue of ₹1,124.6 lakh and profit of ₹102.3 lakh.",
    id: "S1266",
  },
];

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
          <section className="cards">
  <div className="metric-card">
  <p>Highest Revenue</p>
  <h2>
    {highestRevenue ? `₹${highestRevenue.revenue} L` : "Loading..."}
  </h2>
  <span>{highestRevenue ? highestRevenue.year : "Please wait"}</span>
</div>

<div className="metric-card">
  <p>Highest Profit</p>
  <h2>
    {highestProfit ? `₹${highestProfit.profit} L` : "Loading..."}
  </h2>
  <span>{highestProfit ? highestProfit.year : "Please wait"}</span>
</div>

  <div className="metric-card">
    <p>Loss-making Years</p>
<h2 className="loss-value">{lossYears.length}</h2>
    <span>{lossYears.join(", ")}</span>
  </div>
</section>
          <div className="metric-card">
  <p>Latest reported revenue</p>
  <h2>
    {latestFinancial
      ? `₹${latestFinancial.revenue.toLocaleString("en-IN")} L`
      : "Loading..."}
  </h2>
  <span>{latestFinancial?.year || "Please wait"}</span>
</div>

<div className="metric-card">
  <p>Latest reported profit</p>
  <h2>
    {latestFinancial
      ? `₹${latestFinancial.profit.toLocaleString("en-IN")} L`
      : "Loading..."}
  </h2>
  <span>{latestFinancial?.year || "Please wait"}</span>
</div>

          <div className="metric-card">
  <p>Total filings</p>
  <h2>{totalFilings}</h2>
  <span>{uniqueFilings} unique filing IDs</span>
</div>
        </section>

        <section className="content-panel">
          
        
        <section className="content-panel">
  <h3>Revenue vs Profit</h3>
  <p>Year-wise financial performance (₹ lakh)</p>

  <div style={{ width: "100%", height: 320 }}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={completeFinancialData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="year"
          interval={0}
          tick={{ fontSize: 11 }}
          angle={-25}
          textAnchor="end"
          height={55}
        />
        <YAxis />
        <Tooltip />
        <Legend />

        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#2563eb"
          name="Revenue"
          connectNulls={false}
        />

        <Line
          type="monotone"
          dataKey="profit"
          stroke="#16a34a"
          name="Profit"
          connectNulls={false}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>

  <div className="data-notice">
    <strong>Missing financial data: FY 2020–21</strong>
    <p>
      No accounts filing was available for this financial year.
      Revenue and profit have not been estimated.
    </p>
  </div>
</section>
  <p>Important events from company filings</p>

  {timelineData
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((event) => (
      <div key={event.id} className="timeline-item">
        <h4>{event.title}</h4>
        <p>{event.description}</p>
        <span>{event.date} · {event.id}</span>
      </div>
    ))}
</section>
<section className="content-panel">
  <h3>Data Quality Review</h3>
  <p>Issues identified during filing analysis</p>

  <div className="timeline-item">
  <h4>Duplicate Filing</h4>
  <p>
    {uniqueDuplicateIds.length > 0
      ? `Filing ID ${uniqueDuplicateIds.join(", ")} appears more than once in the dataset.`
      : "No duplicate filing IDs detected."}
  </p>
  <span>
    {uniqueDuplicateIds.length > 0 ? "Review required" : "No issues found"}
  </span>
</div><div className="timeline-item">
  <h4>Revenue Volatility</h4>
  <p>
    Revenue decreased from ₹638 lakh in FY 2022–23
    to ₹8.91 lakh in FY 2023–24, then increased to
    ₹1,124.6 lakh in FY 2024–25.
  </p>
  <span>Review recommended</span>
</div>

  <div className="timeline-item">
    <h4>Missing Financial Year</h4>
    <p>FY 2020–21 financial information is unavailable.</p>
    <span>Missing data</span>
  </div>

  <div className="timeline-item">
    <h4>Chronology Inconsistency</h4>
<p>
  {filings.some(
    (filing) => filing.form === "Loan repaid"
  ) &&
  filings.some(
    (filing) => filing.form === "Loan registered"
  )
    ? "Loan repayment is dated before the loan registration. Chronology needs verification."
    : "No loan chronology inconsistency detected."}
</p>
    <span>Needs verification</span>
  </div>

  <div className="timeline-item">
    <h4>Revised Financial Statements</h4>
    <p>
  {filings.some(
    (filing) =>
      filing.form === "Accounts" &&
      filing.note === "Revised"
  )
    ? "FY 2021–22 contains revised financial information. Revised values are used in the financial analysis."
    : "No revised financial statements detected."}
</p>
    <span>Revision detected</span>
  </div>
</section>
<section className="content-panel filing-register">
  <h3>Filing Register</h3>
  <p>Company filing history from the source dataset</p>

  <div className="table-wrapper">
    <table>
      <thead>
        <tr>
          <th>Filing ID</th>
          <th>Filing Type</th>
          <th>Filing Date</th>
          <th>Financial Year</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
  {[...filings]
  .sort((a, b) => {
    const dateA = new Date(
      a.filed.includes("/")
        ? a.filed.split("/").reverse().join("-")
        : a.filed
    );

    const dateB = new Date(
      b.filed.includes("/")
        ? b.filed.split("/").reverse().join("-")
        : b.filed
    );

    return dateA - dateB;
  })
  .map((filing, index) => {
    const isDuplicate = uniqueDuplicateIds.includes(filing.id);

    let status = "Recorded";

    if (isDuplicate) {
      status = "Duplicate ID";
    } else if (filing.note === "Revised") {
      status = "Revised";
    } else if (
      filing.form === "Accounts" &&
      filing.financial_year === "2024-25"
    ) {
      status = "Latest";
    }

    const dateParts = filing.filed.includes("/")
      ? filing.filed.split("/")
      : filing.filed.split("-").reverse();

    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const formattedDate = `${dateParts[0]} ${
      months[Number(dateParts[1]) - 1]
    } ${dateParts[2]}`;

    return (
      <tr key={`${filing.id}-${index}`}>
        <td>{filing.id}</td>
        <td>{filing.form}</td>
        <td>{formattedDate}</td>
        <td>{filing.financial_year || "—"}</td>
        <td>{status}</td>
      </tr>
    );
  })}
</tbody>
    </table>
  </div>
</section>

        <footer>FileSure · Company Story · Data-led insights</footer>
      </main>
    </div>
  );
}

export default App;
