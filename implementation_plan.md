# Implementation Plan - Valentine's Page for Dominika

## Goal Description
Create a romantic, interactive single-page application for the user to ask his girlfriend Dominika to be his Valentine. The page will feature a playful mechanic where the "YES" button grows if "NO" is clicked, ensuring a "YES" eventually. The final screen will show a personal photo, a touching message, and falling hearts.

## User Review Required
- [ ] Review the chosen "Teddy Bear" GIF (I will select a cute one, but user might want to swap it).
- [ ] Confirm the exact text phrasing if any changes are needed.

## Proposed Changes

### Tech Stack
- **Framework**: React (via Vite) - for fast, modern development and easy interactivity.
- **Styling**: Standard CSS (or Tailwind if preferred for speed, but standard CSS enables custom animations easily). I'll use standard CSS with a focus on "Premium" aesthetics (gradients, fonts).
- **Hosting**: Prepared for Vercel.

### Assets
- **User Photo**: `/Users/mastermi/.gemini/antigravity/brain/8564c574-0a3c-47a4-9875-18d932c0c799/uploaded_media_1770250278979.jpg` -> Moved to `/src/assets/us.jpg`.
- **Teddy Bear GIF**: Will source a high-quality cute gif or use a placeholder if not found.

### Components

#### `App.jsx`
- **State**:
    - `noCount`: Integer (tracks how many times "No" was clicked).
    - `yesPressed`: Boolean (tracks if "Yes" was finally clicked).
    - `audioStarted`: Boolean (tracks if music has started).
- **Logic**:
    - `handleNoClick`: Increments `noCount`.
    - `handleYesClick`: Sets `yesPressed` to true.
    - Dynamic style for "Yes" button: `fontSize = baseSize * (1 + noCount * factor)`.
    - Audio logic: Try to auto-play; if blocked, show a "Click to open" overlay or a small floating music control.
- **Views**:
    1.  **Question View**:
        - Header: "Zostaniesz moją walentynką?"
        - Image: Cute Teddy Bear GIF.
        - Buttons: "TAK" (Green/Pink, grows), "NIE" (Red, stays same or moves).
        - **Mobile**: Stack buttons vertically if needed, ensure "TAK" button doesn't overflow screen width (wrap text or limit max-width).
    2.  **Success View**:
        - Header: "Dziękuję! Marzyłem o tym od chwili poznania się z Tobą pierwszy raz DOMINIKO!"
        - Image: The User's photo (`us.jpg`).
        - Background: Falling hearts animation.
        - **Mobile**: Ensure image fits within screen width.

### Design System
- **Colors**: Pinks, Reds, Whites. Soft gradients.
- **Typography**: Hand-written style font (e.g., Google Fonts 'Patrick Hand' or 'Pacifico').
- **Effects**: Smooth transitions, heartbeat animations.
- **Responsiveness**: Flexbox/Grid layouts with `max-width: 100%` and sensible padding for touch targets.

## Verification Plan
### Automated Tests
- None required for this simple UI.
### Manual Verification
- Run `npm run dev`.
- **Mobile Check**: Use browser DevTools to toggle device toolbar (iPhone SE/XR/12 dimensions).
- Click "NIE" multiple times -> Verify "TAK" grows but remains usable on mobile.
- Click "TAK" -> Verify transition to Success View.
- Check Success View -> Verify photo loads, text is correct, hearts are falling.
- **Audio Check**: Verify music plays (or asks for interaction to play).
