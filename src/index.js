const { getFoodByInc } = require("./db/queries");
const fs = require("fs");
const fetch = require("node-fetch").default;

const basePath = process.env.BASEPATH;
let inc = 0;

async function fetchWithThrottle(food) {
  while (true) {
    try {
      const res = await fetch(`${basePath}/lookup?upc=${food.code}`);
      const data = await res.json();

      if (data.code === "TOO_FAST") {
        console.log(`⚠️ TOO_FAST for ${food.code}. Waiting 30s...`);
        await new Promise((r) => setTimeout(r, 30_000));
        continue; // retry same request
      }

      fs.appendFileSync(
        "upc_log.json",
        JSON.stringify({ code: food.code, data }) + "\n"
      );
      console.log(`✅ Processed ${food.code}`);
      break; // success
    } catch (err) {
      console.error(`❌ Error fetching ${food.code}:`, err);
      await new Promise((r) => setTimeout(r, 5000)); // retry on network error
    }
  }
}

async function processAll() {
  while (true) {
    const record = await getFoodByInc(inc);
    if (!record) {
      console.log("✅ All records processed!");
      break;
    }

    await fetchWithThrottle(record);
    inc++;
  }
}

processAll();
