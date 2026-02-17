## Setup

npm install
npm run dev

## Tech Stack
- Next.js 14
- Material UI
- Zustand
- NextAuth
- DummyJSON API

## Why Zustand?

Zustand was chosen because it is lightweight, requires minimal boilerplate,
supports async actions directly inside stores, and is easier to manage
compared to Redux for small to medium applications.

## Caching Strategy

Users and products data are cached inside Zustand store.
If data already exists, API calls are skipped to reduce
network requests and improve performance.



