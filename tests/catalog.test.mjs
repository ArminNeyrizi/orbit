import test from 'node:test';
import assert from 'node:assert/strict';
import {products,recommend,total,demoCheckout,validIds,safeSubscriptions} from '../lib/catalog.js';
test('unique product ids and positive integer sample prices',()=>{assert.equal(new Set(products.map(p=>p.id)).size,products.length);assert.ok(products.every(p=>Number.isInteger(p.price)&&p.price>0));});
test('cart deduplicates and discards invalid ids',()=>{assert.deepEqual(validIds(['orbit-ai','bad','orbit-ai']),['orbit-ai']);assert.equal(total(['orbit-ai','bad','orbit-ai']),490000);});
test('advisor stays within budget and matches use case',()=>{for(const budget of [0,500000,1500000,8000000]){const results=recommend('code',budget);assert.ok(results.every(p=>p.jobs.includes('code')));assert.ok(results.reduce((sum,p)=>sum+p.price,0)<=budget);}});
test('checkout is immutable and renews existing sample subscription',()=>{const before=[{id:'orbit-ai',days:12,remind:true}];const after=demoCheckout(before,['orbit-ai','notion','notion']);assert.equal(before[0].days,12);assert.equal(after[0].days,42);assert.equal(after.length,2);});
test('invalid saved subscriptions are dropped',()=>{assert.deepEqual(safeSubscriptions([{id:'bad',days:30},{id:'orbit-ai',days:NaN}]),[]);});