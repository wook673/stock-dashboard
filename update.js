const syms=["TQQQ","SOXL","QQQ","SOXX","SPY","GOOGL","NVDA","TSLA","005930.KS","000660.KS","^VIX","^TNX","^KS11","^IXIC"];
(async()=>{const data={};for(const s of syms){try{const r=await fetch('https://query1.finance.yahoo.com/v8/finance/chart/'+encodeURIComponent(s)+'?range=1y&interval=1d',{headers:{'User-Agent':'Mozilla/5.0'}});const j=await r.json();const c=j.chart.result[0],q=c.indicators.quote[0];data[s]={name:c.meta.shortName,cur:c.meta.currency,t:c.timestamp,o:q.open,h:q.high,l:q.low,c:q.close,v:q.volume,price:c.meta.regularMarketPrice}}catch(e){console.error(s,e.message)}}
if(Object.keys(data).length<syms.length-2){console.error('too few');process.exit(1)}
require('fs').writeFileSync('data.json',JSON.stringify({updated:Date.now(),data}))})();
