const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','campaign-engine.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,P=CampaignEngine;assert(P.validateManuscript(CampaignData));let rows=P.sceneRows(CampaignData);assert.equal(rows.length,8);assert.equal(rows.flatMap(r=>r.chapter.scenes).length,24);
let allScenes=rows.flatMap(r=>r.chapter.scenes),checks=allScenes.filter(s=>s.challenge.kind==="check");assert.equal(checks.length,11);for(let s of checks){let h=checkGuidance(s);assert(h.includes("<b>"+s.challenge.skill+"</b>"));assert(h.includes("DC "+s.challenge.dc));assert(h.includes("Advantage:")&&h.includes("Disadvantage:")&&h.includes("Major Success:")&&h.includes("Minor Success:"))}
assert.equal(P.outcomeName({id:"strong"}),"Major Success");assert.equal(P.outcomeName({id:"weak"}),"Minor Success");assert.equal(P.outcomeName({id:"failure"}),"Failure");

for(let mode of ["strong","weak","failure"]){
 let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);for(let d of w.domains)d.npc.mode="Manual";
 for(let i=0;i<3;i++){let b=CE.newBuild({name:["Test Crown","Test Voice","Test Flame"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
 let c=st.campaign=P.create(CampaignData);assert.throws(()=>P.startTransition(c,w,st));const m=P.byCode(w,"mide"),gb=m.gb,holdings=w.holdings.filter(h=>h.owner===m.id).length,units=w.units.filter(u=>u.owner===m.id).length;
 P.installMide(c,w,st);assert.equal(m.regent,"Test Crown");assert.equal(m.gb,gb);assert.equal(w.holdings.filter(h=>h.owner===m.id).length,holdings);assert.equal(w.units.filter(u=>u.owner===m.id).length,units);assert.equal(m.npc.mode,"Manual");assert(D.validate(w,atlas));
 P.startTransition(c,w,st);assert(P.resume(c,w,st,{rng:()=>15}).opened);assert.equal(P.playerExport(c,w).chapters[0].scenes.length,0);let sceneCount=0;
 while(!c.finished){let row=P.current(c),s=P.nextScene(c);while(s){if(!c.scenes[s.id])P.reveal(c,w);let r=c.scenes[s.id];assert.equal(r.status,"Revealed");
   if(s.id==="s101"){state=st;let html=sceneCard(w,c,s,true);assert.equal((html.match(/name="outcome"/g)||[]).length,3);assert(!html.includes("Outcome branches"));assert(html.includes("Confirm selected outcome"));assert(html.includes("Hidden · automatic consequences"));assert(html.includes("Hidden · GM notes"));assert(!JSON.stringify(P.playerExport(c,w)).includes("Hidden · GM notes"));}

   if(s.cards?.length){let k=s.cards[0];let before=P.playerExport(c,w);assert(!JSON.stringify(before).includes(k.text));P.releaseCard(c,w,s.id,k.id);assert(JSON.stringify(P.playerExport(c,w)).includes(k.text));assert(!P.playerExport(c,w).chapters.at(-1).scenes.find(x=>x.title===s.title).readAloud);assert.throws(()=>P.releaseCard(c,w,s.id,k.id));}
   if(s.saga){P.publishScene(c,w,s.id)}
   if(s.challenge.kind==="check"){let dice=mode==="strong"?[20]:mode==="failure"?[1]:[12];P.roll(c,w,st,s.id,0,"Normal",dice)}
   let out=s.outcomes.find(o=>o.id===mode);P.resolve(c,w,st,s.id,out.id,{actor:2,confirmed:true,override:true,note:"Test adjudication"});sceneCount++;
   if(s.saga){assert(!JSON.stringify(P.playerExport(c,w)).includes(out.player));P.publishResult(c,w,s.id)}
   if(out.manual?.length){assert(c.scenes[s.id].manual.length);P.manualDone(c,w,s.id,0,"Test manual ledger record");assert(c.scenes[s.id].manual[0].done)}
   assert(P.validate(c,w));assert(D.validate(w,atlas));assert.throws(()=>P.resolve(c,w,st,s.id,out.id,{confirmed:true}));s=P.nextScene(c);
 }
 P.finishChapter(c,w,st);P.startTransition(c,w,st);let result=P.resume(c,w,st,{rng:()=>15});assert(result.opened||result.finished,JSON.stringify(result));}
 assert.equal(sceneCount,24);assert.equal(w.tick,96);assert.equal(st.characters[0].level,5);assert.equal(st.characters[1].level,5);assert.equal(st.characters[2].level,5);assert.equal(m.regentLevel,5);assert(P.validate(c,w));assert(D.validate(w,atlas));st.season=w.season;st.month=w.month;assert(valid(JSON.parse(JSON.stringify(st))));
 state=st;campaignView="GM";assert(campaignPage().includes("Book complete"));assert(campaignPage().includes("PC creation"));assert(campaignPage().includes("Campaign controls"));assert(!campaignPage().includes("GM guidance & dialogue"));campaignProgressOpen=false;assert(campaignPage().includes("Sections & chapters"));assert(!campaignPage().includes("Campaign controls"));campaignView="Player";assert(!campaignPage().includes("GM guidance & dialogue"));campaignProgressOpen=true;assert(campaignPage().includes("PC creation"));assert(!campaignPage().includes("Record narrative shift"));campaignView="GM";let pp=P.playerExport(c,w);let playerHTML=publicPlayerHTML(pp);assert(!playerHTML.includes("The hidden"));assert(!playerHTML.includes("GM-only"));assert(playerHTML.includes("5 ft per square"));
 console.log("PASS full Book I:",mode,"24 scenes, 8 seasons, linked PC offices, milestones level 5, journal and maps");
}
`,ctx)
