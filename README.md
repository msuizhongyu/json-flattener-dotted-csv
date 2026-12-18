[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce) [![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/msuizhongyu/json-flattener-dotted-csv/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/msuizhongyu/json-flattener-dotted-csv/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

# Fastest Nested JSON Flattener to Dotted CSV

`main.ts` (Node 22, standard library only) reads the one JSON file in
`/input` — an array of objects nested to at most 32 levels — and writes
`/output/<id>.out`: a CSV table whose columns are every dotted field name
any row has (nested plain objects flattened with `.`), sorted, header
first, then one line per row in input order.

Cells: strings as-is, numbers and booleans via `String()`, `null` and
missing fields empty, arrays as compact JSON. Fields holding a comma,
double quote, LF or CR are quoted with inner quotes doubled. Every line
ends with LF. All public examples (brief, edges, empty, no-columns,
practice) pass byte for byte. MIT licensed.
