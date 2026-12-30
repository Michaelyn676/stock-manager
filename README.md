# Product, Inventory and Sales Manager

A web application for small e-commerce businesses to record products, sales and expenses, and to see profit or loss and low stock.

Live app: https://michaelyn676.github.io/stock-manager/

## Features
- Home page, registration and login
- Private records for each account
- Add, edit, delete, search and export products (CSV)
- Sales that check and reduce stock automatically
- Expense records
- Dashboard with revenue, cost of goods sold, expenses, profit or loss and low stock

## Tools
HTML, CSS, JavaScript, Supabase (database and login) and GitHub Pages.

## Setup
1. Create a Supabase project.
2. In the SQL Editor, run `database-setup.sql`, then create your first account under Authentication > Users.
3. Run `register-upgrade.sql`.
4. Allow new sign-ups and turn off "Confirm email".
5. Put the project URL and publishable key in `config.js`.
6. Open `index.html` with a local server such as Live Server.

## Security
Row Level Security limits each user to their own records. Only the publishable key is in the code. Test data is made up.

## Limitations
- Email addresses are not confirmed.
- Accounts cannot share records, and there are no staff roles.
- The dashboard shows all-time totals only, and reads at most 1,000 records per table by default.
- Sales and expenses cannot be edited or deleted in the app.

## AI use
Claude, an AI assistant, generated most of the codes and drafted the design and README. I also wrote the report myself with a little guidance from claude. I chose the project idea and features, set up Supabase and GitHub, added the files, and tested and deployed the application. I wrote the Dashboard logout function with guidance from Claude. I also used the slides to make me understand the concept.
