const {chromium}=require("playwright"),assert=require("assert/strict"),path=require("path");
(async()=>{let browser=await chromium.launch({executablePath:"/usr/bin/chromium",headless:true,args:["--no-sandbox"]});try{let page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("file://"+path.resolve("index.html"));await page.getByRole("button",{name:"Chronicle",exact:true}).click();await page.evaluate(()=>{let w=world();for(let d of w.domains)d.npc.mode="Manual";for(let i=0;i<3;i++){let b=CE.newBuild({name:["UI Crown","UI Voice","UI Flame"][i],class:["Fighter","Bard","Druid"][i],level:1,blood:5,lineage:["Lugh","Manannán","Dagda"][i]});state.characters[i]={...state.characters[i],...b,sheet:CE.initSheet(b)}}let c=campaignState();CP.installMide(c,w,state);CP.startTransition(c,w,state);CP.resume(c,w,state);campaignProgressOpen=false;campaignSelected="b1c1";campaignChapterOpen.b1c1=true;render()});
const unlock=(v)=>page.locator('[data-campaign-action="unlock-activity"][data-value="'+v+'"]').click();
await unlock("s101|intro|");await unlock("s101|challenge|");assert(await page.evaluate(()=>!CP.canUnlock(state.campaign,"s101-voice")));
await page.getByRole("switch",{name:"Player preview"}).check();assert.equal(await page.locator(".campaign-response").count(),0);assert.equal(await page.locator(".campaign-gm-only").count(),0);assert.equal(await page.locator(".chapter-page").count(),1);
await page.getByRole("switch",{name:"Player preview"}).uncheck();
await page.locator('[data-value="campaign-notes-s101-opening"]').click();assert(await page.locator("#campaign-notes-s101-opening").evaluate(d=>d.open));await page.locator("#campaign-notes-s101-opening").getByRole("button",{name:"Close dialog"}).click();
for(let id of ["s101","s101-voice","s101-flame"]){
 if(id!=="s101")await unlock(id+"|challenge|");
 await unlock(id+"|response|");
 await page.locator('[data-value="campaign-resolve-'+id+'-strong"]').click();
 await page.locator("#campaign-resolve-"+id+"-strong").getByRole("button",{name:"Resolve & publish"}).click();
}
assert(await page.evaluate(()=>state.campaign.flags.oathCrown==="sworn"&&state.campaign.flags.oathVoice==="sworn"&&state.campaign.flags.oathFlame==="sworn"&&state.campaign.scenes["s101-objection"].status==="Revealed"));
await unlock("s101-objection|challenge|");await unlock("s101-objection|response|");
await page.locator('[data-value="campaign-roll-s101-objection"]').click();await page.locator('#campaign-roll-s101-objection [name="dice"]').fill("20");await page.locator("#campaign-roll-s101-objection").getByRole("button",{name:"Record attempt"}).click();
await page.locator('[data-value="campaign-resolve-s101-objection-strong"]').click();let resolve=page.locator("#campaign-resolve-s101-objection-strong");assert(await resolve.evaluate(d=>d.open));await resolve.getByRole("button",{name:"Resolve & publish"}).click();assert(await page.evaluate(()=>state.campaign.scenes["s101-objection"].resultPublished&&state.campaign.scenes["s101-p2"].status==="Revealed"&&!state.campaign.scenes["s101-p2"].responsePublished));
await page.getByRole("switch",{name:"Player preview"}).check();assert.equal(await page.locator(".campaign-response").count(),4);assert.equal(await page.getByText("Hidden · automatic consequences",{exact:true}).count(),0);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"Mobile page width overflow");
await page.getByRole("switch",{name:"Player preview"}).uncheck();let selector=page.getByRole("combobox",{name:"Select chapter"});let second=await selector.locator("option").nth(1).getAttribute("value");await selector.selectOption(second);assert.equal(await page.locator(".chapter-page").count(),1);assert.equal(await page.locator(".chapter-page").getAttribute("data-campaign-chapter"),second);
assert.deepEqual(errors,[]);console.log("PASS mobile UI: GM notes modal, roll modal, outcome confirmation, independent beat release and player redaction.");}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)})

