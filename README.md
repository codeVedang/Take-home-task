# Product Catalog Backend

Small Node.js, Express, MongoDB, and Mongoose backend for browsing 200,000 products.

## Setup

```bash
npm install
cp .env.example .env
npm run seed
npm start
```

Add your MongoDB URI in `.env`:

```env
MONGODB_URI=your_mongodb_connection_string
```

## APIs

```text
GET /products?limit=10&category=Books
GET /categories
```

`GET /products` returns:

```json
{
  "products": [],
  "nextCursor": "",
  "snapshotTime": ""
}
```

## What It Does

- Seeds 200,000 products with `npm run seed`
- Supports category filtering
- Sorts newest first by `updatedAt` descending and `_id` descending
- Uses cursor pagination instead of `skip/limit`
- Uses a snapshot timestamp so new or updated products do not disturb an active browsing session

## Indexes

```js
{ updatedAt: -1, _id: -1 }
{ category: 1, updatedAt: -1, _id: -1 }
```

These support fast newest-first browsing with and without category filtering.

## Why Cursor Pagination

`skip/limit` becomes slower on large collections because MongoDB still has to walk past skipped rows. Cursor pagination uses the last product from the previous page as the next query boundary, so later pages stay fast.

The cursor stores `lastUpdatedAt`, `lastId`, and `snapshotTime`. All pages include only products where `updatedAt <= snapshotTime`, which prevents duplicates and avoids missing products that existed when browsing started.

## Improvements With More Time

- Add tests for pagination edge cases
- Add production logging
- Add stronger historical snapshots if exact old product versions are required after updates
