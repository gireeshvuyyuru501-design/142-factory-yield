const score=require('./engine.js'), assert=require('node:assert/strict')
const s={},normal=[500,12,10],stress=[500,75,20]
assert.ok(score(normal,s)[2]<=4)
const result=score(stress)[2]
assert.ok(Math.abs(result-11)<0.02,String(result))
assert.throws(()=>score([]))
assert.throws(()=>score(normal.map(()=>NaN)))
for(let i=0;i<4;i++)assert.ok(score(stress,s).every(x=>x===null||Number.isFinite(x)))
