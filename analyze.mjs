import { readFileSync } from 'fs';
const data = JSON.parse(readFileSync('./metrics.json', 'utf8'));
const keys = Object.keys(data);
console.log('Datasets:', keys);
keys.forEach(k => {
  const d = data[k];
  console.log(`${k}: ${d.metadata.start_date} -> ${d.metadata.end_date} | ${d.days.length} days`);
  let nullCount = 0;
  d.days.forEach(day => Object.values(day.metrics).forEach(v => { if (v === null) nullCount++ }));
  console.log(`  nulls: ${nullCount}`);
  const metrics = ['traffic','leads_created','deals_won','avg_response_time_min','stale_deals'];
  metrics.forEach(m => {
    const vals = d.days.map(day => day.metrics[m]).filter(v => v !== null);
    const avg = vals.reduce((a,b) => a+b, 0) / vals.length;
    console.log(`  ${m}: avg=${avg.toFixed(1)} min=${Math.min(...vals)} max=${Math.max(...vals)}`);
  });
});
