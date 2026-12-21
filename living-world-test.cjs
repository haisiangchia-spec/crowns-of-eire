const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math,months:Number(process.env.LIVING_MONTHS||12)});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,P=CampaignEngine;assert(P.validateManuscript(CampaignData));let rows=P.sceneRows(CampaignData);assert.equal(rows.length,16);assert.equal(rows.flatMap(r=>r.chapter.scenes).length,95);
let allScenes=rows.flatMap(r=>r.chapter.scenes);assert.equal(CampaignData.books.length,2);let testWorld=AtlasWorld.create(atlas);for(let sc of allScenes.filter(s=>s.id.startsWith("s2"))){assert(Gazetteer.get(sc.site));for(let n of sc.npcs)assert(testWorld.people.some(p=>p.name===n),"Missing NPC "+n);assert(sc.progression.readAloud&&(sc.warBeat||sc.dungeonBeat||sc.dialogue.length));if(sc.challenge.kind==="battle")assert(sc.cards.some(k=>k.map)&&sc.challenge.stats.length);}let flagLedger=P.narrativeLedger(P.create(CampaignData));assert.equal(flagLedger.length,61);for(let f of flagLedger){assert(f.targets.length||f.future);assert(f.sources.length);for(let target of f.targets){let targetScene=allScenes.find(s=>s.id===target.id);assert(targetScene);let test=P.create(CampaignData);test.flags[f.key]=target.value;let effective=P.story(test,targetScene);assert(effective.branchFlags.includes(f.key));if(target.modifier&&targetScene.challenge.kind==="check"&&!targetScene.dungeonBeat)assert.equal(effective.narrativeModifier,target.modifier);if(target.option)assert(effective.outcomes.some(o=>o.responseLabel===target.option));}}
let checks=allScenes.filter(s=>s.challenge.kind==="check");assert(checks.length>20);for(let s of checks){let h=checkGuidance(s);let main=challengeInstructions(s);assert(main.includes("<b>"+s.challenge.skill+"</b>"));assert(!main.includes("DC "+s.challenge.dc));assert(!h.includes("<b>"+s.challenge.skill+"</b>"));if(s.challenge.sequence)assert(main.includes(s.challenge.sequence.successes+" successes before "+s.challenge.sequence.failures+" failures"));assert(h.includes("DC "+s.challenge.dc));assert(h.includes("Advantage if applicable")&&h.includes("Disadvantage if applicable")&&!h.includes("Poisoned")&&(h+main).includes("Major Success:")&&(h+main).includes("Minor Success:"))}
assert.equal(P.outcomeName({id:"strong"}),"Major Success");assert.equal(P.outcomeName({id:"weak"}),"Minor Success");assert.equal(P.outcomeName({id:"failure"}),"Failure");

