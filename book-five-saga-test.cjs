const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','book-three-data.js','book-four-data.js','book-five-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,P=CampaignEngine,O=DomainOpportunities;
let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);for(let d of w.domains)d.npc.mode="Manual";
for(let i=0;i<3;i++){let b=CE.newBuild({name:["Crown Test","Voice Test","Flame Test"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
let c=st.campaign=P.create(CampaignData);let m=P.byCode(w,"mide"),gb=m.gb;P.installMide(c,w,st);let ds=SeasonalCampaign.domains(w);assert.equal(ds.length,3);assert.equal(ds.reduce((a,d)=>a+d.gb,0),gb);assert(D.validate(w,atlas),"invalid split");assert(P.validate(c,w));assert.equal(new Set(ds.map(d=>d.regentPerson)).size,3);P.startTransition(c,w,st);P.resume(c,w,st,{rng:()=>15});assert.equal(c.seasonTurn.events.length,3);assert(ds.every(d=>d.standard===1));

let count=0,abandoned=false,shared=false,windows=0,guard=0;
for(let d of ds){let stages=O.sagaProgress(c,w,d);assert.equal(stages.length,15);for(let x of stages){let sc=O.sagaStage(c,x.id);console.log(d.playerOffice,x.id,sc.title,sc.challenge.kind,sc.challenge.skill,sc.outcomes.map(o=>o.id+":"+o.when).join(","));assert(sc.readAloud&&sc.outcomes.length);}}
function recordWindow(){windows++;for(let d of ds){let offer=O.list(c,w,st,d).find(o=>o.sagaId&&!o.req.length);if(!offer)continue;let r=O.begin(c,w,st,d,offer.key);assert.equal(d.standard,1);assert(!O.publicRows(c).some(x=>x.title===offer.title));O.reveal(c,w,r.id);assert(!O.publicRows(c).some(x=>x.title===offer.title));state=st;assert(sagaOpportunityCard(w,d,r).includes("Resolve personal undertaking"));if(!abandoned){O.abandon(c,w,r.id);assert(!O.sagaComplete(c,d,offer.sagaId));abandoned=true;continue;}let s=r.saga, opt={officer:d.regentPerson,die:count%2===0?20:1,consent:true,note:"Saga regression",choice:s.challenge.kind==="check"?"":s.outcomes[0].id};O.respond(c,w,st,r.id,opt);assert.equal(r.status,"Complete");assert(O.sagaComplete(c,d,offer.sagaId));assert(!O.publicRows(c).some(x=>x.title===offer.title));assert(!P.playerExport(c,w).opportunities.some(x=>x.title===offer.title));if(!shared){O.shareSaga(c,w,r.id);assert(O.publicRows(c).some(x=>x.title===offer.title));shared=true;}count++;assert(P.validate(c,w));assert(D.validate(w,atlas));}}
while(!c.finished&&guard++<1100){
 if(c.pending){let result=P.resume(c,w,st,{rng:()=>15});if(result.paused==="orders"){recordWindow();}else if(result.paused==="battle"){for(let b of w.battles.filter(b=>!b.done)){let i=0;while(!b.done&&i++<100)D.battleRound(w,b.id,()=>15,{});assert(b.done)}}else if(result.paused==="review"){for(let z of DomainNPC.plans(w).filter(z=>z.status==="Pending"))DomainNPC.reject(w,z.id)}assert(P.validate(c,w),"invalid campaign at "+w.tick);assert(D.validate(w,atlas),"invalid ledger at "+w.tick);continue}
 let row=P.current(c),s=P.nextScene(c);
 
 if(s&&c.scenes[s.id]?.status==="Revealed"){
  let at=w.tick;if(s.warBeat){P.unlockActivity(c,w,s.id,"challenge");if(s.warBeat.phase==="move"){CampaignWar.move(c,w,st,s.id,{},true,()=>15);assert.equal(w.tick,at+1)}else{for(let b of CampaignWar.activeBattles(c,w,s)){let cap=100;while(!b.done&&cap--)CampaignWar.round(c,w,st,s.id,b.id,{},()=>15);assert(b.done)}CampaignWar.finish(c,w,st,s.id,true)}}else {P.resolve(c,w,st,s.id,P.story(c,s).outcomes[0].id,{actor:0,confirmed:true,override:true,note:"test"});assert.equal(w.tick,at,"Roleplay and adventure must not advance weekly clock");}
  continue;
 }
 if(!s)P.finishChapter(c,w,st);else assert.equal(CampaignCalendar.sceneMonth(s),2,"Only scheduled hearing should wait for a month.");
 P.startTransition(c,w,st);assert(P.validate(c,w));
}

assert(c.finished);assert.equal(count,45);assert.equal(windows,200);assert(abandoned&&shared);assert(ds.every(d=>O.sagaProgress(c,w,d).every(x=>x.status==="Complete")));assert.equal(w.tick,960);console.log("PASS all 45 optional saga stages, three sequential chains, failure/abandonment, private sharing, unchanged 240-month calendar");
`,ctx)
