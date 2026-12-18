import test from "node:test";import assert from "node:assert/strict";import {sample,filterRows,summarise,byChannel} from "../core.mjs";
test("filters month and channel",()=>assert.equal(filterRows(sample,"2026-10","Email").length,1));
test("weighted ROAS and conversion are computed from totals",()=>{const r=summarise([{spend:100,leads:10,customers:2,revenue:200},{spend:50,leads:5,customers:1,revenue:100}]);assert.equal(r.roas,2);assert.equal(r.conversion,.2);assert.equal(r.cpl,10)});
test("zero denominators return null",()=>assert.equal(summarise([]).roas,null));
test("channel totals reconcile",()=>assert.equal(byChannel(sample).reduce((s,c)=>s+c.revenue,0),summarise(sample).revenue));