let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);
for(let i=0;i<3;i++){let b=CE.newBuild({name:["Crown Test","Voice Test","Flame Test"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
let c=st.campaign=P.create(CampaignData);let m=P.byCode(w,"mide"),gb=m.gb;P.installMide(c,w,st);let ds=SeasonalCampaign.domains(w);assert.equal(ds.length,3);assert.equal(ds.reduce((a,d)=>a+d.gb,0),gb);assert(D.validate(w,atlas),"invalid split");assert(P.validate(c,w));assert.equal(new Set(ds.map(d=>d.regentPerson)).size,3);let manual=w.domains.find(d=>d.atlasCode==="picts");manual.npc.mode="Manual";P.startTransition(c,w,st);P.resume(c,w,st,{rng:()=>15});assert.equal(c.seasonTurn.events.length,3);assert(ds.every(d=>d.standard===1));assert(DomainNPC.plans(w).some(p=>p.openingResolved&&p.status==="Resolved"));assert(!w.queue.some(q=>!D.domain(w,q.owner).playerOffice));assert(c.monthDispatches[0].items.length);assert(!DomainNPC.plans(w).some(p=>p.owner===manual.id));
let unlockChecks=0,min=Infinity,monthCount=0,resolved=0,external=0,cancelled=0,battles=0,windows=0,initial=JSON.stringify(w.holdings.map(h=>[h.id,h.rank])),seen=new Set(),guard=0;let caps=new Set();
while(w.tick<months*4&&guard++<200){
 if(c.pending){
  let prev=w.tick,oldmonth=DomainNPC.month(w);let result=P.resume(c,w,st,{rng:()=>15,budget:4});
  if(result.paused==="orders"){windows++;}
  if(w.week===0&&(result.opened||result.paused==="orders")){
   let currentPlans=DomainNPC.plans(w).filter(r=>r.month===DomainNPC.month(w));
   assert(new Set(currentPlans.map(r=>r.owner)).size>=30,"NPC courts must plan as soon as the month unlocks, even when a scheduled hearing opens");
   assert(!currentPlans.some(r=>r.owner===manual.id||D.domain(w,r.owner).playerOffice));
   let ids=currentPlans.map(r=>r.id);DomainNPC.prepare(w,{},()=>15);
   assert.deepEqual(DomainNPC.plans(w).filter(r=>r.month===DomainNPC.month(w)).map(r=>r.id),ids,"Resuming/reopening month must not duplicate NPC orders");
   unlockChecks++;
  }
  if(result.paused==="review")throw Error("Unexpected review pause");
  if(result.paused==="battle"){for(let b of w.battles.filter(b=>!b.done)){battles++;let cap=50;while(!b.done&&cap--)D.battleRound(w,b.id,()=>15,{});assert(b.done)}}
  if(DomainNPC.month(w)!==oldmonth){let plans=DomainNPC.plans(w).filter(r=>r.month===oldmonth);let owners=new Set(plans.map(p=>p.owner));assert(!plans.some(p=>D.domain(w,p.owner).playerOffice||p.owner===manual.id));assert(owners.size>=30);min=Math.min(min,owners.size);monthCount++;resolved+=plans.filter(p=>p.status==="Resolved"||p.status==="Failed").length;cancelled+=plans.filter(p=>p.status==="Cancelled").length;external+=plans.filter(p=>p.autonomousExternal&&p.status==="Resolved").length;assert.equal(plans.some(p=>p.action?.kind==="Declare war"&&p.status==="Resolved"),false);for(let p of plans){assert(!seen.has(p.id));seen.add(p.id);if(p.status==="Resolved")caps.add(p.action.kind)}console.log("Month",oldmonth+1,"courts",owners.size,"resolved",resolved,"external",external,"cancelled",cancelled);}
  assert(P.validate(c,w));assert(D.validate(w,atlas));continue;
 }
 let row=P.current(c),s=P.nextScene(c);
 if(s&&c.scenes[s.id]?.status==="Revealed"){assert(!s.warBeat);P.resolve(c,w,st,s.id,P.story(c,s).outcomes[0].id,{actor:0,confirmed:true,override:true,note:"Living world test"});continue;}
 if(!s)P.finishChapter(c,w,st);P.startTransition(c,w,st);
}
assert(unlockChecks>0);assert.equal(w.tick,months*4);assert.equal(monthCount,months);assert(resolved>months*15);assert(external>0);assert.notEqual(initial,JSON.stringify(w.holdings.map(h=>[h.id,h.rank])));assert(npcDispatchCard(c,w).includes("Living Éire"));// Separate controlled engagement: Assisted NPCs fight without a GM, player battles pause.
let battleWorld=D.make(defaultState().realm,atlas),a=battleWorld.domains[0],b=D.addDomain(battleWorld,{name:"NPC rival",gb:20,blood:5,rp:5}),p=battleWorld.provinces.find(p=>p.owner===a.id);
for(let d of [a,b])DomainNPC.setProfile(d,{mode:"Assisted",personality:"Warlord",culture:"Gaelic",skill:4,reserve:2});
D.unit(battleWorld,a.id,p.id,"Shield-band");D.unit(battleWorld,b.id,p.id,"Shield-band");D.setRelation(battleWorld,a.id,b.id,"War");D.warMove(battleWorld,()=>15);assert(battleWorld.battles.some(x=>!x.done));let playerBattle=D.copy(battleWorld);playerBattle.domains[0].playerOffice="Crown";P.npcBattles(c,playerBattle,()=>15);assert(playerBattle.battles.some(x=>!x.done));P.npcBattles(c,battleWorld,()=>15);assert(battleWorld.battles.every(x=>x.done));assert(D.validate(battleWorld,atlas));console.log("PASS autonomous Assisted NPC-only combat; player engagement preserved");
console.log("PASS",JSON.stringify({min,monthCount,resolved,external,cancelled,battles,windows,kinds:[...caps]}));
`,ctx)

