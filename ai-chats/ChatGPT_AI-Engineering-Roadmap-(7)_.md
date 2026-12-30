# AI Engineering Roadmap (7)

- Platform: ChatGPT
- Source: https://chatgpt.com/c/6b3263c6-bf4c-83ec-b1eb-39b56f9c323d
- Exported at: 2026-12-30T05:53:51.769Z
- Message count: 35

## Assistant

Great! <badge color="success">Node.js working</badge> Your Node version is `v26.15.1`.

The issue is only with PowerShell blocking the `npm.ps1` script. **We can avoid changing the security policy.**

Run this command:

```powershell
npm.cmd -v
```

`npm.cmd` runs npm through its Windows command file instead of the blocked PowerShell script.

Send me the version number you get. Then we'll move to the next step.

## User

11.21.3

## Assistant

<badge color="success">Node.js and npm both working!</badge>

- Node.js: `v26.15.1`
- npm: `11.21.3`

Now let's create your FileSure project.

**Step 1:** Open PowerShell and run:

```powershell
cd C:\Users\LENOVO
```

Then tell me when it's done. We'll proceed one step at a time.

## User

PS C:\WINDOWS\System32> cd C:\Users\LENOVO
PS C:\Users\LENOVO>

## Assistant

Perfect! You're now in your user folder.

**Step 2: Create the FileSure project**

Run this command:

```powershell
npm.cmd create vite@latest filesure-company-story -- --template react
```

This creates a new React project using Vite.

If it asks `Ok to proceed?`, type `y` and press Enter.

Send me the output. We'll handle the next step together.

## User

create-vite v9.4.2

|
*  Which linter to use?
|  > Oxlint
|    ESLint
|  ↑/↓ to navigate • Enter: confirm

## Assistant

Select **ESLint** using your keyboard:

1. Press the **↓ (Down Arrow)** once.
2. You should see ESLint selected.
3. Press **Enter**.

ESLint helps identify coding mistakes in your React project.

Send me the next screen.

## User

add vita devlop yes or no

## Assistant

Select **No** for now.

We don't need the Vite experimental dev server for this project. Keep things simple and stable.

## User

Which linter to use?
|  ESLint
|
o  Add Vite DevTools?
|  No
|
o  Install with npm and start now?
|  Yes
Error: EPERM: operation not permitted, mkdir 'C:\Windows\System32\filesure-company-story'
    at Object.mkdirSync (node:fs:1767:26)
    at file:///C:/Users/LENOVO/AppData/Local/npm-cache/_npx/1415fee72ff6294b/node_modules/create-vite/dist/index.js:211:2527
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5) {
  errno: -4048,
  code: 'EPERM',
  syscall: 'mkdir',
  path: 'C:\\Windows\\System32\\filesure-company-story'
}

## Assistant

No problem. This error happened because Vite tried to create the project inside `C:\Windows\System32`, where Windows restricts folder creation.

We need to create it inside your user folder instead.

**Step 1:** In PowerShell, run:

```powershell
cd C:\Users\LENOVO
```

**Step 2:** Run the project creation command again:

```powershell
npm.cmd create vite@latest filesure-company-story -- --template react
```

Choose:
- Linter: ESLint
- Vite DevTools: No
- Install with npm and start now: Yes

This time it should create the project in the correct location.

Send me the output after running it.

## User

VITE v8.4.6  ready in 5643 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

## Assistant

<badge color="success">Success! Your React project is running.</badge>

Your FileSure project is available here:

<Link url="http://localhost:5173/" title="Open FileSure locally"/>

**Step 3: Open the project in VS Code**

Keep the PowerShell terminal running. Open a **second PowerShell terminal** and execute:

```powershell
cd C:\Users\LENOVO\filesure-company-story
code .
```

This opens your project folder in VS Code.

Tell me when VS Code opens. Next, we'll connect the actual company filings JSON and build the dashboard step by step.

## User

done it

## Assistant

Excellent! Now let's verify your React project structure before writing code.

### Step 4: Open `src`

In VS Code's left Explorer panel:

1. Expand the `src` folder.
2. Find `App.jsx`.
3. Click `App.jsx`.

**Don't change anything yet.**

Tell me when `App.jsx` is open. We'll build the FileSure dashboard together, one component at a time.

## User

what do next

## Assistant

Now we'll start building your **FileSure – Company Story** application.

### Step 5: Open `src/App.jsx`

In VS Code:

1. Click `src`.
2. Open `App.jsx`.
3. Select all existing code (`Ctrl + A`).
4. Delete it.

Before I give you the new code, let's confirm one thing:

**Is `App.jsx` currently open in VS Code?**

## User

yes

## Assistant

Worked for a couple of seconds

## Assistant

Great! Now we'll replace the default Vite screen with the first version of your **FileSure Company Story dashboard**.

