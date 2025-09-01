Strapi Backend Starter (instructions)
------------------------------------
This folder contains content-type JSON you can import into a fresh Strapi project.

Quick start (recommended):
1. Create a new Strapi project (use Node 18+):
   npx create-strapi-app@latest backend --quickstart
   (or choose custom if you want PostgreSQL)
2. After Strapi starts (http://localhost:1337/admin), go to the Content-Types Builder.
3. Create these content-types or import using the JSON files in ./content-types:
   - Page (fields: title:string, slug:string (UID), content:richtext)
   - Service (title:string, description:text)
   - Enquiry (name:string, email:string, message:text)
4. In Settings -> Roles -> Public, allow GET on Pages and Services.
   Allow POST on Enquiries for the API (or use an API token).
5. Create sample entries for Home/About/Contact pages and services.
6. Start the Next.js frontend with CMS_URL=http://localhost:1337

Optional: If you prefer, you can copy the JSON files from ./content-types and
paste them into Strapi's ./src/api/<content-type>/content-types/schema.json structure
in a Strapi project. See Strapi docs for programmatic content-types.
