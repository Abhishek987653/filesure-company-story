
all ok just now highest revinue highest profit and loss making year text is just outof box fix this
The card titles are overflowing. Let's fix their text wrapping.

In App.css, find .metric-card p and replace it with:

.metric-card p {
  font-size: 14px;
  color: #778395;
  margin: 0;
  line-height: 1.5;
  white-space: normal;
  overflow-wrap: anywhere;
  max-width: 100%;
}

Also add this inside .metric-card:

box-sizing: border-box;

Save with Ctrl + S and refresh the browser. The titles should stay inside their cards and wrap neatly if needed.

all done now lets deploy it
Let's deploy your FileSure project using GitHub + Vercel. Vercel is free for personal projects and works well with React + Vite.

We'll do it step by step.

Step 1 — Check Git installation
Open the VS Code terminal.

Make sure the terminal location is:

C:\Users\LENOVO\filesure-company-story

Run:

git --version

Send me the output.

If Git is installed, we'll upload your project to a public GitHub repository and then deploy it on Vercel.

git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ git --version
+ ~~~
    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
PS C:\Users\LENOVO\filesure-company-story>
Git is not installed or Windows cannot find it. We need Git to upload your project to GitHub.

Step 2 — Install Git for Windows
Open the official website: Download Git for Windows.

Download the 64-bit Git for Windows Setup.

Open the downloaded installer.

Keep the default options and click Next until installation finishes.

After installation, close and reopen VS Code.

Then run:

git --version

Send me the output. We'll continue with GitHub upload next.





