# Ahmad Zaidan Basir — Developer Portfolio & CMS

Personal portfolio website and full-stack CMS built for **Ahmad Zaidan Basir ("Zidan")**, Full Stack Developer & Creative Developer based in Depok, Indonesia.

> *"I build digital experiences that combine functionality, creativity, and technology."*

## Stack

- **Framework**: Next.js (App Router), TypeScript, Tailwind CSS
- **3D & Motion**: Three.js, React Three Fiber, React Three Drei, Motion, GSAP + ScrollTrigger, Lenis
- **UI & Validation**: Lucide React, Radix/Shadcn primitives, React Hook Form, Zod
- **Database & Auth**: Prisma ORM, MySQL, `bcryptjs`, `jose` HTTP-only JWT cookies
- **Integrations**: GitHub REST API (server-side cached), Resend (configurable email), Vercel Blob / Cloudinary (persistent cloud media storage)

## Local Development Setup

1. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and set your MySQL connection string and secrets:
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_INIT_EMAIL`, and `ADMIN_INIT_PASSWORD`.

3. **Create the MySQL database & push Prisma schema**
   ```bash
   npx prisma generate
   npx prisma db push
   ```
   Or for tracked migrations:
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed initial portfolio data & Admin user**
   ```bash
   npx tsx prisma/seed.ts
   ```
   The seed script initializes your admin user (only if no admin exists yet) and populates your profile, skills, projects, education, experience, services, social links, and site settings.

5. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) for the public portfolio, and [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin dashboard.

## External Integrations (Optional)

- **GitHub Activity**: Set `GITHUB_USERNAME` (and optionally `GITHUB_TOKEN` to increase API rate limits).
- **Contact Email Notifications**: Set `RESEND_API_KEY`, `CONTACT_NOTIFY_EMAIL`, and `RESEND_FROM_EMAIL`. Contact messages are always stored in MySQL even if email notifications are unconfigured.
- **Cloud Media Storage (Required for file uploads on Vercel)**: Set either `BLOB_READ_WRITE_TOKEN` (Vercel Blob) or `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`. External HTTPS URLs are also supported directly in the Admin Media Library.

## Deploying to Vercel

1. Provision an external hosted **MySQL** database (e.g., PlanetScale, Aiven, Railway, or TiDB Cloud).
2. Add all required environment variables (`DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, plus optional GitHub, Resend, and Blob/Cloudinary keys) in your Vercel project settings.
3. Run schema migration and seeding against your production database:
   ```bash
   npx prisma migrate deploy
   npx tsx prisma/seed.ts
   ```
4. Set the Vercel Build Command to:
   ```bash
   npx prisma generate && npm run build
   ```
