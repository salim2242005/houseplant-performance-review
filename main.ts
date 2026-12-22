// Your Houseplant Writes Your Performance Review
// One line, filed by the plant, in flat appraisal language.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Exceeds expectations at apologizing to a dying fern; needs improvement in watering before the apology. " +
  "Recommends immediate promotion to plastic plants, where his management style is an asset.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
