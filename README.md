# Retrieval Metrics Mini Project

Run with `node eval.js`. No dependencies or database are needed.

## Results

| Query | Keyword rank | Semantic rank |
|---|---|---|
| my redis cache keeps showing old data | 8 | 1 |
| how do I add semantic search to a table I already have | miss | 2 |
| redis or memcached for caching | 1 | 2 |
| why did my query get slower after I added an index | miss | 1 |
| what does ACID actually guarantee | 2 | 1 |
| how do I keep my postgres online while changing the schema | 6 | 3 |
| my background jobs stop after every deploy | miss | 2 |
| how do I let my database accept more writes per second | 4 | 1 |
| sql or nosql for a new product | 1 | 3 |
| why does my redis memory keep climbing | miss | 2 |
| **Summary** | **MRR 0.30 · Recall@10 0.60** | **MRR 0.67 · Recall@10 1.00** |

## Interpretation

Semantic search performs better overall on both MRR and Recall@10, finding a relevant answer for all ten queries. Keyword search wins on the Redis versus Memcached and SQL versus NoSQL comparisons, which contain distinctive technical terms. Semantic search wins on the other eight queries, including stale cache data, adding semantic search, slow indexes, ACID guarantees, schema changes, interrupted background jobs, write throughput and growing Redis memory. Many of these express symptoms or goals rather than exact document terminology. A team should retain keyword search as a complementary signal because combining the two approaches could improve retrieval for both exact terms and paraphrases.

The table was calculated from the supplied ranked-result fixtures; it is not a live database benchmark.

## Verification

The supplied fixtures contain ten queries. A hit means at least one relevant ID appears in the first ten results; misses contribute zero to MRR.
