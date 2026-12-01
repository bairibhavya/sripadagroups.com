# Sripada Capital Avenue — React + Vite

This is the local React conversion of the supplied website. It preserves the
four original page URLs, CSS cascade, assets, HTML content, interaction scripts,
animations and cross-page navigation. React components render the page markup;
the original interaction engine initializes after the page is mounted.

## Run locally

1. Extract the ZIP to a writable folder, for example `C:\Projects\sripada-react`.
2. Open that folder (the one containing `package.json`) in VS Code.
3. Install Node.js 20 or later if needed.
4. Open the terminal and run:

   ```sh
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To build the production files locally, run `npm run build`. To inspect the
production build locally, run `npm run preview`. The build output is `dist/`.

## Structure

- `src/pages/`: React page components for Home, Projects, Capital Avenue and Contact.
- `src/behavior/`: Original interaction modules, initialized in their original order.
- `public/`: Original CSS, images, fonts, brochure and other assets.
- `vite.config.js`: Multi-page build configuration, preserving the existing URL paths.

No deployment or hosting service is configured.
