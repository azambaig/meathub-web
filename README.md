# MeatHub storefront

A responsive Next.js storefront for MeatHub. Products, categories, prices, images, weight options, and availability are loaded from the MeatHub AI FastAPI catalogue at `GET /products`.

## Run locally

Start the backend from `meathub-ai`:

```bash
.venv/bin/uvicorn app.main:app --reload --port 8000
```

Then start the storefront from `meathub-web`:

```bash
npm install
npm run dev
```

The frontend reads `NEXT_PUBLIC_API_BASE_URL` from `.env.local`; its default is `http://localhost:8000`. Catalogue API fields and the current sample-data limitation are documented in [docs/backend-api-contract.md](docs/backend-api-contract.md). Payment processing is not included.
# meathub-web
