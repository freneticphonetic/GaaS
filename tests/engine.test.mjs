import {test} from 'node:test'; import assert from 'node:assert/strict'; import {readFileSync} from 'node:fs'; import {compare} from '../src/engine.mjs';
const fixtures=JSON.parse(readFileSync(new URL('../api/v1/fixtures.json',import.meta.url)));
for(const f of fixtures) test(f.id,()=>{const original=JSON.stringify(f);assert.equal(compare(f).response,f.baseline);assert.equal(compare(f,'editorial').response,f.editorial);assert.deepEqual(compare(f,'editorial').findings,f.findings);assert.equal(JSON.stringify(f),original);assert.equal(compare(f).illustrative,true);});
test('invalid mode',()=>assert.throws(()=>compare(fixtures[0],'unknown')));
