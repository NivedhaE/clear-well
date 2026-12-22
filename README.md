# Clearwell Clinic site

React + TypeScript + Vite + TanStack Router + Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build
npm run preview
```

## Where to edit
- `src/data.ts` – treatments, plan steps, reasons, doctors, branches
- `src/components/Booking.tsx` – connect the form in `onSubmit`
- `src/index.css` – colours and fonts (`:root` and `@theme`)
- `src/router.tsx` – routes (`/` and `/thanks`)
- Replace placeholder name, phone, WhatsApp number (`src/pages/Home.tsx`) and addresses.
