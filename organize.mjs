// Puts the site files into the folders Next.js expects (app/, components/, lib/, public/).
// Runs automatically before `next dev` and `next build`. Safe to run several times.
import fs from "node:fs";
import path from "node:path";

const moves = {
  "page.tsx": "app/page.tsx",
  "layout.tsx": "app/layout.tsx",
  "globals.css": "app/globals.css",
  "events-page.tsx": "app/events/page.tsx",
  "map-page.tsx": "app/map/page.tsx",
  "create-page.tsx": "app/create/page.tsx",
  "about-page.tsx": "app/about/page.tsx",
  "data.ts": "lib/data.ts",
  "supabase.ts": "lib/supabase.ts",
};
for (const c of ["EarningsCalculator", "EventList", "FirstEvent", "Icons", "IdeaBox", "JoinForm", "KinAI", "PartnerMap", "Roles", "SiteFooter", "SiteHeader"]) {
  moves[`${c}.tsx`] = `components/${c}.tsx`;
}
for (const f of ["logo.png", "icon.png", "photo-group.jpg", "photo-workshop.jpg", "demo.mp4", "demo-poster.jpg"]) {
  moves[f] = `public/${f}`;
}

let moved = 0;
for (const [from, to] of Object.entries(moves)) {
  if (!fs.existsSync(from)) continue;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.renameSync(from, to);
  moved++;
}
console.log(`organize: ${moved} file(s) moved into app/, components/, lib/, public/`);
