# Product, Inventory and Sales Manager

A web application for small e-commerce businesses to record products, sales and expenses, and to see profit or loss and low stock.

## Features
- Staff login
- Add, edit, delete, search and export products (CSV)
- Sales that check and reduce stock automatically
- Expense records
- Dashboard with revenue, cost of goods sold, expenses, profit or loss and low stock

## Tools
HTML, CSS, JavaScript, Supabase (database and login) and GitHub Pages.

## Setup
1. Create a Supabase project and run `database-setup.sql` in the SQL Editor.
2. Turn off public sign-ups and create a staff user.
3. Put the project URL and publishable key in `config.js`.
4. Open `index.html` with a local server such as Live Server.

## Security
Row Level Security allows only logged-in users to access data. Only the publishable key is in the code. Test data is made up.

## Limitations
- All staff have the same permissions.
- The dashboard shows all-time totals only, and reads at most 1,000 records per table by default.
- Sales and expenses cannot be edited or deleted in the app.

## AI use
Claude, an AI assistant, generated most of the code and drafted the design and README. I chose the project idea and features, set up Supabase and GitHub, added the files, and tested and deployed the application. I also used the slides to help me understand the concept.
