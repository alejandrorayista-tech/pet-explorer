// Checks noticias.json before publishing: node tools/check-news.mjs
// Exits with an error if a card is incomplete, so a broken or unsourced item never goes live.
import { readFileSync } from "node:fs";

const read = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const window = {};
new Function("window", read("data.js"))(window);
const cities = new Set(window.PE_DATA.cities.filter(c => !c.demo).map(c => c.id));
const { news, cafes = {} } = JSON.parse(read("noticias.json"));

const today = new Date().toISOString().slice(0, 10);
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const errors = [], notes = [], ids = new Set();

for (const [city, items] of Object.entries(news)) {
  if (!cities.has(city)) errors.push(`${city}: unknown city`);
  for (const n of items) {
    const bad = m => errors.push(`${city}/${n.id || "?"}: ${m}`);
    for (const k of ["id", "where", "title", "title_nl", "text", "text_nl"]) if (!n[k]) bad(`missing ${k}`);
    if (Boolean(n.tip) !== Boolean(n.tip_nl)) bad("tip needs both languages");
    if (!["planned", "works", "nature", "dogs"].includes(n.kind)) bad(`unknown kind "${n.kind}"`);
    if (!/^https:\/\//.test(n.source || "")) bad("source must be an https link");
    for (const k of ["date", "reviewed", "reviewBy", "until"]) if (!isDate(n[k] || "")) bad(`${k} must be YYYY-MM-DD`);
    if (n.date > today) bad("date is in the future");
    if (n.reviewBy > n.until) bad("reviewBy is later than until");
    if (ids.has(n.id)) bad("duplicate id");
    ids.add(n.id);
    if (n.until < today) notes.push(`${city}/${n.id}: expired on ${n.until}, can be removed`);
    else if (n.reviewBy <= today) notes.push(`${city}/${n.id}: due for review since ${n.reviewBy}`);
  }
}
for (const [city, items] of Object.entries(cafes)) {
  if (!cities.has(city)) errors.push(`${city}: unknown city`);
  for (const x of items) {
    const bad = m => errors.push(`${city}/${x.id || "?"}: ${m}`);
    for (const k of ["id", "name", "address", "text", "text_nl", "lat", "lng"]) if (!x[k]) bad(`missing ${k}`);
    if (!/^https:\/\//.test(x.source || "")) bad("source must be an https link");
    for (const k of ["reviewed", "reviewBy"]) if (!isDate(x[k] || "")) bad(`${k} must be YYYY-MM-DD`);
    if (ids.has(x.id)) bad("duplicate id");
    ids.add(x.id);
    if (x.reviewBy <= today) notes.push(`${city}/${x.id}: café due for review since ${x.reviewBy}`);
  }
}
for (const c of cities) if (!(news[c] || []).some(n => n.until >= today)) notes.push(`${c}: no current news`);

notes.forEach(n => console.log("note  " + n));
errors.forEach(e => console.error("ERROR " + e));
console.log(`${ids.size} items, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