We'll build it professionally, with:
- Company overview
- Revenue and profit summary
- Year-by-year financial performance
- Company timeline
- Data quality alerts

First, let's install the chart library we'll use for financial graphs.

### Step 5A: Install Recharts

In VS Code, open **Terminal → New Terminal**.

Make sure the terminal is inside:

`C:\Users\LENOVO\filesure-company-story`

Run:

```powershell
npm.cmd install recharts
```

This library will help us create professional revenue and profit charts.

Wait until installation finishes, then send me the output.

## User

cannot edit in read only server

## Assistant

That message usually means you're trying to edit a file in a read-only preview or server view rather than your local project.

Let's fix it.

### Step 1: Check VS Code

Look at the VS Code window title. Does it show your project folder `filesure-company-story`?

### Step 2: Open the correct folder

In VS Code:

1. Click **File → Open Folder**.
2. Navigate to `C:\Users\LENOVO\filesure-company-story`.
3. Select **Select Folder**.
4. Open `src → App.jsx`.

You should now be able to edit the file.

**One question:** Is the read-only message appearing when you edit `App.jsx`, or when you try to type commands in the Terminal?

## User

command in terminal not code

## Assistant

Got it. The terminal is read-only because you're likely using the **Vite output/Debug Console**, not the actual terminal.

Let's open the correct one.

1. In VS Code, click **Terminal** in the top menu.
2. Select **New Terminal**.
3. A terminal should open at the bottom.
4. Run:

```powershell
cd C:\Users\LENOVO\filesure-company-story
npm.cmd install recharts
```

Wait for installation to finish.

If you still see read-only, send me a screenshot of your VS Code bottom panel.

## User

there are many option json language server json server

## Assistant

You're probably seeing VS Code's terminal profile options.

Choose **PowerShell** — not JSON Language Server or JSON Server.

If you don't see PowerShell:

1. Press `Ctrl + Shift + P`.
2. Type `Terminal: Create New Terminal`.
3. Select that command.
4. Choose **PowerShell** if prompted.

Then run:

```powershell
cd C:\Users\LENOVO\filesure-company-story
npm.cmd install recharts
```

Send me what appears.

## User

installing

## Assistant

Perfect! Let the installation finish.

Once completed, you should see something like:

`added ... packages`

Then tell me **done**. We'll start creating the actual FileSure dashboard in `App.jsx`.

## User

32 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS C:\Users\LENOVO\filesure-company-story>

## Assistant

<badge color="success">Recharts installed successfully!</badge>

No vulnerabilities found. Great.

### Step 6: Prepare the dashboard

Now open `src → App.jsx`.

1. Press `Ctrl + A`.
2. Delete the existing code.
3. Paste this starter dashboard:

<CodeBlock language="jsx" editable>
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
</CodeBlock>

**Important:** The financial figures here are starter placeholders from our earlier review. We'll verify them against the actual JSON before finalizing the dashboard.

After pasting, press `Ctrl + S`.

Tell me when saved.

## User

saved

## Assistant

Excellent! Now let's style your dashboard to make it look like a professional SaaS product.

### Step 7: Open `src/App.css`

1. Click `src`.
2. Open `App.css`.
3. Press `Ctrl + A`.
4. Delete the existing code.
5. Paste this:

<CodeBlock language="css" editable>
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
</CodeBlock>

Save using `Ctrl + S`.

Then open `http://localhost:5173/` in your browser and tell me what you see.

## User

company profile of tarangani

## Assistant

Worked for a couple of seconds

## Assistant

## Company profile: Tarangini Packaging

In our FileSure assignment, **Tarangini Packaging** is the company whose financial filings we are using to build the company-story dashboard.

One important clarification: I couldn't verify a reliable public company profile for an Indian company with the exact name **Tarangini Packaging**. It may be a fictional or anonymised company name used in the assignment dataset. So we should not invent its industry, address, directors, or incorporation details.

### Profile for the dashboard

| Field | Information |
|---|---|
| Company name | Tarangini Packaging |
| Data source | FileSure-provided filings JSON |
| Profile type | Company financial and filing history |
| Financial period | FY 2016–17 to FY 2024–25 |
| Main sections | Overview, Financials, Timeline, Data Quality |
| Verification status | Public identity not independently verified |

### What the company profile should show

1. **Company overview** – company name and verified registration details, if available.
2. **Financial performance** – year-wise revenue and profit.
3. **Filing timeline** – important filings, loans, revisions and other events.
4. **Data quality** – missing financial years, duplicate records and inconsistent dates.
5. **Filing history** – filing IDs, filing dates and revisions.

**Important for your assignment:** Present Tarangini Packaging as a company profile based on the supplied dataset, not as a verified real-world business. This demonstrates that you understand the difference between source data and assumptions.

The official dataset URL is <Link url="https://careers.filesure.in/public/data/filings.json" title="FileSure filings JSON"/>.
