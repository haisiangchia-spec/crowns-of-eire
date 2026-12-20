const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let seed=577;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const math=Object.create(Math);math.random=rand;
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},Math:math});
for(const file of ['index.html','domain-engine.js','domain-npc.js','heritage.js','atlas-world.js','politics-data.js','politics.js','domain-ui.js','heritage-ui.js','politics-ui.js','atlas-ui.js','gazetteer-data.js','gazetteer.js','atlas-links.js','gazetteer-ui.js','character-data.js','character-engine.js','npc-profiles.js','character-ui.js','campaign-data.js','campaign-engine.js','campaign-ui.js']){let s=fs.readFileSync(__dirname+'/'+file,'utf8');if(file.endsWith('.html'))s=s.split('<script>')[1].split('</script>')[0];vm.runInContext(s,ctx,{filename:file})}
vm.runInContext(`
let fails=[],n=0;
for(let k of Object.keys(CharacterData.classes))for(let l=1;l<=20;l++)for(let species of Object.keys(heritageProfiles)){try{
let b=CharacterEngine.newBuild({name:"Test",class:k,level:l,species,culture:typicalCulture(species),faith:k==="Paladin"?"Imperial Church":"Tuatha Dé Danann",background:k==="Paladin"?"Church acolyte":"Sworn retainer"});
CharacterEngine.verifyBuild(b,{npc:true});assert(CharacterEngine.validateSheet(CharacterEngine.initSheet(b)));n++;
}catch(e){fails.push([k,l,species,e.message])}}
console.log("Built",n,"failures",fails.length, fails.slice(0,25));
state.domainWorld=AtlasWorld.create(atlas);let w=state.domainWorld;let failed=[];let count=0;
for(let p of w.people.filter(p=>CharacterEngine.mortal(p)&&majorNPC(w,p))){try{let b=CE.newBuild(CE.npcConcept(p)),s=CE.initSheet(b);s.runtime.status=p.status;CE.applyNPC(w,p,s);count++;}catch(e){failed.push([p.name,e.message])}}
console.log("NPCs built",count,"failed",failed,"domain valid",DomainEngine.validate(w,atlas));
assert(characterPage().includes("Characters"));if(count){let p=w.people.find(p=>p.sheet);assert(characterSummary(p.sheet,w,p).length);assert(runtimeUI(p.sheet,w,p).length);assert(buildForm(p.sheet.build,w).length)}
let progress=[];
for(let k of Object.keys(CD.classes)){try{let b=CE.newBuild({name:k,class:k,faith:k==="Paladin"?"Imperial Church":"Tuatha Dé Danann"}),s=CE.initSheet(b);for(let i=2;i<=20;i++){let next=CE.advanceDraft(s);s=CE.initSheet(next,s);assert(CE.validateSheet(s))}CE.rest(s,"Long",0,0,w.tick)}catch(e){progress.push([k,e.message])}}
console.log("Progression",progress);assert.equal(progress.length,0);
let b=CE.newBuild({name:"Hero",class:"Fighter",blood:5,lineage:"Lugh"}),ss=CE.initSheet(b);assert.equal(ss.runtime.hp,CE.derived(b).hp);CE.use(ss,"Second Wind",1);CE.rest(ss,"Short",0,0,0);assert.equal(ss.runtime.spent["Second Wind"],0);
state.characters[0]={...state.characters[0],name:b.name,species:b.species,class:b.class,background:b.background,culture:b.culture,faith:b.faith,blood:b.blood,lineage:b.lineage,level:b.level,notes:"",sheet:ss};assert(valid(JSON.parse(JSON.stringify(state))));
assert.equal(fails.length,0);assert.equal(failed.length,0);assert(DomainEngine.validate(w,atlas));
`,ctx);
