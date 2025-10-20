# 🕐 Simple Food Cron -- Daily Paginated Fetcher

A Node.js cron job that runs daily to fetch large paginated datasets from an API without hitting rate or timeout limits. Designed for long-running data collection tasks (e.g. 30+ days) with progress tracking and safe continuation between runs.

---

## 🚧 Status

**Work in Progress** – core pagination logic and rate handling are functional. JSON-based state persistence and daily scheduling are currently being implemented.

---

## ⚙️ Features

- **Daily scheduled runs** using [`node-cron`](https://www.npmjs.com/package/node-cron)
- **Paginated fetching** with built-in delay between pages to prevent server timeouts
- **Checkpoint tracking** — saves last successful page in a local JSON file
- **Automatic resume** from last checkpoint on next run
- **Configurable rate and batch size** for flexible throttling
- **Error handling & recovery** for robust long-term execution

---

## 🧠 How It Works

1. **Pagination:** Fetches a batch of records per request, then pauses (e.g. 30s) before fetching the next page.
2. **Progress Tracking:** Writes the latest successful page number to a JSON file (`progress.json`).
3. **Cron Scheduling:** A daily cron triggers the script, which resumes from where it left off.
4. **Rate Limiting:** Optional burst cap and total daily limit to prevent overloading the API.

---

## 📁 Project Structure

```
.
├── src/
│   ├── index.js          # Main entry point
│   ├── fetchData.js      # Paginated fetch logic
│   ├── progressTracker.js # Reads/writes checkpoint file
│   └── config.js         # Delay, limits, and API setup
├── progress.json         # Stores last fetched page
├── package.json
└── README.md
```

---

## 🧩 Configuration

Set environment variables in a `.env` file:

```bash
API_URL=https://example.com/api
API_KEY=your_api_key
DELAY_MS=30000
DAILY_LIMIT=100
```

---

## 🕓 Example Cron Schedule

```js
import cron from "node-cron";
import { runPaginatedFetch } from "./src/index.js";

cron.schedule("0 3 * * *", () => {
  console.log("Running daily fetch job...");
  runPaginatedFetch();
});
```

_(Runs every day at 3:00 AM.)_

---

## 📈 Roadmap

- [x] Pagination with delay
- [x] Timeout-safe loop
- [x] Checkpoint persistence
- [ ] Configurable burst limit
- [ ] API error retry logic
- [ ] Logging / metrics dashboard

---

## 💡 Notes

This script is meant to **run unattended** and safely resume progress each day until the entire dataset is processed.
Ideal for large or rate-limited APIs that can’t be fetched in a single session.
