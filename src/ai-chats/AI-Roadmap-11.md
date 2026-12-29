
done
Excellent! All five Data Quality findings now have dynamic checks where possible. ✅

Next, we'll finish the remaining assignment requirements:

Verify the filing register and financial calculations.

Improve the mobile and desktop design.

Add GitHub repository and deploy the website.

Prepare the 5-minute demo video.

Export the complete AI conversation history into ai-chats.

Next task: Final verification
Before deployment, let's check that your app has no errors.

Do this now:

Open your browser at http://localhost:5173/.

Press F12.

Select the Console tab.

Check whether any red error messages appear.

Google Chromeを使ったデバッグ/JavaScript - ホームページ入門サイト
Tell me either No errors or send me the red error message.

We'll then move to GitHub and deployment.

Download the React DevTools for a better development experience: https://react.dev/link/react-devtools
App.jsx:100 Complete financial data: Array(9)
App.jsx:100 Complete financial data: Array(9)
App.jsx:100 Complete financial data: Array(9)
App.jsx:100 Complete financial data: Array(9)
Good news! No errors

These are informational messages, not errors.

React DevTools message: normal recommendation.

Complete financial data: Array(9): your temporary debugging message.

Four appearances can happen because React re-renders your component.

Remove the temporary debug message
Open src/App.jsx.

Press Ctrl + F.

Search:

console.log("Complete financial data:"

Delete that entire console.log line.

Press Ctrl + S.

Your financial chart will continue working.

Tell me done. Next, we'll publish your project on GitHub.

done
Great. Next, let's publish your project on GitHub.

Step 1 — Check Git
In VS Code, open the Terminal at the bottom. Make sure the terminal is in:

C:\Users\LENOVO\filesure-company-story

Run this command:

git --version

Tell me what output you get.

git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ git --version
+ ~~~
    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
PS C:\Users\LENOVO\filesure-company-story>
Git is not installed or Windows cannot find it. We need Git before uploading your project.

Step 2 — Install Git
Open the official download page: Git for Windows.

Download the 64-bit Git for Windows Setup.

Run the installer.

Keep the default options and click Next until installation finishes.

After installation, close and reopen VS Code. Then run:

git --version

Send me the output.





