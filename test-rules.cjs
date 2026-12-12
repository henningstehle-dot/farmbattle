const assert=require('node:assert/strict'),r=require('./rules.js');
for(let l=1;l<=1000;l++){assert.equal(r.level(r.threshold(l)),l);assert.equal(r.level(r.threshold(l+1)-1),l);assert.ok(r.threshold(l+1)>r.threshold(l));}
assert.equal(r.threshold(200),492000);assert.equal(r.league(1000),'Gold');assert.equal(r.league(799),'Bronze');assert.equal(r.progress(0).remaining,100);console.log('Progression tests passed');
