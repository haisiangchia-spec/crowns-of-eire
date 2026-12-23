const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,failureRun:process.env.EIRE_FAIL==="1",auditRun:process.env.EIRE_AUDIT==="1",fullRun:process.env.EIRE_FULL==="1",sealRun:process.env.EIRE_SEAL==="1",localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','book-three-data.js','book-four-data.js','book-five-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','campaign-revision.js','chapter-one.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const assert=globalThis.assert,D=DomainEngine,P=Politics,R=Reputation,N=DomainNPC,C=CampaignEngine;
let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);
for(let i=0;i<3;i++){let b=CE.newBuild({name:["Reputation Crown","Reputation Voice","Reputation Flame"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i]});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
let c=st.campaign=C.create(CampaignData);C.installMide(c,w,st);let crown=C.byCode(w,"mide"),hero=P.person(w,st.characters[0].officePerson),voice=P.person(w,st.characters[1].officePerson),brega=C.byCode(w,"brega"),flann=P.person(w,brega.regentPerson);
assert.deepEqual([-5,-4,-3,-2,-1,0,1,2,3,4,5].map(R.band),[-2,-2,-1,-1,0,0,0,1,1,2,2]);
assert.equal(R.score(hero,"honour"),0);R.change(w,hero,"honour",4,"Test oath");assert.equal(R.mod(hero,"honour"),2);
R.change(w,hero,"honour",5,"Test cap");assert.equal(R.score(hero,"honour"),5);R.change(w,hero,"honour",-1,"Test duplicate",{key:"one"});R.change(w,hero,"honour",-1,"Test duplicate",{key:"one"});assert.equal(R.score(hero,"honour"),4);
let q={kind:"Diplomacy",owner:brega.id,other:crown.id,officer:flann.id,choice:"Passage",consent:true};
let before=P.modifier(w,brega,q);R.change(w,flann,"honour",4,"Known standing");N.setPersonalRS(w,hero.id,flann.id,4,"Known diplomat");let after=P.modifier(w,brega,q);assert(after>before);assert.equal(R.domainMods(w,brega,q).length,2);
let old=N.personalRS(w,hero.id,flann.id);D.resolve(w,q,()=>20);assert.equal(N.personalRS(w,hero.id,flann.id),Math.min(5,old+1));
let rows=C.sceneRows(c.manuscript).flatMap(r=>r.chapter.scenes),scene=id=>C.story(c,rows.find(s=>s.id===id));
let oath=scene("s101"),out=oath.outcomes.find(o=>o.id==="strong"),record={actor:0,outcome:"strong"};R.sceneComplete(c,w,st,oath,record,out);let standing=R.score(hero,"honour");R.sceneComplete(c,w,st,oath,record,out);assert.equal(R.score(hero,"honour"),standing);
let family=scene("s105-horse");assert.equal(family.familyObservation.dc,12);assert.deepEqual(family.ballBeat.skills,["Animal Handling","Acrobatics"]);assert(!rows.some(s=>s.id==="s105-family"));assert(family.gmGuide.optional.some(x=>x[0]==="Insight"&&x[1]===12));
let fair=scene("s105-fair-access"),fr={actor:1,outcome:"strong",fairAllocation:{policy:"priority"}};R.sceneComplete(c,w,st,fair,fr,fair.outcomes.find(o=>o.id==="strong"));assert.equal(R.score(voice,"popularity"),-1);
let hearing=scene("s202");assert(R.sceneMods(w,hearing,{},hero,"History").some(x=>x.label.includes("Honour")));assert.equal(R.sceneMods(w,hearing,{},hero,"Investigation").length,0);
assert(R.validate(w));assert(D.validate(w,atlas));assert(reputationCard(w,hero).includes("Adjust reputation"));assert(reputationCard(w,hero).includes("Honour"));
// The red-cloaked champion is unbeatable; the contest awards only XP and directional personal RS.
let flame=P.person(w,st.characters[2].officePerson),champion=w.people.find(p=>p.name==="Cú Chulainn"),spear=scene("s105-spear");assert(champion&&spear);
for(let [grade,delta] of [["strong",2],["success",1],["weak",0],["failure",0],["major-failure",-2],["decline",0]]){
 let trial=D.copy(w),party=D.copy(st),person=P.person(trial,flame.id),npc=P.person(trial,champion.id),hc=R.score(person,"honour"),pop=R.score(person,"popularity"),xp=person.sheet.runtime.xp;
 N.setPersonalRS(trial,npc.id,person.id,0,"Test starting opinion");
 let record={actor:2,outcome:grade,mysteryChampionAvailable:true};ChapterOne.completed(c,trial,spear,record,party);
 assert.equal(N.personalRS(trial,npc.id,person.id),delta);assert.equal(R.score(person,"honour"),hc);assert.equal(R.score(person,"popularity"),pop);assert.equal(record.gameReward.won,false);assert.equal(record.gameReward.kind,"Personal RS");assert.equal(person.sheet.runtime.xp,xp+({strong:50,success:30,weak:15,failure:5,"major-failure":5,decline:0}[grade]));
}
let absent=D.copy(w),ap=D.copy(st),ah=P.person(absent,flame.id),ac=P.person(absent,champion.id);N.setPersonalRS(absent,ac.id,ah.id,0,"Test absent");let ar={actor:2,outcome:"strong",mysteryChampionAvailable:false};ChapterOne.completed(c,absent,spear,ar,ap);assert.equal(N.personalRS(absent,ac.id,ah.id),0);assert.equal(ar.gameReward.won,false);
assert(spear.outcomes.find(o=>o.id==="strong").player.includes("Where did you learn"));assert(!spear.outcomes.some(o=>o.player.includes("Cú Chulainn")));
// The wrestling scene is a real personal battle and its results affect only the actual contestants.
let wrestler=w.people.find(p=>p.name==="Suibne Boyne"),bout=scene("s105-wrestle");
assert.equal(wrestler.level,3);assert.equal(wrestler.sheet.build.class,"Fighter");assert.equal(wrestler.sheet.build.level,3);assert.equal(bout.challenge.kind,"battle");assert(bout.challenge.nonlethal);assert(!bout.ballBeat);
assert.deepEqual(bout.outcomes.map(o=>o.id),["strong","failure","weak","decline"]);
for(let [grade,h,p,rh,rp,rs,xp] of [["strong",1,2,0,0,-1,50],["failure",0,-1,1,2,0,15],["weak",0,0,0,0,0,30],["decline",0,0,0,0,0,0]]){
 let trial=D.copy(w),party=D.copy(st),pc=P.person(trial,hero.id),npc=P.person(trial,wrestler.id);
 pc.reputation={honour:0,popularity:0};npc.reputation={honour:0,popularity:0};N.setPersonalRS(trial,npc.id,pc.id,0,"Test starting opinion");
 let hp=pc.sheet.runtime.hp,nhp=npc.sheet.runtime.hp,oldXP=pc.sheet.runtime.xp,rec={actor:0,outcome:grade};
 ChapterOne.completed(c,trial,bout,rec,party);ChapterOne.completed(c,trial,bout,rec,party);
 assert.equal(R.score(pc,"honour"),h);assert.equal(R.score(pc,"popularity"),p);assert.equal(R.score(npc,"honour"),rh);assert.equal(R.score(npc,"popularity"),rp);assert.equal(N.personalRS(trial,npc.id,pc.id),rs);assert.equal(pc.sheet.runtime.xp,oldXP+xp);assert.equal(pc.sheet.runtime.hp,hp);assert.equal(npc.sheet.runtime.hp,nhp);
}
let legacy=D.copy(c),oldBout=legacy.manuscript.books[0].sections[0].chapters[1].scenes.flatMap(s=>[s,...(s.followups||[])]).find(s=>s.id==="s105-wrestle");
oldBout.tailtiu={contest:true};oldBout.ballBeat={actor:0};oldBout.challenge={kind:"check",skill:"Athletics"};legacy.scenes[oldBout.id]={status:"Revealed",roll:{total:19}};
assert(ChapterOne.install(legacy.manuscript,legacy));let upgraded=C.sceneRows(legacy.manuscript).flatMap(r=>r.chapter.scenes).find(s=>s.id==="s105-wrestle");assert.equal(upgraded.challenge.kind,"battle");assert(!upgraded.ballBeat);assert.equal(legacy.scenes[oldBout.id].legacyWrestlingRoll.total,19);
let absentBout=D.copy(c);absentBout.scenes[bout.id]={unavailableCast:["Suibne Boyne"]};assert.deepEqual(C.story(absentBout,bout).outcomes.map(a=>a.id),["decline"]);assert(challengeCard(w,c,bout,{},true).includes("Grapple / shove DC"));
console.log("PASS level 3 Suibne, genuine nonlethal wrestling battle, win/loss/draw/decline consequences, no persistent HP damage, legacy migration and unavailable rival");
// The poets' interaction and flirtation are a single opposed encounter; the ring dispute starts the third scene.
let gamesChapter=c.manuscript.books[0].sections[0].chapters[1],games=gamesChapter.scenes.find(s=>s.id==="s105-games"),ringFeud=gamesChapter.scenes.find(s=>s.id==="s105-mark"),flirt=scene("s105-friends");
assert.deepEqual(games.followups.map(s=>s.id),["s105-horse","s105-spear","s105-friends","s105-wrestle"]);assert.deepEqual(ringFeud.followups.slice(0,2).map(s=>s.id),["s105-insult","s106-feud"]);assert.equal(ringFeud.followups[1].site,"m6-1");assert.equal(CampaignCalendar.sceneMonth(ringFeud),CampaignCalendar.sceneMonth(games));assert.equal(CampaignCalendar.sceneMonth(ringFeud.followups[1]),CampaignCalendar.sceneMonth(games));assert(flirt.challenge.opposed&&flirt.tailtiu.rivalry);
let elis=w.people.find(p=>p.name.includes("Éilis of the Mint"));assert(elis);for(let [grade,delta] of [["strong",2],["success",1],["weak",0],["failure",-1],["major-failure",-2],["decline",-2]]){
 let trial=D.copy(w),party=D.copy(st),pc=P.person(trial,voice.id),npc=P.person(trial,elis.id);N.setPersonalRS(trial,npc.id,pc.id,0,"Starting opinion");let hp=pc.sheet.runtime.hp,xp=pc.sheet.runtime.xp,honour=R.score(pc,"honour"),pop=R.score(pc,"popularity"),rec={actor:1,outcome:grade};ChapterOne.completed(c,trial,flirt,rec,party);ChapterOne.completed(c,trial,flirt,rec,party);assert.equal(N.personalRS(trial,npc.id,pc.id),delta);assert.equal(pc.sheet.runtime.hp,hp);assert.equal(pc.sheet.runtime.xp,xp);assert.equal(R.score(pc,"honour"),honour);assert.equal(R.score(pc,"popularity"),pop);
}
for(let [margin,grade] of [[10,"strong"],[1,"success"],[0,"weak"],[-1,"failure"],[-10,"major-failure"]])assert.equal(C.grade({total:15+margin,opposition:{total:15}},12),grade);
let rc=D.copy(c),rw=D.copy(w),rst=D.copy(st);rc.index=C.sceneRows(rc.manuscript).findIndex(r=>r.chapter.id==="b1c2");rc.chapters.b1c2={status:"Open",start:rw.tick};rc.scenes[flirt.id]={status:"Revealed"};let roll=C.roll(rc,rw,rst,flirt.id,1,"Normal",[15],()=>5,{skill:"Persuasion",opponentDie:8});assert.equal(roll.opposition.die,8);assert.equal(roll.opposition.total,8+roll.opposition.mod);assert.equal(C.checkProgress(rc.scenes[flirt.id],flirt.challenge).grade,C.grade(roll,12));assert(!C.story(rc,flirt).outcomes.some(o=>o.id==="decline"));
let missing=D.copy(c);missing.scenes[flirt.id]={unavailableCast:["Suibne Boyne"]};assert.deepEqual(C.story(missing,games.followups.find(s=>s.id===flirt.id)).outcomes.map(o=>o.id),["unavailable"]);
console.log("PASS opposed courtship rolls, five RS grades, automatic decline, no public reputation, merged poetry beat and immediate ring feud");
console.log("PASS reputation bounds, idempotency, NPC diplomacy, public conduct, family observation, PC reputation card and ledger validation");
`,ctx)
