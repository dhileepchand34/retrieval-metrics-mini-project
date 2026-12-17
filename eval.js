// eval.js starter. Fill in the four TODOs, then run: node eval.js
// You should not need any libraries. Plain Node.js is enough.
const fs = require('fs');

// --- 1. Load the inputs (already done for you) -----------------------------
// test-set.csv has a header row, then: query,correct_post_ids
// correct_post_ids may be a semicolon list, e.g. "1024;1025".
function loadTestSet(path) {
  const lines = fs.readFileSync(path, 'utf8').trim().split('\n').slice(1);
  return lines.map(line => {
    const [query, ids] = line.split(',');
    return { query, correctIds: ids.split(';').map(Number) };
  });
}
const testSet = loadTestSet('test-set.csv');

// search-results.json maps each query to the top-10 ranked post_id lists that
// each system returned: { "<query>": { keyword: [...], semantic: [...] } }
const results = JSON.parse(fs.readFileSync('search-results.json', 'utf8'));

function rankOf(rankedIds, correctIds) {
  const index = rankedIds.slice(0, 10).findIndex(id => correctIds.includes(id));
  return index === -1 ? null : index + 1;
}

function reciprocalRank(rankedIds, correctIds) {
  const rank = rankOf(rankedIds, correctIds);
  return rank === null ? 0 : 1 / rank;
}

let keywordSum = 0, semanticSum = 0, keywordHits = 0, semanticHits = 0;
const rows = [];
for (const { query, correctIds } of testSet) {
  const { keyword, semantic } = results[query];
  const kwRR = reciprocalRank(keyword, correctIds);
  const semRR = reciprocalRank(semantic, correctIds);
  keywordSum += kwRR;
  semanticSum += semRR;
  if (kwRR > 0) keywordHits++;
  if (semRR > 0) semanticHits++;
  rows.push([query, rankOf(keyword, correctIds), rankOf(semantic, correctIds)]);
}
const keywordMRR = keywordSum / testSet.length;
const semanticMRR = semanticSum / testSet.length;
const keywordRecall = keywordHits / testSet.length;
const semanticRecall = semanticHits / testSet.length;

console.log("| Query | Keyword rank | Semantic rank |");
console.log("|---|---|---|");
for (const [query, kw, sem] of rows) {
  console.log(`| ${query} | ${kw ?? "miss"} | ${sem ?? "miss"} |`);
}
console.log(`| **Summary** | **MRR ${keywordMRR.toFixed(2)} · Recall@10 ${keywordRecall.toFixed(2)}** | **MRR ${semanticMRR.toFixed(2)} · Recall@10 ${semanticRecall.toFixed(2)}** |`);
