const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','book-two-data.js','court-personnel.js','campaign-war.js','campaign-dungeons.js','strategic-campaign.js','seasonal-campaign.js','campaign-calendar.js','campaign-engine.js','domain-opportunities.js','opportunity-ui.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
const D=DomainEngine,P=CampaignEngine;
// Test the native accordion controller with open, nested, closed and modal details.
let items=[{open:true,closest:()=>null},{open:true,closest:()=>null},{open:false,closest:()=>null},{open:true,closest:()=>({})}];
collapseChronicleAccordions({querySelectorAll(selector){assert.equal(selector,"details[open]");return items.filter(d=>d.open)}});
assert.deepEqual(items.map(d=>d.open),[false,false,false,true]);items[0].open=true;
collapseChronicleAccordions({querySelectorAll:()=>items.filter(d=>d.open)});
assert(!items[0].open);

let st=defaultState(),w=st.domainWorld=AtlasWorld.create(atlas);state=st;let c=st.campaign=P.create(CampaignData);c.calendarV2=true;
let page=campaignPage();assert(page.includes('role="switch"'));assert.equal((page.match(/data-campaign-action="collapse-all"/g)||[]).length,1);assert(page.includes('aria-label="Collapse all accordions"'));assert(page.includes("GM settings"));assert(page.includes("PC creation"));assert(page.includes("Starting offices of Mide"));assert.equal((page.match(/class="calendar-cell /g)||[]).length,12);assert(!page.includes("Chapter progression"));assert(!page.includes("Campaign controls"));
campaignCalendarTick=52;page=campaignPage();assert(page.includes("Year 2"));assert(page.includes("This month has not been unlocked."));assert(!page.includes('id="campaign-transition-confirm"'));assert(page.includes("Return to current month"));
campaignView="Player";page=campaignPage();assert(page.includes('data-campaign-mode checked'));assert.equal((page.match(/data-campaign-action="collapse-all"/g)||[]).length,1);assert(!page.includes("GM settings"));assert(page.includes("PC creation"));assert(!page.includes("Narrative ledger"));assert(!page.includes("The empty seat"));assert(!page.includes("The household takes root"));assert(page.includes("Year 2"));assert(!page.includes("Unlock opening month"));
campaignView="GM";campaignCalendarTick=null;for(let d of w.domains)d.npc.mode="Manual";
for(let i=0;i<3;i++){let b=CE.newBuild({name:["Crown UI","Voice UI","Flame UI"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i],faith:"Tuatha Dé Danann"});st.characters[i]={...st.characters[i],...b,sheet:CE.initSheet(b)}}
P.installMide(c,w,st);P.startTransition(c,w,st);P.resume(c,w,st,{rng:()=>15});
page=campaignPage();assert(!page.includes("PC creation"));assert(!page.includes("Starting offices of Mide"));assert(page.includes("Open current campaign activities"));assert(page.includes("Domain actions"));assert(page.includes("Realm dispatches ("));assert(page.includes("Intelligence reports ("));assert(!page.includes("Seasonal domain turn"));assert(!page.includes("Personal sagas · GM"));assert(!page.includes("Monthly orders and resolution"));assert(!page.includes("Courts</h4>"));
campaignView="Player";page=campaignPage();assert(!page.includes("Open current campaign activities"));assert(!page.includes("The empty seat"));assert(!page.includes('data-campaign-action="domain-actions"'));assert(!page.includes("Narrative ledger"));
// Scene opening and playable beat accordions are contained by the parent scene.
function parentScene(html,beatId){let stack=[];for(let m of html.matchAll(/<details\\b[^>]*>|<\\/details>/g)){let tag=m[0];if(tag.startsWith("</"))stack.pop();else{if(tag.includes('data-chronicle-beat="'+beatId+'"'))return stack.findLast(t=>t.includes("data-chronicle-scene="));stack.push(tag)}}}
let chapter=P.current(c),root=chapter.chapter.scenes[0],rawRoot=c.manuscript.books[0].sections[0].chapters[0].scenes[0];
let chapterHTML=bookChapters(c,w,chapter.book,chapter.chapter.id);
for(let code of ["Ia ·","Ia1 ·","Ia1.i ·","Ia1.ia · Player response"])assert(chapterHTML.includes(code),code);
assert(chapterHTML.includes('data-chronicle-scene="'+rawRoot.id+'" open>'));
assert(chapterHTML.includes('data-chronicle-beat="'+root.id+'" open>'));
assert.equal((chapterHTML.match(/data-chronicle-beat="[^"]+" open>/g)||[]).length,1);
assert.equal((chapterHTML.match(/data-chronicle-scene="[^"]+" open>/g)||[]).length,1);
assert((chapterHTML.match(/data-chronicle-beat=/g)||[]).length>(chapterHTML.match(/data-chronicle-scene=/g)||[]).length);
// The root intro must appear exactly once and before the first independent beat.
let openStart=chapterHTML.indexOf('data-chronicle-scene="'+root.id+'"'),beatStart=chapterHTML.indexOf('data-chronicle-beat="'+root.id+'"');
let rootOpening=esc(P.story(c,root).readAloud);
assert(chapterHTML.slice(openStart,beatStart).includes(rootOpening));
assert(parentScene(chapterHTML,root.id).includes('data-chronicle-scene="'+root.id+'"'));
assert(chapterHTML.slice(openStart,beatStart).includes('class="chronicle-opening"'));
assert(!chapterHTML.slice(beatStart).includes(rootOpening));
assert(!chapterHTML.includes("0. Scene opening"));
let copy=D.copy(c),trial=D.copy(w);P.unlockActivity(copy,trial,root.id,"intro");
let introOnly=campaignPlayer(copy,trial,chapter.book,chapter.chapter.id);
assert(introOnly.includes('data-chronicle-scene="'+root.id+'"'));
assert(introOnly.includes(rootOpening));assert(!introOnly.includes("Ia1.i ·"));assert(!introOnly.includes('data-chronicle-beat='));
P.unlockActivity(copy,trial,root.id,"challenge");
let playerHTML=campaignPlayer(copy,trial,chapter.book,chapter.chapter.id);
for(let code of ["Ia ·","Ia1 ·","Ia1.i ·"])assert(playerHTML.includes(code),code);
assert(!playerHTML.includes("Ia1.ii ·"));
let exportPack=P.playerExport(copy,trial);assert.equal(exportPack.chapters[0].chapterRef,"Ia");assert.equal(exportPack.chapters[0].scenes[0].beatRef,"Ia1.i");assert(publicPlayerHTML(exportPack).includes("Ia1.i ·"));
assert(playerHTML.includes('data-chronicle-scene="'+root.id+'" open>'));assert(playerHTML.includes('data-chronicle-beat="'+root.id+'-1" open>'));
assert.equal((playerHTML.match(/data-chronicle-beat=/g)||[]).length,1);
let playerOpenStart=playerHTML.indexOf('data-chronicle-scene="'+root.id+'"'),playerBeatStart=playerHTML.indexOf('data-chronicle-beat="'+root.id+'-1"');
assert(playerHTML.slice(playerOpenStart,playerBeatStart).includes(rootOpening));
assert(parentScene(playerHTML,root.id+"-1").includes('data-chronicle-scene="'+root.id+'"'));
assert(!playerHTML.slice(playerBeatStart).includes(rootOpening));
assert(!chapterHTML.includes("Section 1 ·"));assert(!playerHTML.includes("The Inheritance"));assert(!exportPack.chapters[0].section);
P.unlockActivity(copy,trial,root.id,"response");
assert(campaignPlayer(copy,trial,chapter.book,chapter.chapter.id).includes("Ia1.ia · Player response"));
assert(publicPlayerHTML(P.playerExport(copy,trial)).includes("Ia1.ia · Player response"));
assert(!playerHTML.includes("Hidden · GM notes"));assert(!playerHTML.includes("campaign-roll-"));
let preview=bookChapters(c,w,c.manuscript.books[0],c.manuscript.books[0].sections[0].chapters[1].id);
assert(!/data-chronicle-(scene|beat)="[^"]+" open>/.test(preview));
campaignView="GM";let next=P.nextScene(c);while(next&&c.scenes[next.id]?.status==="Revealed"){P.resolve(c,w,st,next.id,P.story(c,next).outcomes[0].id,{actor:0,confirmed:true,override:true,note:"UI test"});next=P.nextScene(c)}if(!next)P.finishChapter(c,w,st);P.startTransition(c,w,st);let r=P.resume(c,w,st,{rng:()=>15});assert.equal(r.paused,"orders");assert.equal(w.tick,4);page=campaignPage();assert(page.includes("Confirm orders &amp; unlock next month")||page.includes("Confirm orders & unlock next month"));assert(page.includes("Opportunities"));assert.equal((page.match(/data-campaign-action="domain-actions"/g)||[]).length,3);assert.equal((page.match(/data-campaign-action="domain-opportunities"/g)||[]).length,3);
campaignCalendarTick=0;page=campaignPage();assert(!page.includes("Confirm orders &amp; unlock next month")&&!page.includes("Confirm orders & unlock next month"));assert(!page.includes('id="campaign-transition-confirm"'));assert(!page.includes('data-campaign-action="domain-actions"'));assert(page.includes("Return to current month"));assert(page.includes("Realm dispatches ("));
campaignCalendarTick=8;page=campaignPage();assert(page.includes("This month has not been unlocked."));assert(!page.includes('data-campaign-action="domain-actions"'));assert(!page.includes('id="campaign-transition-confirm"'));assert(P.validate(c,w));assert(D.validate(w,atlas));
console.log("PASS Chronicle annual grid, year selection, mode switch, setup-only instructions, monthly actions and read-only past/future months, unreleased player data hidden.");
`,ctx)
