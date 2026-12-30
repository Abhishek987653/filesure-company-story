# AI Engineering Roadmap (12)

- Platform: ChatGPT
- Source: https://chatgpt.com/c/6b32a3c4-70c0-83ec-9ae4-5c01d96c6d44
- Exported at: 2026-12-30T05:55:40.306Z
- Message count: 25

## User

done

## User

done

## Assistant

Worked for a second

## Assistant

Great. Now let's publish your project on GitHub.

### Step 1 — Check Git

In VS Code, open the terminal and make sure you're in:

`C:\Users\LENOVO\filesure-company-story`

Run this command:

```powershell
git --version
```

Send me the output.

## User

Highest Revenue

## ₹1124.6 L

2024-25

Highest Profit

## ₹102.3 L

2024-25

Loss-making Years

## 2

2016-17, 2019-20 i want to correct this colums like revenue is going outer the box

## Assistant

The revenue value `₹1124.6 L` is overflowing because the metric card is too narrow or the number is too large.

Let's fix the card layout.

### Step 1

Open `src/App.css`.

Find this CSS:

```css
.metric-card h2 {
  font-size: 20px;
  overflow-wrap: anywhere;
}
```

Replace it with:

```css
.metric-card h2 {
  font-size: clamp(16px, 2vw, 22px);
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 100%;
}
```

Save using **Ctrl + S** and check the dashboard.

Tell me `done` when you have checked it.

## User

no found

## Assistant

No problem. Let's locate the correct CSS first.

1. Open `src/App.css`.
2. Press **Ctrl + F**.
3. Search for:

```css
.metric-card
```

Tell me what CSS you find around `.metric-card`. You can also send a screenshot. I'll give you the exact replacement.

## User

.metric-card {
  padding: 24px;
  border-radius: 14px;
  border: 1px solid #e8edf3;
  box-shadow: 0 3px 12px rgba(15, 23, 42, 0.03);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.metric-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.07);
}

## Assistant

Good. We found the correct CSS.

### Step 2 — Add the number formatting

In `App.css`, find the `.metric-card` section you shared.

**Add this code immediately below it**, before `.metric-card:hover`:

```css
.metric-card h2 {
  font-size: 22px;
  line-height: 1.3;
  white-space: normal;
  overflow-wrap: anywhere;
  max-width: 100%;
}
```

Save with **Ctrl + S** and refresh the browser.

Check whether `₹1124.6 L` now fits inside the card. Tell me `done` or send a screenshot.

## User

Highest Revenue

## ₹1124.6 L

2024-25

Highest Profit

## ₹102.3 L

2024-25

Loss-making Years

## 2

2016-17, 2019-20 yes but that square size is small adjust size like all show in nit and clean

## Assistant

Great! Now let's make all three dashboard cards equal-sized, wider, and cleaner.

### Step 3 — Adjust the card layout

Open `src/App.css` and press **Ctrl + F**. Search for:

```css
.cards
```

Send me the CSS you find for `.cards`. I'll adjust the grid so all three cards have equal width and enough space for their content.

## User

.cards {
    gap: 14px;
  }

  .metric-card {
    padding: 18px;
  }

  .timeline-item {
    padding-left: 22px;
  }
}

## Assistant

This is the mobile CSS section. We need to adjust the main card layout too.

### Step 4

In `App.css`, search for the **first occurrence** of:

```css
.cards {
```

Look for the section outside `@media` (not inside the mobile section).

Send me that CSS code. Then I'll make all three cards equal-sized, with clean spacing and readable numbers on laptop and mobile.

## User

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

## Assistant

Perfect. Replace your existing `.cards` and `.metric-card` CSS section with this:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  width: 100%;
}

.metric-card {
  background: white;
  border: 1px solid #e8edf2;
  border-radius: 14px;
  padding: 26px 22px;
  min-width: 0;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);
}

.metric-card p {
  font-size: 14px;
  color: #778395;
  margin: 0;
}

.metric-card h2 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(20px, 2vw, 26px);
  line-height: 1.3;
  margin: 15px 0 8px;
  overflow-wrap: anywhere;
}

.metric-card span {
  font-size: 13px;
  color: #16856b;
}
```

**Also add this responsive rule** at the bottom of `App.css`:

```css
@media (max-width: 700px) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .metric-card {
    padding: 18px;
    min-height: 135px;
  }
}

@media (max-width: 420px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
```

Save and refresh. All three cards should be equal-sized on laptop, with two columns on medium screens and one column on very small screens.

Tell me how it looks.

## User

all ok just now highest revinue highest profit and loss making year text is just outof box fix this

## Assistant

The card titles are overflowing. Let's fix their text wrapping.

In `App.css`, find `.metric-card p` and replace it with:

```css
.metric-card p {
  font-size: 14px;
  color: #778395;
  margin: 0;
  line-height: 1.5;
  white-space: normal;
  overflow-wrap: anywhere;
  max-width: 100%;
}
```

Also add this inside `.metric-card`:

```css
box-sizing: border-box;
```

Save with **Ctrl + S** and refresh the browser. The titles should stay inside their cards and wrap neatly if needed.

## User

all done now lets deploy it

## Assistant

Worked for a second

## Assistant

Let's deploy your FileSure project using **GitHub + Vercel**. Vercel is free for personal projects and works well with React + Vite.

We'll do it step by step.

### Step 1 — Check Git installation

Open the VS Code terminal.

Make sure the terminal location is:

`C:\Users\LENOVO\filesure-company-story`

Run:

```powershell
git --version
```

Send me the output.

If Git is installed, we'll upload your project to a public GitHub repository and then deploy it on Vercel.

## User

git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ git --version
+ ~~~
    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\LENOVO\filesure-company-story>

## Assistant

Worked for a couple of seconds

## Assistant

Git is not installed or Windows cannot find it. We need Git to upload your project to GitHub.

### Step 2 — Install Git for Windows

1. Open the official website: <Link url="https://git-scm.com/downloads/win" title="Download Git for Windows"/>.
2. Download the **64-bit Git for Windows Setup**.
3. Open the downloaded installer.
4. Keep the default options and click **Next** until installation finishes.

After installation, close and reopen VS Code.

Then run:

```powershell
git --version
```

Send me the output. We'll continue with GitHub upload next.

## Assistant

After installation, close and reopen VS Code.

Then run:

```powershell
git --version
```

Send me the output. We'll continue with GitHub upload next.
