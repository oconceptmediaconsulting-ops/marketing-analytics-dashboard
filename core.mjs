export const sample=[
 {month:"2026-09",channel:"Paid search",spend:1350,leads:90,customers:14,revenue:4200},{month:"2026-09",channel:"Paid social",spend:980,leads:120,customers:10,revenue:3000},{month:"2026-09",channel:"Email",spend:210,leads:42,customers:9,revenue:2700},
 {month:"2026-10",channel:"Paid search",spend:1600,leads:110,customers:20,revenue:6200},{month:"2026-10",channel:"Paid social",spend:1100,leads:145,customers:15,revenue:4650},{month:"2026-10",channel:"Email",spend:240,leads:55,customers:12,revenue:3720},
 {month:"2026-11",channel:"Paid search",spend:1700,leads:126,customers:24,revenue:7440},{month:"2026-11",channel:"Paid social",spend:1250,leads:158,customers:18,revenue:5580},{month:"2026-11",channel:"Email",spend:260,leads:63,customers:16,revenue:4960}];
export function filterRows(rows,month="all",channel="all"){return rows.filter(r=>(month==="all"||r.month===month)&&(channel==="all"||r.channel===channel))}
const divide=(a,b)=>b===0?null:a/b;
export function summarise(rows){
 const totals=rows.reduce((t,r)=>{for(const k of ["spend","leads","customers","revenue"])t[k]+=r[k];return t},{spend:0,leads:0,customers:0,revenue:0});
 return {...totals,roas:divide(totals.revenue,totals.spend),cpl:divide(totals.spend,totals.leads),conversion:divide(totals.customers,totals.leads)};
}
export function byChannel(rows){return [...new Set(rows.map(r=>r.channel))].map(channel=>({channel,...summarise(rows.filter(r=>r.channel===channel))})).sort((a,b)=>b.revenue-a.revenue)}
