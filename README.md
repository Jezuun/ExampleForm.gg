User Registration and Search Page

Practice final exam for Internet Programming: a registration page that validates input with regular expressions, submits with AJAX, and loads and searches users from a JSON file.

Files
File	What it does
index.html	The page: registration form, search box, results area, #message and #status divs
style.css	Styling, including the .green and .red message colors
script.js	All the JavaScript (jQuery): validation, AJAX submit, load users, search
submit.php	Receives the POST from the form and replies "Registration Successful"
users.json	7 sample users loaded by AJAX
Features 
Email (RegEx): must contain @ (not at the start) and end with .ca or .com. Shows "Valid Email" (green) or "Invalid Email" (red) in #message.
Phone (RegEx): format 514-555-1234. Shows "Valid Phone Number" or "Invalid Phone Number".
Password (RegEx): at least 8 characters with an uppercase letter, a lowercase letter and a number. Shows "Strong Password" or "Weak Password".
AJAX submit: the form is sent to submit.php with POST, without refreshing the page. Shows "Registration Successful" (green). The form is only sent if all validation passes.
Load users: users.json is loaded with AJAX and every user is shown in #results.
Error handling: #status shows "Data loaded successfully" or "Error loading data".

Extra: the search box filters the user list by name as you type.

How to run

The page uses AJAX and PHP, so it must be opened through a local server. Opening index.html by double-clicking will not work.

Windows (WAMP)

Start WAMP and wait for the icon to turn green.
Copy this folder into C:\wamp64\www\.
Open http://localhost/final/ (use the folder's name).

Mac (MAMP)

Start MAMP and click Start.
Copy this folder into /Applications/MAMP/htdocs/.
Open http://localhost:8888/final/ (check the port shown in the MAMP window).
How to test
The user list loads and "Data loaded successfully" appears.
Try @x.com, a@x.org, 5145551234 and abc in the fields to see the red messages.
Use a@x.com, 514-555-1234 and Abcdefg1 to see "Registration Successful".
Type part of a name (for example jo) in the search box to filter the list.
