const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,failureRun:process.env.EIRE_FAIL==="1",auditRun:process.env.EIRE_AUDIT==="1",fullRun:process.env.EIRE_FULL==="1",sealRun:process.env.EIRE_SEAL==="1",repairRun:process.env.EIRE_REPAIR==="1",localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','book-three-data.js','book-four-data.js','book-five-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','campaign-revision.js','chapter-one.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`{
const P=CampaignEngine,D=DomainEngine,X=CampaignXP;
function setup(){let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);for(let d of w.domains)d.npc.mode="Manual";for(let i=0;i<3;i++){let b=CE.newBuild({name:["Crown XP","Voice XP","Flame XP"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Dagda","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}let c=st.campaign=P.create(CampaignData);P.installMide(c,w,st);P.startTransition(c,w,st);P.resume(c,w,st,{rng:()=>15});return {st,w,c}}
let t=setup(),{st,w,c}=t;state=st;assert(X.enabled(c));assert.equal(c.xpVersion,1);
let rows=P.sceneRows(c.manuscript),beats=rows.flatMap(r=>r.chapter.scenes);assert.equal(beats.length,307);assert.equal(Object.keys(X.audit).length,307);
for(let raw of beats){assert(X.audit[raw.id],"Missing audit: "+raw.id);let v=P.story(c,raw);assert(v.xpPlan);for(let o of v.outcomes){assert(o.xpMechanical);assert(Number.isInteger(o.xpMechanical.pool)&&o.xpMechanical.pool>=0);assert(privateOutcome(o).includes("XP · mechanical effect"))}}
let xp=()=>st.characters.map(p=>p.sheet.runtime.xp);
function pick(id,opts={}){let s=P.nextScene(c);assert(s);P.resolve(c,w,st,s.id,id,{actor:0,confirmed:true,override:true,note:"XP fixture",ballPosition:s.id==="s101-ball-faith"?"restraint":s.id==="s101-ball-donnchad"?"probe":undefined,publish:true,...opts});assert(P.validate(c,w));return s.id}
for(let i=0;i<3;i++)pick("strong");assert.equal(P.nextScene(c).id,"s101-objection");assert.deepEqual(xp(),[0,0,0]);
let scene=P.nextScene(c),view=P.story(c,scene),o=view.outcomes[0],record=c.scenes[scene.id];
assert.equal(o.xpMechanical.pool,225);
assert(xpFields(view,o,record).includes("XP participation"));
assert.throws(()=>X.prepare(c,w,st,view,o,{pcs:[0],total:200,reason:""},0,false),/reason/);
let assistants=X.allies(c,w,st,scene);assert(assistants.length);
let share=X.prepare(c,w,st,view,o,{pcs:[0,1],npcs:[assistants[0].id]},0,false);assert.equal(share.pool,225);assert.equal(share.pcs.length+share.npcs.length,3);
let f=D.copy(t),fo=P.story(f.c,P.nextScene(f.c)).outcomes[0],assistant=X.allies(f.c,f.w,f.st,P.nextScene(f.c))[0],before=assistant.sheet.runtime.xp;
P.resolve(f.c,f.w,f.st,"s101-objection",fo.id,{actor:0,confirmed:true,override:true,note:"Two heroes and witness",xp:{pcs:[0,1],npcs:[assistant.id]}});
assert.deepEqual(f.st.characters.map(p=>p.sheet.runtime.xp),[75,75,0]);assert.equal(assistant.sheet.runtime.xp,before+75);
let manual=D.copy(t);P.resolve(manual.c,manual.w,manual.st,"s101-objection","strong",{actor:0,confirmed:true,override:true,note:"Tabletop",xp:{pcs:[0],npcs:[],total:100,reason:"Actual encounter XP"}});assert.deepEqual(manual.st.characters.map(p=>p.sheet.runtime.xp),[100,0,0]);
assert.equal(pick("strong"),"s101-objection");assert.deepEqual(xp(),[75,75,75]);assert.throws(()=>P.resolve(c,w,st,"s101-objection","strong",{confirmed:true}));assert.deepEqual(xp(),[75,75,75]);pick("open");
while(P.nextScene(c)?.ballBeat)pick("strong");
assert.deepEqual(xp(),[125,125,125]);pick("strong");assert.deepEqual(xp(),[200,200,200]);assert.equal(pick("strong"),"s103");assert.deepEqual(xp(),[300,300,300]);assert.deepEqual(st.characters.map(p=>p.sheet.build.level),[2,2,2]);assert.equal(c.xpAdvances.length,3);assert.equal(c.scenes["s103-combat"].status,"Skipped");
pick("strong");pick("strong");pick("weak");pick("strong");assert.deepEqual(xp(),[400,400,400]);assert.equal(c.xpAdvances.length,3);assert.equal(Object.keys(c.awards).length,0);
assert(!JSON.stringify(P.playerExport(c,w)).includes("xpMechanical"));assert(!JSON.stringify(P.playerExport(c,w)).includes("xpAward"));assert(campaignMilestones(c).includes("400 / 900"));
assert(P.validate(c,w)&&D.validate(w,atlas));assert(st.characters.every(p=>CE.validateSheet(p.sheet)));
let old=D.copy(c);delete old.xpVersion;delete old.xpAdvances;let savedXP=xp().slice();assert(X.migrate(old));assert(!X.migrate(old));assert.deepEqual(xp(),savedXP);
let failBeat=beats.find(s=>s.id==="s103"),fview=P.story(c,failBeat);assert.equal(X.forecast(c,fview,fview.outcomes.find(o=>o.id==="weak")).pool,150);assert.equal(X.forecast(c,fview,fview.outcomes.find(o=>o.id==="failure")).pool,0);
let combat=beats.find(s=>s.id==="s103-combat"),v=P.story(c,combat);assert.equal(X.forecast(c,v,v.outcomes.find(o=>o.id==="strong")).pool,300);
let war=beats.find(s=>s.id==="s116-w1b"),wm=P.story(c,war);assert(X.forecast(c,wm,wm.outcomes.find(o=>o.id==="battle-clear")).pool>0);assert.equal(X.forecast(c,wm,wm.outcomes.find(o=>o.id==="battle-lost")).pool,0);
let peaceful=beats.find(s=>s.id==="s121-d4"),pv=P.story(c,peaceful);assert.equal(X.forecast(c,pv,pv.outcomes.find(o=>o.id==="peaceful")).pool,X.forecast(c,pv,pv.outcomes.find(o=>o.id==="strong")).pool);
let returning=beats.find(s=>s.id==="s121-d5"),rv=P.story(c,returning);assert.equal(X.forecast(c,rv,{id:"return",when:"any"}).pool,X.forecast(c,rv,{id:"strong",when:"any"}).pool);
let sport=beats.find(s=>s.id==="s105-games");assert.equal(X.forecast(c,sport,{id:"strong",when:"strong"}).pool,50);assert.equal(X.forecast(c,sport,{id:"strong",when:"strong"}).mode,"sport");
let ring=beats.find(s=>s.id==="s106-feud");assert.equal(X.forecast(c,ring,{id:"strong",when:"strong"},{feudCombat:{grade:"strong",result:"won"}}).pool,100);assert.equal(X.forecast(c,ring,{id:"failure",when:"failure"},{feudCombat:{grade:"failure",result:"won"}}).pool,300);
let opt={status:"Complete",actor:st.characters[1].officePerson,offer:{title:"Fixture personal expedition",kind:"Adventure"},outcome:"Major success"};X.opportunity(c,w,st,opt);assert.equal(opt.xpAward.pool,75);assert.equal(st.characters[1].sheet.runtime.xp,475);X.opportunity(c,w,st,opt);assert.equal(st.characters[1].sheet.runtime.xp,475);
console.log("PASS XP audit: 307 beats, 40 chapters, group/solo, NPC share, GM adjustment, threshold level, no double credit, combat/noncombat equivalence, sports, war, personal expedition, publication privacy and legacy migration.");
}`,ctx)
