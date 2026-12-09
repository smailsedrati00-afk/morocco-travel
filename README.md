<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Morocco Travel

Morocco Travel is a React/Vite website backed by a Laravel API and MySQL. Destination content and the site's image URLs are loaded from the database through `/api/content`.

## Run locally with XAMPP

**Requirements:** XAMPP (Apache and MySQL), PHP 8.2+, Composer, and Node.js.

1. Start MySQL in the XAMPP Control Panel and create a database named `morocco_travel` in phpMyAdmin.
2. In `morocco-travel-api/.env`, set `DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=morocco_travel`, and your MySQL username/password.
3. From the project root, export the current website content:

   ```powershell
   npm install
   npm run export:content
   ```

4. In a terminal, install and initialize Laravel:

   ```powershell
   cd morocco-travel-api
   composer install
   php artisan key:generate
   php artisan migrate --seed
   php artisan serve --host=127.0.0.1 --port=8000
   ```

5. In a second terminal at the project root, start the frontend:

   ```powershell
   npm run dev
   ```

Open `http://localhost:3000`. Vite proxies `/api` requests to Laravel on port 8000. Re-run `npm run export:content` before the initial seed if the starter content changes. The seeder only creates missing content rows, so it will not overwrite edits already saved in MySQL.

The existing Wikimedia image URLs are stored in MySQL and returned by the API; browsers load those image files from Wikimedia. Images uploaded through the admin form are saved as data URLs in the database content.

For deployments where Vite's development proxy is unavailable, configure the web server to reverse-proxy `/api` to Laravel.
