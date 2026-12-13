# MeatHub AI catalogue API

The storefront now loads product and category data from the FastAPI service. It does not ship a frontend product fixture. If the API cannot be reached, the product section reports the error and offers a retry.

## Endpoint

`GET /products`

Returns `{ "products": [...] }`. Each product includes `id`, `name`, `category`, `cut`, `price_per_kg`, `description`, `image_id`, `tag`, `available_stock_kg`, `available`, and `weight_options`. The response is serialized from `meathub-ai/app/tools/catalog.py`, which is also used by the shopping agent tools. This catalogue is currently sample in-memory data; it is not connected to a live inventory database.

`GET /health` returns `{ "status": "ok" }`.

The API allows the local storefront origins `http://localhost:3000` and `http://127.0.0.1:3000`. Set `MEATHUB_WEB_ORIGINS` to a comma-separated list to add deployment origins. The frontend API origin is set with `NEXT_PUBLIC_API_BASE_URL`.

## Run locally

From `meathub-ai`, start FastAPI with:

```bash
.venv/bin/uvicorn app.main:app --reload --port 8000
```

Then run the storefront from `meathub-web` with `npm run dev`. Set `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000` in `meathub-web/.env.local` if needed.
