# ServiceHub

A home-services marketplace connecting **customers**, **vendors** and **admins**. This monorepo holds all four parts of the platform, each in its own folder.

| Folder | What it is | Stack |
|---|---|---|
| [`backend/`](backend) | REST API for the whole platform: auth, service catalog, bookings, payments, realtime updates | Node.js, Express, MongoDB (Mongoose), Redis, Razorpay, Socket.IO, Firebase Admin, Swagger docs |
| [`customer/`](customer) | Customer booking site: browse, book and pay for home services | React, TypeScript, Vite, TanStack Query, shadcn/ui |
| [`admin/`](admin) | Admin panel for managing the platform | React, Vite, TanStack Query, Firebase |
| [`vendor/`](vendor) | Installable PWA for professionals: requests, bookings, services, earnings, KYC and profile | React, Vite, TanStack Query, PWA |

## Running locally

Each folder is an independent app with its own `package.json`:

```bash
cd backend   # or customer / admin / vendor
npm install
cp .env.example .env   # backend only; front-ends read VITE_* variables from a local .env
npm run dev
```

Start `backend/` first. The front-ends need `VITE_API_BASE_URL` pointing at it. See [`backend/README.md`](backend/README.md) for the full environment reference and API docs (served at `/api-docs` when running).

## History

Each folder was imported from its original repository with its commit history preserved:
[ServiceHub-Backend](https://github.com/akashpatelknit/ServiceHub-Backend), [ServiceHub-Customer](https://github.com/akashpatelknit/ServiceHub-Customer), [ServiceHub-Admin](https://github.com/akashpatelknit/ServiceHub-Admin), [ServiceHub-Vendor](https://github.com/akashpatelknit/ServiceHub-Vendor).
