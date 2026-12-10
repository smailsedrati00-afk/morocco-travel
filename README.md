<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Morocco Travel

Morocco Travel is a React/Vite website with an optional Laravel API and MySQL backend. The deployed React site loads its read-only content snapshot from `public/content.json`; Laravel remains available for local development and future backend hosting.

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
   php artisan storage:link
   php artisan serve --host=127.0.0.1 --port=8000
   ```

5. In a second terminal at the project root, start the frontend:

   ```powershell
   npm run dev
   ```

Open `http://localhost:3000`. Vite proxies `/api` requests to Laravel on port 8000. Re-run `npm run export:content` before the initial seed if the starter content changes. The seeder only creates missing content rows, so it will not overwrite edits already saved in MySQL.

The image files are served from `public/images/`. The project includes local copies of the Wikimedia photos and a public `image-credits.html` page with their authors and licenses. New images uploaded through the admin form are saved in Laravel's public storage, and the database keeps a relative `/storage/...` path.

## Production settings

Set these variables when building the React frontend (the values are embedded into the build):

```env
VITE_API_BASE_URL=https://your-api.example.com
VITE_IMAGE_BASE_URL=https://your-frontend.example.com
```

`VITE_IMAGE_BASE_URL` is the origin serving the frontend's `public/images` files; leave it blank if those files are served from the same origin as the frontend. If Laravel is hosted, `VITE_API_BASE_URL` is its origin and Laravel-hosted uploads under `/storage` use it. The static React deployment loads its content from `/content.json` and does not require the API URL.

In `morocco-travel-api/.env`, set `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL` to the public Laravel URL, and `CORS_ALLOWED_ORIGINS` to the exact frontend origin(s), separated by commas. Set `FILESYSTEM_DISK=public` and run `php artisan storage:link` on the server so uploaded photos can be served.

For 10 MB admin uploads, configure PHP `post_max_size` to at least `16M`. Vite copies files from `public/` into `dist/` during `npm run build`. Include `public/content.json` and the files in `public/images/` in the deployment; files that are not committed to Git must be uploaded separately. To refresh the static snapshot after local database content changes, fetch the Laravel `/api/content` response and replace `public/content.json`.

Without a hosted Laravel backend, content is read-only on the deployed site: admin content edits and image uploads cannot be saved to the database. Booking, contact, and newsletter forms only update browser-local demo data (localStorage); submissions are not delivered to staff or shared across visitors. Demo login/admin access is not real authentication.

The root `vercel.json` and `public/_redirects` provide React Router fallbacks for Vercel and Netlify. Import an existing database backup as-is; do not run `migrate:fresh` or re-seed over existing content.
