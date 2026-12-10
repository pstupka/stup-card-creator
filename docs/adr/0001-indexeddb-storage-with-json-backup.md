# IndexedDB as the only store, JSON Backup as the safety net

The app is frontend-only, so all Cards live in the browser. We store everything in IndexedDB (via Dexie) with Artwork as Blobs, request `navigator.storage.persist()` on first save, and surface `QuotaExceededError` and quota usage to the user. Because browsers can still evict site data (Safari's ITP wipes script-written storage after 7 days without a visit), JSON Backup export/import with embedded Artwork is a first-class feature, not an afterthought.

## Considered Options

- **localStorage**: rejected. ~5 MB cap, string-only (Artwork as base64 costs ~33% extra), synchronous. A few Cards with Artwork would fill it.
- **localStorage for data + IndexedDB for Artwork only**: rejected. Two stores to keep consistent for no gain.
- **A backend**: out of scope; the project is deliberately FE-only.
