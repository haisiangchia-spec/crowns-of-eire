const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math,months:Number(process.env.LIVING_MONTHS||12)});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,N=DomainNPC,P=CampaignEngine;
let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);
for(let i=0;i<3;i++){let b=CE.newBuild({name:["Crown Test","Voice Test","Flame Test"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
let c=st.campaign=P.create(CampaignData);P.installMide(c,w,st);
let crown=P.byCode(w,"$crown"),brega=P.byCode(w,"brega"),voice=P.byCode(w,"$voice"),npc=P.byCode(w,"norseD"),q={kind:"Diplomacy",owner:brega.id,other:crown.id,choice:"Passage"};
let before=N.relationshipBias(w,brega,q),hostility=N.baseRS(w,brega.id,crown.id);
N.shiftRS(w,brega.id,crown.id,4,"Test reconciliation");assert(N.relationshipBias(w,brega,q)>before);assert.equal(N.baseRS(w,crown.id,brega.id),N.profile(crown).rival===brega.id?-2:0);
let ally=N.relationship(w,brega.id,crown.id);D.setRelation(w,brega.id,crown.id,"War");assert(N.relationship(w,brega.id,crown.id)<ally);D.setRelation(w,brega.id,crown.id,"Neutral");
let s=P.sceneRows(c.manuscript).flatMap(r=>r.chapter.scenes).find(s=>s.id==="s105");let strong=P.story(c,s).outcomes.find(o=>o.id==="strong"),failure=P.story(c,s).outcomes.find(o=>o.id==="failure");assert(strong.effects.some(e=>e.type==="rs"&&e.delta===2));assert(failure.effects.some(e=>e.type==="rs"&&e.delta===-2));
let cs=N.baseRS(w,brega.id,crown.id);c.scenes[s.id]={status:"Resolved",outcome:"strong"}; // old save backfills once at first unlock
P.startTransition(c,w,st);P.resume(c,w,st,{rng:()=>15});assert.equal(N.baseRS(w,brega.id,crown.id),Math.min(5,cs+2));assert(c.scenes[s.id].rsRecorded);
let a=N.baseRS(w,brega.id,crown.id);N.prepare(w,{},()=>15);assert.equal(N.baseRS(w,brega.id,crown.id),a);
assert(!N.plans(w).some(p=>D.domain(w,p.owner).playerOffice));assert(relationshipCard(w,brega).includes("Court relationship scores"));
let reg=Politics.person(w,npc.regentPerson),heir=Politics.person(w,npc.heirPerson);heir.dossier={priorities:["Source"],actions:["Research realm ritual"],ambition:"Preserve sacred archives"};Politics.setStatus(w,reg.id,"Dead");Politics.succeed(w,npc.id,heir.id);assert.equal(npc.npc.personality,"Mystic");assert.equal(npc.npc.goal,"Preserve sacred archives");assert.equal(npc.regentPerson,heir.id);assert(D.validate(w,atlas));assert(N.validateRS(JSON.parse(JSON.stringify(w))));
console.log("PASS directional RS, treaty influence, campaign outcome effects, old-save migration, manual court exclusion, succession policy and save validity");
`,ctx)
