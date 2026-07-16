# CircuFuel Deployment

CircuFuel is a Next.js app and should be deployed on Vercel with the standard Next.js framework preset.

## Vercel build

The repo includes `vercel.json`, which runs:

```bash
npm run vercel-build
```

That command runs Prisma Client generation before `next build`.

## Direct route refreshes

No SPA fallback rewrite is required. Next.js app routes such as `/login`, `/supplier/dashboard`, and `/admin/listings/[id]` are handled by Vercel directly, so browser refreshes and shared deep links work without redirecting everything to `/`.

## Runtime storage

For this MVP, uploaded listing photos are stored as data URLs in PostgreSQL. This avoids relying on a writable `public/uploads` directory, which is not suitable for Vercel serverless runtime.

For production scale, replace this with object storage such as Vercel Blob, S3, Cloudinary, or Supabase Storage.
