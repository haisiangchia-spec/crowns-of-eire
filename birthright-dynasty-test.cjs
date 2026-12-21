const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math,months:Number(process.env.LIVING_MONTHS||12)});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,P=CampaignEngine,N=DomainNPC;
let w=AtlasWorld.create(atlas),d=w.domains.find(d=>d.heirPerson&&Politics.adult(Politics.person(w,d.heirPerson))),old=Politics.person(w,d.regentPerson),heir=Politics.person(w,d.heirPerson);
assert(d&&old&&heir);w.season=4;w.tick=48;old.age=89;if(old.sheet)old.sheet.build.age=89;
let age=Politics.ageOf(old);Politics.annual(w,()=>20);assert.equal(Politics.ageOf(old),age+1);Politics.annual(w,()=>1);assert.equal(Politics.ageOf(old),age+1);assert.equal(old.status,"Active");
Politics.setStatus(w,old.id,"Dead");Politics.successionMonth(w);assert.equal(d.regentPerson,heir.id);assert.equal(d.successionTick,w.tick);assert(D.validate(w,atlas));
let h=w.holdings.find(h=>h.owner===d.id&&h.type!=="Source"),r=Politics.createCrisis(w,{type:"Charter dispute",owner:d.id,province:h.province,holding:h.id,due:1,reason:"Disputed charter"});h.suppressed=true;Politics.resolveCrisis(w,r,"Major success","Lawful recognition");assert(!h.suppressed);assert.equal(r.status,"Resolved");
let r2=Politics.createCrisis(w,{type:"Assassination",owner:d.id,person:heir.id,reason:"Threat"});assert(Politics.openCrisis(r2));Politics.resolveCrisis(w,r2,"Minor success","Guarded court");assert.equal(r2.due,w.tick+8);
let c=P.create(CampaignData),row=P.monthlyDispatch(c,w);assert(row.items.some(x=>x.text.includes("has died")));assert(row.items.some(x=>x.text.includes("recognised")));assert(!row.items.some(x=>x.id===r2.id));assert.equal(P.monthlyDispatch(c,w).items.length,row.items.length);
console.log("PASS annual idempotence, succession and ownership, charter recovery, political crisis, public dispatch privacy");
`,ctx)
