
Missing Financial Year
FY 2020–21 financial information is unavailable

Good. That's the text displayed on your dashboard.

Now go back to VS Code → src/App.jsx and find the complete block:

<div className="timeline-item">
  <h4>Missing Financial Year</h4>
  <p>FY 2020–21 financial information is unavailable.</p>
  <span>Missing data</span>
</div>

Replace it with:

<div className="timeline-item">
  <h4>Missing Financial Year</h4>
  <p>
    {allYears.filter(
      (year) => !financialData.some((item) => item.year === year)
    ).join(", ") || "No missing financial years detected."}
    {allYears.some(
      (year) => !financialData.some((item) => item.year === year)
    ) && " financial information is unavailable."}
  </p>
  <span>Missing data</span>
</div>

This checks which financial years have no accounts filing.

Save with Ctrl + S, refresh the browser, and tell me what appears under Missing Financial Year.

Data Quality Review
Issues identified during filing analysis

Duplicate Filing
Filing ID S1081 appears more than once in the dataset.

Review required

Missing Financial Year
FY 2020–21 financial information is unavailable.

Missing data

Chronology Inconsistency
Loan repayment is dated before the loan registration.

Needs verification

Revised Financial Statements
FY 2021–22 contains revised financial information.

Revision detected

Filing Register
Company filing history from the source dataset

Filing ID	Filing Type	Filing Date	Financial Year	Status
S1001	Incorporation	11 Jul 2016	—	Recorded
S1014	Accounts	28 Oct 2017	2016–17	Recorded
S1077	Share allotment	15 Feb 2019	—	Recorded
S1081	Accounts	29 Oct 2019	2018–19	Duplicate ID
S1102	Loan registered	20 Jan 2020	—	Recorded
S1171	Accounts (Revised)	15 Dec 2022	2021–22	Revised
S1266	Accounts	30 Oct 2025	2024–25	Latest
FileSure · Company Story · Data-led insights all website output

Good! Your dashboard is now displaying the Data Quality Review and Filing Register.

I can see the next important improvement needed for your FileSure assignment.

Current progress
Working JSON connection, filing count, financial chart and duplicate detection.

Needs improvement Filing Register currently displays only 7 selected records, although the source JSON contains 19 records.

Next task — Make the Filing Register dynamic
We should display all 19 original filing records automatically, including:

Filing ID

Filing type

Filing date

Financial year

Filing status

This will make the dashboard genuinely data-driven rather than relying on sample rows.

First: In VS Code, press Ctrl + F and search for:

<table>

Send me the table code from <table> to </table>. I'll help you connect it to all 19 JSON records without disturbing your design.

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
        <tr>
          <td>S1001</td>
          <td>Incorporation</td>
          <td>11 Jul 2016</td>
          <td>—</td>
          <td>Recorded</td>
        </tr>
        <tr>
          <td>S1014</td>
          <td>Accounts</td>
          <td>28 Oct 2017</td>
          <td>2016–17</td>
          <td>Recorded</td>
        </tr>
        <tr>
          <td>S1077</td>
          <td>Share allotment</td>
          <td>15 Feb 2019</td>
          <td>—</td>
          <td>Recorded</td>
        </tr>
        <tr>
          <td>S1081</td>
          <td>Accounts</td>
          <td>29 Oct 2019</td>
          <td>2018–19</td>
          <td>Duplicate ID</td>
        </tr>
        <tr>
          <td>S1102</td>
          <td>Loan registered</td>
          <td>20 Jan 2020</td>
          <td>—</td>
          <td>Recorded</td>
        </tr>
        <tr>
          <td>S1171</td>
          <td>Accounts (Revised)</td>
          <td>15 Dec 2022</td>
          <td>2021–22</td>
          <td>Revised</td>
        </tr>
        <tr>
          <td>S1266</td>
          <td>Accounts</td>
          <td>30 Oct 2025</td>
          <td>2024–25</td>
          <td>Latest</td>
        </tr>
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
Perfect. We found the exact table. Right now, it contains only 7 manually written rows. We'll replace those with rows generated automatically from your JSON file, so all 19 filings appear.

Step 1 — Replace only the <tbody> section
In src/App.jsx, select everything starting from:

<tbody>

up to and including:

</tbody>

Replace that entire section with this code:

<tbody>
  {filings.map((filing, index) => {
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

What this does:

Reads every filing from your JSON file.

Displays all 19 records automatically.

Converts both date formats into readable dates.

Identifies duplicate IDs, revised accounts and the latest accounts.

Keeps both S1081 records visible rather than silently deleting one.

Do only Step 1 for now. Save App.jsx using Ctrl + S.

Tell me what appears in your browser.





