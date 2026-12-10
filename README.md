# Radha–Krishna Wedding Invitation

A responsive, single-page React wedding invitation built with Vite.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open the terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Customize the invitation
- Edit `src/weddingData.js` for names, dates, times, venues, addresses and event descriptions.
- Replace `public/radha-krishna.svg` with your licensed artwork (keep the same filename, or update the image paths).
- Add an instrumental track you have permission to use at `public/music/soft-flute.mp3`. The music button never autoplays.
- Update the venue's `mapsQuery` in `src/weddingData.js`.
- The RSVP currently opens the guest's email application with the response pre-filled. To collect responses centrally, connect a backend or form service and replace the `submit` handler in `src/App.jsx`.

## Build for deployment
```bash
npm run build
```
The production site is generated in `dist/`.
