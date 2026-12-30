import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { publicActors, groupActors, isPublicSource, UNASSIGNED_COUNTRY_CODE } from "../app/systems/rasat/global-view/public-actors.ts";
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
test("all catalogue entries have an explicit association or unassigned status and valid recorded source links",()=>{
  const codes=new Set(countries.map(c=>c.iso2)), ids=new Set();
  for(const actor of publicActors){
    assert.ok(codes.has(actor.countryCode)||actor.countryCode===UNASSIGNED_COUNTRY_CODE);assert.ok(!ids.has(actor.id));ids.add(actor.id);
    for(const key of ["name","category","description","association","activityStatus","lastObserved","lastOperation","reviewedOn"]) assert.ok(actor[key]?.trim(),key);
    assert.ok(Array.isArray(actor.sources));assert.ok(actor.sources.every(s=>s.title.trim()&&isPublicSource(s.url)));
  }
  assert.equal(isPublicSource("javascript:alert(1)"),false);
  assert.equal(isPublicSource("https://example.com/public"),true);
});


import { viewportFor, clampCenter, WORLD_WIDTH, WORLD_HEIGHT } from "../app/systems/rasat/global-view/atlas-camera.ts";
import { searchAtlas } from "../app/systems/rasat/global-view/atlas-search.ts";
test("camera fits the world in both desktop and mobile layouts without distortion",()=>{
  for(const [w,h] of [[1600,800],[1000,800],[390,740],[1920,600]]){
    const viewport=viewportFor(w,h,1);
    assert.ok(viewport.width>=WORLD_WIDTH-0.01);
    assert.ok(viewport.height>=WORLD_HEIGHT-0.01);
    assert.ok(Math.abs(viewport.width/viewport.height-w/h)<.001);
    assert.deepEqual(clampCenter([0,0],viewport),[WORLD_WIDTH/2,WORLD_HEIGHT/2]);
  }
});
test("zoomed camera stays inside world extent",()=>{
  const viewport=viewportFor(1200,650,4);
  const position=clampCenter([0,9999],viewport);
  assert.equal(position[0],viewport.width/2);
  assert.equal(position[1],WORLD_HEIGHT-viewport.height/2);
});
test("search prioritizes exact country aliases and supports reviewed actor aliases",()=>{
  const fixture=[{id:"fixture",name:"Test actor",aliases:["Example alias"],countryCode:"MD"}];
  assert.equal(searchAtlas(countries,fixture,"Russia",false).countryResults[0].iso2,"RU");
  assert.equal(searchAtlas(countries,fixture,"Moldova",true).countryResults[0].iso2,"MD");
  assert.equal(searchAtlas(countries,fixture,"Example alias",false).actorResults[0].id,"fixture");
  assert.equal(searchAtlas(countries,fixture,"Russia",true).countryResults.length,0);
  assert.equal(searchAtlas(countries,[],"",true).countryResults.length,0);
});
test("fill mode covers the entire canvas and still permits geographic panning",()=>{
  for(const [w,h] of [[1600,800],[1000,800],[390,740],[1920,600]]){
    const viewport=viewportFor(w,h,1,"fill");
    assert.ok(viewport.width<=WORLD_WIDTH+0.01);
    assert.ok(viewport.height<=WORLD_HEIGHT+0.01);
    assert.ok(Math.abs(viewport.width/viewport.height-w/h)<.001);
  }
  const viewport=viewportFor(1000,800,1,"fill");
  assert.ok(clampCenter([0,240],viewport)[0]<WORLD_WIDTH/2);
  assert.ok(clampCenter([960,240],viewport)[0]>WORLD_WIDTH/2);
});

test("CİTEM snapshot includes mapped and unassigned profiles without falsely assigning a country",()=>{
  const groups=groupActors(publicActors);
  assert.ok(publicActors.length>=64);
  assert.ok(groups.RU.some(a=>a.name==="MUMMY SPIDER"));
  for (const name of ["Killnet","SALTY SPIDER","SMOKEY SPIDER"]) {
    assert.ok(groups[UNASSIGNED_COUNTRY_CODE].some(a=>a.name===name));
  }
  assert.ok(groups.UA.length>=10);
  assert.ok(groups.BY.length>=5);
  assert.ok(groups.RU.length>=13);
  assert.equal(searchAtlas(countries,publicActors,"Winter Vivern",true).actorResults[0].countryCode,"BY");
});

test("every CİTEM profile has an English and Polish overview and relevant translated fields",()=>{
  const translated=load("actor-translations.json"), motivations=load("motivation-translations.json");
  assert.equal(Object.keys(translated).length,publicActors.length);
  for(const actor of publicActors){
    for(const lang of ["en","pl"]){
      const entry=translated[actor.id]?.[lang];
      assert.ok(entry?.category?.trim(),actor.id+" "+lang+" category");
      assert.ok(entry?.overview?.trim(),actor.id+" "+lang+" overview");
      assert.notEqual(entry.overview,actor.description);
      if(actor.techniques.length)assert.ok(entry.techniques?.trim(),actor.id+" "+lang+" techniques");
      if(actor.targets.length||actor.sectors.length)assert.ok(entry.targets?.trim(),actor.id+" "+lang+" targets");
      for(const motivation of actor.motivations)assert.ok(motivations[motivation]?.[lang]?.trim(),motivation+" "+lang);
    }
  }
});
test("country search matches Turkish, Polish and English names",()=>{
  for(const [query,code] of [["Rusya","RU"],["Rosja","RU"],["Russia","RU"],["Polonya","PL"],["Polska","PL"],["Białoruś","BY"],["Ukrayna","UA"]]){
    assert.equal(searchAtlas(countries,publicActors,query,true).countryResults[0]?.iso2,code,query);
  }
});
