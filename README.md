Next.js + Strapi Starter (zip)
==============================
What you get:
- frontend/ : Next.js + Tailwind frontend (fetches from Strapi API)
- strapi-backend/ : Starter instructions + content-type JSON examples to import into Strapi

How to run (local):
1) Strapi (recommended):

   npx create-strapi-app@latest backend --quickstart
   // OR to a different folder:
   npx create-strapi-app@latest my-strapi --quickstart

   Then open http://localhost:1337/admin and create content-types using the UI or
   copy the JSON files from strapi-backend/content-types into the proper Strapi project folders.
   Create entries for 'pages' with slugs: home, about, contact. Create some services too.

2) Frontend:
   cd frontend
   npm install
   Create file .env.local with:
     CMS_URL=http://localhost:1337
   npm run dev
   Open http://localhost:3000

Enquiry form:
- The frontend posts to /api/enquiry which forwards to Strapi /api/enquiries as { data: { ... } }.
- Ensure public role allows creating Enquiry or use an API token and update the proxy to send Authorization header.

Need help deploying? Ask me and I can provide step-by-step for Vercel + Render or a zipped Strapi Docker setup.
