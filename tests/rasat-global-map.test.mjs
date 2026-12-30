import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { publicActors, groupActors, isPublicSource } from "../app/systems/rasat/global-view/public-actors.ts";
import { geometryPath, getWorldLabels, visibleMapLabels, MAP_WIDTH, MAP_HEIGHT } from "../app/systems/rasat/global-view/world-map-labels.ts";
const load = name => JSON.parse(readFileSync(new URL("../app/systems/rasat/global-view/"+name,import.meta.url),"utf8"));
const countries=load("countries.json"), world=load("world-110m.json");
const countryLookup=Object.fromEntries(countries.map(c=>[c.iso3,{code:c.iso2,name:c.name}]));
test("geometry and country catalogue support the existing research regions",()=>{
  const labels=getWorldLabels(world.features,countryLookup);
  for(const code of ["RU","BY","UA","PL","CZ","SK","MD","HU","RO","BG","EE","LV","LT","RS"]) {
    assert.ok(labels.some(l=>l.code===code),code);
  }
  for(const shape of world.features) assert.ok(geometryPath(shape.geometry).length>5);
  assert.ok(visibleMapLabels(labels,1,[MAP_WIDTH/2,MAP_HEIGHT/2],new Set()).length>0);
});
test("grouping does not duplicate or mix country profiles",()=>{
  const a={id:"test-a",name:"Test A",countryCode:"RU"}, b={id:"test-b",name:"Test B",countryCode:"MD"};
  const groups=groupActors([b,a]);
  assert.deepEqual(groups.RU,[a]);assert.deepEqual(groups.MD,[b]);assert.equal(groups.BY,undefined);
});
test("all published entries have explicit associations and sources",()=>{
  const codes=new Set(countries.map(c=>c.iso2)), ids=new Set();
  for(const actor of publicActors){
    assert.ok(codes.has(actor.countryCode));assert.ok(!ids.has(actor.id));ids.add(actor.id);
    for(const key of ["name","category","description","association","activityStatus","lastObserved","lastOperation","reviewedOn"]) assert.ok(actor[key]?.trim(),key);
    assert.ok(actor.sources.length>0);assert.ok(actor.sources.every(s=>s.title.trim()&&isPublicSource(s.url)));
  }
  assert.equal(isPublicSource("javascript:alert(1)"),false);
  assert.equal(isPublicSource("https://example.com/public"),true);
});
