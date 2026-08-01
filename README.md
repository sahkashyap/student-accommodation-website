# PG Finder — Student Accommodation Website

A responsive web application where students can browse, filter, view details of,
and shortlist PG (Paying Guest) accommodation listings.

## Tech Stack
- **Frontend:** HTML5, CSS3, Bootstrap 5, vanilla JavaScript (Fetch API for AJAX)
- **Backend:** PHP (PDO with prepared statements)
- **Database:** MySQL
- **Advanced layer:** AJAX for reload-free interactions; React (Vite) component for the property listing

## Project Approach

This project uses a classic PHP + MySQL core for all CRUD operations (listing,
details, authentication, shortlist), because that combination maps directly onto
the relational structure of PGs, amenities, and users, and keeps deployment
simple on any standard shared host. AJAX (via the Fetch API) is layered on top so
that filtering, shortlisting, and login/signup all happen without full page
reloads, which noticeably improves perceived performance and usability on
mobile.

React was introduced deliberately as an **incremental** addition rather than a
full rewrite: only the property listing view was rebuilt as a component
(`react-app/src/components/PropertyListing.jsx`), consuming the *same* JSON API
that the PHP+JS pages use. This mirrors how real production codebases often
adopt React gradually inside an existing server-rendered application, rather
than rewriting everything at once.

The database schema is fully normalized: `properties` and `amenities` are
linked through a `property_amenities` junction table (many-to-many), and
`interested_users` tracks shortlists as a junction table between `users` and
`properties`, avoiding any duplicate or denormalized data.

## Folder Structure
```
student-accommodation-website/
├── index.php                 # Property listing page
├── property-details.php      # Single property detail page
├── login.php / signup.php    # Auth pages
├── generate_hash.php         # One-time helper to generate a bcrypt hash
├── config/db.php             # PDO database connection
├── api/                      # JSON API endpoints (called via AJAX)
│   ├── properties.php
│   ├── property.php
│   ├── interest.php
│   └── auth.php
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/
├── react-app/                # Standalone Vite + React sub-project
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── database/schema.sql
└── README.md
```

---

## 1. Local Setup (XAMPP / WAMP / MAMP)

1. Install [XAMPP](https://www.apachefriends.org/) (Windows/Mac/Linux) or WAMP (Windows).
2. Copy the entire `student-accommodation-website/` folder into your server's web root:
   - XAMPP: `C:\xampp\htdocs\student-accommodation-website\` (Windows) or `/Applications/XAMPP/htdocs/` (Mac)
3. Start **Apache** and **MySQL** from the XAMPP/WAMP control panel.
4. Open **phpMyAdmin** (`http://localhost/phpmyadmin`).
5. Click **Import**, choose `database/schema.sql`, and run it. This creates the
   `student_accommodation` database with all tables and seed data.
6. Open `config/db.php` and confirm `DB_USER` / `DB_PASS` match your local MySQL
   setup (defaults `root` / empty password work for most XAMPP installs).
7. Visit `http://localhost/student-accommodation-website/index.php` in your browser.

### Alternative: PHP's built-in server (no XAMPP needed)
```bash
cd student-accommodation-website
php -S localhost:8000
```
Then open `http://localhost:8000`.

### Test accounts
The seed data's password hashes are placeholders. Either:
- Sign up fresh through `signup.php` (recommended), or
- Run `php generate_hash.php` to print a real bcrypt hash for `password123`,
  then update the seed rows in phpMyAdmin with that hash.

---

## 2. Writing & Running the Code in VS Code

1. **Install VS Code**: https://code.visualstudio.com/
2. **Install recommended extensions**:
   - "PHP Intelephense" (PHP autocomplete/linting)
   - "MySQL" or "SQLTools" (browse your database from VS Code)
   - "Live Server" (optional, for pure static preview — not needed for PHP pages)
   - "ES7+ React/Redux/React-Native snippets" (for the React sub-app)
3. **Open the project folder**: `File → Open Folder…` → select `student-accommodation-website/`.
4. **Run the PHP site** from VS Code's integrated terminal (`` Ctrl+` ``):
   ```bash
   php -S localhost:8000
   ```
   Then open the printed URL in your browser. Every time you save a `.php`,
   `.js`, or `.css` file, just refresh the browser — no build step needed for
   the PHP/JS part.
5. **Run the React sub-app** (separate terminal tab):
   ```bash
   cd react-app
   npm install
   npm run dev
   ```
   This opens the component in isolation at `http://localhost:5173` for fast development.
6. **Debugging**: use `console.log()` in `main.js` / React files and check the
   browser DevTools console (F12). For PHP errors, check the terminal running
   `php -S` — errors print there.

---

## 3. Deployment — Step by Step

### Option A: Shared PHP hosting (e.g., InfinityFree, Hostinger)
1. Sign up and create a MySQL database through your host's control panel (e.g., cPanel).
2. Note the DB host, database name, username, and password provided by your host.
3. Update `config/db.php` with these production credentials.
4. Open phpMyAdmin on your host, import `database/schema.sql`.
5. Upload the project files via **FTP** (FileZilla) or the host's File Manager —
   upload everything **except** `react-app/node_modules/`.
6. If you built the React component (`cd react-app && npm run build`), also
   upload the generated `react-app/dist/` folder, and uncomment the
   `<div id="react-root">` + script tag in `index.php` to embed it.
7. Visit your domain (e.g., `https://yourproject.free.host`) to confirm it works.

### Option B: A VPS / cloud server (e.g., DigitalOcean, AWS EC2)
1. Provision a Ubuntu server and install a LAMP stack:
   ```bash
   sudo apt update
   sudo apt install apache2 mysql-server php php-mysql libapache2-mod-php -y
   ```
2. Copy your project into `/var/www/html/student-accommodation-website/`.
3. Log into MySQL and import the schema:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
4. Update `config/db.php` with your server's MySQL credentials.
5. Set correct permissions:
   ```bash
   sudo chown -R www-data:www-data /var/www/html/student-accommodation-website
   ```
6. Restart Apache: `sudo systemctl restart apache2`.
7. Point your domain's DNS A record to the server's IP address.
8. (Recommended) Install a free SSL certificate with Certbot:
   ```bash
   sudo apt install certbot python3-certbot-apache -y
   sudo certbot --apache
   ```

### Option C: Platforms like Render / Railway (Docker-based PHP deploy)
1. Add a simple `Dockerfile` (PHP + Apache image) if the platform requires one.
2. Provision a managed MySQL add-on/service from the same platform.
3. Set environment variables or edit `config/db.php` to point to the managed
   database's host/credentials.
4. Push your code to GitHub and connect the repository to the platform for
   auto-deploy on every push.

### Publishing the code to GitHub (needed for your submission deliverables)
```bash
cd student-accommodation-website
git init
git add .
git commit -m "Initial commit: Student Accommodation Website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## 4. Final Deliverables Checklist
- [ ] Live project URL (after completing Section 3 above)
- [ ] GitHub repository link (after completing the git steps above)
- [ ] `database/schema.sql` (already included)
- [ ] Screenshots: Property Listing Page, Property Detail Page, AJAX-based interaction (shortlist toggle)
- [ ] This README as the "brief document explaining the project and approach"
