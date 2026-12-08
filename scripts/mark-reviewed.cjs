// Record that a named person has reviewed a guide against its sources.
// Run only after the review checklist in docs/review-checklist.md is actually done.
//
//   node scripts/mark-reviewed.cjs forts/sinhagad-fort [YYYY-MM-DD] [reviewer-id]
//
// The date defaults to today and the reviewer to chirag-raut. The reviewer must exist in src/lib/authors.ts.
const fs = require('node:fs');
const path = require('node:path');

const [target, date = new Date().toISOString().slice(0, 10), reviewer = 'chirag-raut'] = process.argv.slice(2);
const [category, slug] = (target || '').split('/');
if (!category || !slug) {
  console.error('Usage: node scripts/mark-reviewed.cjs <category>/<slug> [YYYY-MM-DD] [reviewer-id]');
  process.exit(1);
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
  console.error(`Invalid date: ${date}`);
  process.exit(1);
}
const authors = fs.readFileSync(path.join(__dirname, '../src/lib/authors.ts'), 'utf8');
if (!authors.includes(`id: '${reviewer}'`)) {
  console.error(`Reviewer "${reviewer}" is not in src/lib/authors.ts`);
  process.exit(1);
}

const directory = path.join(__dirname, '../public/data', category);
if (!fs.existsSync(directory)) {
  console.error(`Unknown category: ${category}`);
  process.exit(1);
}
const file = fs.readdirSync(directory).filter(name => name.endsWith('.json') && name !== 'index.json')
  .map(name => path.join(directory, name))
  .find(name => {
    const data = JSON.parse(fs.readFileSync(name, 'utf8'));
    return [].concat(data).some(item => (item.urlId || item.id) === slug);
  });
if (!file) {
  console.error(`No guide ${category}/${slug}`);
  process.exit(1);
}

const original = fs.readFileSync(file, 'utf8');
const eol = original.includes('\r\n') ? '\r\n' : '\n';
const data = JSON.parse(original);
const guide = [].concat(data).find(item => (item.urlId || item.id) === slug);
const research = guide.research || { method: 'Drafted with ChatGPT assistance.' };
// After a real human review, only this specific claim stops being true. Everything else stays.
research.method = research.method
  .replace(/, not a firsthand visit report or a completed human editorial review\./, ', not a firsthand visit report.')
  .replace(/ or a completed human editorial review/, '');
research.reviewedBy = reviewer;
research.reviewedOn = date;
guide.research = research;
fs.writeFileSync(file, JSON.stringify(data, null, 2).replace(/\n/g, eol) + (original.endsWith(eol) ? eol : ''));
console.log(`Marked ${category}/${slug} reviewed by ${reviewer} on ${date} (${path.relative(process.cwd(), file)})`);
