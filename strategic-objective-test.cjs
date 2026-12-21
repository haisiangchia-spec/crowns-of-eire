const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','court-personnel.js','strategic-campaign.js','seasonal-campaign.js','campaign-engine.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,P=CampaignEngine,S=StrategicCampaign;
let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);for(let d of w.domains)d.npc.mode="Manual";
for(let i=0;i<3;i++){let b=CE.newBuild({name:["Crown Test","Voice Test","Flame Test"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
let c=st.campaign=P.create(CampaignData);P.installMide(c,w,st);let [cr,vo,fl]=S.offices(w),sc=P.sceneRows(CampaignData).flatMap(r=>r.chapter.scenes),get=id=>sc.find(s=>s.id===id);
let a=S.snapshot(c,w,get("s116"));assert(!a.met);assert.equal(S.metrics(c,w).ownField,3);
c.scenes.s116={realmContext:{strategic:a}};let limited=S.decorate(c,get("s116"),get("s116"));let o=limited.outcomes.find(o=>o.id==="strong");assert(o.effects.some(e=>e.type==="flag"&&e.value==="mediate"));assert(o.effects.some(e=>e.type==="strategic"&&e.result==="limited"));
let unit=D.unit(w,cr.id,"m1","Shield-band");w.assets.push({id:D.id(w,"a"),owner:cr.id,province:"m1",type:"Supply depot",rank:1});assert(D.validate(w,atlas));a=S.snapshot(c,w,get("s116"));assert(a.met,JSON.stringify(a));assert.equal(a.units.length,3);
c.scenes.s116={realmContext:{strategic:a}};let full=S.decorate(c,get("s116"),get("s116")).outcomes.find(o=>o.id==="strong");assert(full.effects.some(e=>e.type==="flag"&&e.value==="protect"));let se=full.effects.find(e=>e.type==="strategic");c.flags.borderMandate="protect";S.apply(c,w,se);S.apply(c,w,se);assert.equal(c.strategicCommitments.length,1);
let q=c.strategicCommitments[0],lost=D.get(w.units,q.units[0]);lost.routed=true;let prior=D.province(w,"m1").loyalty[cr.id];S.review(c,w);assert.equal(q.status,"Breached");assert.equal(c.flags.borderMandate,"mediate");assert.equal(D.province(w,"m1").loyalty[cr.id],Math.max(0,prior-1));S.review(c,w);assert.equal(D.province(w,"m1").loyalty[cr.id],Math.max(0,prior-1));
let bad=S.snapshot(c,w,get("s223"));assert(!bad.met);assert.equal(S.metrics(c,w).coastFleet,0);
let ally=w.domains.find(d=>d.atlasCode==="norseD");D.setRelation(w,cr.id,ally.id,"Alliance");let fleet=w.units.find(u=>u.owner===ally.id&&u.naval&&S.ready(w,u));assert(fleet);assert(!S.formations(c,w).includes(fleet));S.pledge(c,w,fleet.id,"Actual consent");assert(S.formations(c,w).includes(fleet));D.setRelation(w,cr.id,ally.id,"Neutral");assert(!S.formations(c,w).includes(fleet));
state=st;let html=strategicReadinessCard(c,w,true);assert(html.includes("Strategic objectives")&&html.includes("Deployable land formations"));assert(D.validate(w,atlas));
console.log("PASS readiness gate, real muster/depot, named formations, idempotent breach, allied consent and rendering");
`,ctx)
