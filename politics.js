/* Live political records. The charter remains a domain asset; its personal holder is a distinct office. */
const Politics=(()=>{
const D=DomainEngine, roles=["regent","heir","law","guild","temple","source"],roleNames={regent:"Regent",heir:"Designated successor",law:"Law holder / judge",guild:"Guild holder / steward",temple:"Temple holder / priest",source:"Source holder / keeper",champion:"Champion",captain:"Formation commander",figure:"Independent notable",consort:"Consort / household patron",retainer:"Court retainer"};
const nonHereditary=new Set(["circle","grove","church","cymry","picts","roman","deep","aran","cairns"]);
const selection={circle:"Election by sacred college",grove:"Election by sacred college",church:"Synodal appointment",cymry:"Compact election",picts:"Brotherhood election",roman:"Imperial commission",deep:"Oath-host acclaim",aran:"Wardens' election",cairns:"Contested oath succession",march:"Hereditary charter, subject to overlord consent",norseD:"House nomination and assembly acclaim",norseL:"House nomination and assembly acclaim",norseW:"House nomination and assembly acclaim",norseC:"House nomination and assembly acclaim",wex:"House nomination and assembly acclaim"};
const all=w=>w.people||[],person=(w,id)=>D.get(all(w),id),people=(w,d)=>all(w).filter(p=>p.domain===d.id),active=p=>p?.status==="Active",factions=(w,d)=> (w.factions||[]).filter(f=>f.domain===d.id||f.domain===d.parentRealm),key=(d,r)=>d.id+"-"+r,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),fail=(s)=>{throw Error(s)};
const domainSkills=["Law","Guild","Temple","Source","War","Diplomacy"];
const names={law:"Law",guild:"Guild",temple:"Temple",source:"Source"};
const skillFor={regent:{Law:4,Guild:4,Temple:4,Source:4,War:5,Diplomacy:5},heir:{Law:3,Guild:3,Temple:3,Source:3,War:4,Diplomacy:4},law:{Law:5,Guild:2,Temple:2,Source:1,War:5,Diplomacy:3},guild:{Law:2,Guild:6,Temple:1,Source:1,War:2,Diplomacy:5},temple:{Law:2,Guild:2,Temple:6,Source:3,War:1,Diplomacy:4},source:{Law:1,Guild:1,Temple:3,Source:6,War:2,Diplomacy:3},champion:{Law:2,Guild:1,Temple:1,Source:1,War:7,Diplomacy:3},captain:{Law:2,Guild:2,Temple:1,Source:1,War:6,Diplomacy:3},figure:{Law:3,Guild:3,Temple:3,Source:3,War:3,Diplomacy:3}};
function make(w,d,r,name,extra={}){let p={id:key(d,r),name,domain:d.id,home:d.seat||w.provinces.find(p=>p.owner===d.id)?.id||"",role:r,status:"Active",blood:0,lineage:"",class:"",level:0,faith:d.faith||"",culture:d.culture||"Gaelic",skills:{...skillFor[r]||skillFor.figure},objective:"Serve the household's charter and retain its confidence.",...extra};all(w).push(p);return p}
function install(w){if(!w.atlasEdition||w.politicsEdition)return w;w.people=[];w.factions=[];w.personalTies=[];w.politicalHistory=[];for(let d of w.domains){let row=PoliticalData[d.atlasCode];if(!row)continue;let reg=make(w,d,"regent",d.regent,{blood:d.blood,lineage:d.lineage,class:d.regentClass,level:d.regentLevel,objective:d.npc?.goal,corruption:d.corruption||0,skills:Object.fromEntries(Object.entries(skillFor.regent).map(([k,v])=>[k,k==="Diplomacy"?(d.npc?.skill||v):v+(d.regentLevel>=9?1:0)]))});d.regentPerson=reg.id;d.house=d.name+" "+(nonHereditary.has(d.atlasCode)?"office":"ruling house");d.succession=selection[d.atlasCode]||"Eligible royal kin; recognition by assembly";
let heir=make(w,d,"heir",row[0],{blood:nonHereditary.has(d.atlasCode)?Math.min(6,d.blood):Math.ceil(d.blood/2),lineage:d.lineage,class:nonHereditary.has(d.atlasCode)?d.regentClass:"Fighter",level:row[0]==="Suibne Boyne"?3:Math.max(3,d.regentLevel-3),objective:nonHereditary.has(d.atlasCode)?"Win recognition through "+d.succession.toLowerCase()+".":"Secure recognition as eligible kin without displacing the living regent.",claim:nonHereditary.has(d.atlasCode)?"Designated candidate":"Designated child",parents:nonHereditary.has(d.atlasCode)?[]:[reg.id]});d.heirPerson=heir.id;w.personalTies.push({a:reg.id,b:heir.id,type:nonHereditary.has(d.atlasCode)?"Mentor and designated candidate":"Parent and adult child",note:d.succession,bonus:1});
for(let [i,r] of ["law","guild","temple","source"].entries())make(w,d,r,row[i+1],{objective:[row[6],row[8],row[6],row[8]][i],class:r==="temple"?(d.faith?.includes("Imperial Church")?"Cleric":"Druid"):r==="source"?(d.faith?.includes("Imperial Church")?"":"Druid"):"",level:r==="temple"||r==="source"?3:0});d.offices={};for(let r of ["law","guild","temple","source"])d.offices[names[r]]=key(d,r);
let sacred=["circle","grove","aran","iarmumu","church","cairns"].includes(d.atlasCode),war=["ulaid","dalcais","march","deep","cymry","picts"].includes(d.atlasCode);
for(let [i,r] of [sacred?(d.atlasCode==="church"?"temple":"source"):"law",d.atlasCode==="conmaicne"?"source":"guild"].entries())w.factions.push({id:key(d,"f"+i),domain:d.id,name:row[5+i*2],leader:key(d,r),goal:row[6+i*2],interest:i===0?(sacred?(r==="temple"?"Temple":"Source"):war?"War":"Law"):(r==="source"?"Source":"Guild"),loyalty:i===0?3:2,pressure:0,base:d.seat});
}
// Legendary figures and named formation officers share the same register as the offices.
for(let d of w.domains){let name=PoliticalConsorts[d.atlasCode];if(!name)continue;let reg=person(w,d.regentPerson),heir=person(w,d.heirPerson),p=all(w).find(p=>p.name===name&&p.domain===d.id)||make(w,d,"consort",name,{role:"consort",skills:{...skillFor.guild},objective:"Secure the household's continuity and negotiate protection for kin and dependants."});if(!w.personalTies.some(t=>t.a===reg.id&&t.b===p.id))w.personalTies.push({a:reg.id,b:p.id,type:"Consorts",note:"Recognised household marriage in the opening chronicle.",bonus:1});if(heir?.parents?.length){heir.parents.push(p.id);w.personalTies.push({a:p.id,b:heir.id,type:"Parent and adult child",note:"The designated succession follows the royal household; eligibility still requires recognition.",bonus:1})}}

let notable=[["ulaid","Cú Chulainn","Fighter",11,12,"Lugh","champion"],["ulaid","Cathbad","Druid",9,10,"Dagda","source"],["connacht","Ailill mac Máta","Bard",8,10,"Lugh","guild"],["connacht","Fergus mac Róich","Fighter",10,11,"Morrígan","champion"],["circle","Fionn mac Cumhaill","Ranger",10,10,"Lugh","figure"]];
for(let [code,n,c,l,b,lin,r] of notable){let d=w.domains.find(d=>d.atlasCode===code);if(!d)continue;let p=all(w).find(p=>p.name===n)||make(w,d,r+"-"+all(w).length,n,{role:r,skills:{...skillFor[r]}});Object.assign(p,{class:c,level:l,blood:b,lineage:lin,objective:AtlasWorld.figures.find(f=>f[0]===n)?.[6]||p.objective,major:true});if(n==="Fionn mac Cumhaill")p.independent=true}
for(let f of Heritage.formations){let d=w.domains.find(d=>d.atlasCode===f.code);if(!d||all(w).some(p=>p.name===f.commander))continue;make(w,d,"captain-"+f.key,f.commander,{role:"captain",class:"Fighter",level:5,skills:{...skillFor.captain},objective:"Maintain "+f.title+" and its sworn home.",home:f.home})}
for(let [ca,ra,cb,rb,type,note,bonus] of PoliticalTies){let a=w.domains.find(d=>d.atlasCode===ca),b=w.domains.find(d=>d.atlasCode===cb);if(a&&b){let old=w.personalTies.find(t=>t.a===key(a,ra)&&t.b===key(b,rb));if(old)Object.assign(old,{type,note,bonus});else w.personalTies.push({a:key(a,ra),b:key(b,rb),type,note,bonus})}}
let deep=w.domains.find(d=>d.atlasCode==="deep");if(deep)make(w,deep,"balor","Balor of the Evil Eye",{role:"figure",major:true,independent:true,blood:20,lineage:"Balor",objective:"Break the sovereignty of the island through the Eye; keep the sea lords divided.",status:"Active"});
for(let c of AtlasWorld.cursed){if(all(w).some(p=>p.name===c.name))continue;let d=w.domains.find(d=>d.atlasCode===(c.place==="u3"?"ulaid":c.place==="s3"?"iarmumu":"cairns"));if(d)make(w,d,"curse-"+all(w).length,c.name,{role:"figure",home:c.place,independent:true,major:true,corruption:c.marks,lineage:c.lineage,blood:8,class:c.place==="u3"?"Fighter":"Druid",level:c.place==="u3"?8:7,objective:c.detail})}
w.politicsEdition=1;sync(w);return w}
function sync(w){if(!w.politicsEdition)return;for(let d of w.domains){let p=person(w,d.regentPerson);if(p){p.name=d.regent;p.blood=d.blood;p.lineage=d.lineage||"";p.faith=d.faith||p.faith;p.class=d.regentClass||p.class;p.level=d.regentLevel||p.level} }
for(let h of w.holdings){let d=D.domain(w,h.owner);if(!d?.regentPerson)continue;let holder=person(w,h.holder);if(!holder||holder.domain!==d.id){h.holder=d.offices?.[h.type]||d.regentPerson;h.holdingOwner=d.id}h.holdingOwner=d.id}
for(let p of w.provinces){let d=D.domain(w,p.owner);if(!d?.regentPerson){delete p.governor;continue}if(person(w,p.governor)?.domain!==d.id)p.governor=p.id===d.seat?d.regentPerson:d.offices.Law}}
function validate(w){if(!w.politicsEdition)return true;if(!validateDynasty(w)||!Reputation.validate(w))return false;if(typeof CourtPersonnel!=="undefined"&&!CourtPersonnel.validate(w))return false;if(!Array.isArray(w.people)||!Array.isArray(w.factions)||!Array.isArray(w.personalTies)||!Array.isArray(w.politicalHistory))return false;let ids=w.people.map(p=>p.id);return new Set(ids).size===ids.length&&w.people.every(p=>D.domain(w,p.domain)&&typeof p.name==="string"&&["Active","Imprisoned","Missing","Dead","Defected"].includes(p.status)&&Number.isInteger(p.blood)&&p.blood>=0&&p.blood<=20&&(!p.sheet||typeof CharacterEngine!=="undefined"&&CharacterEngine.validateSheet(p.sheet))&&p.skills&&Object.values(p.skills).every(n=>Number.isInteger(n)))&&w.domains.every(d=>!d.regentPerson||person(w,d.regentPerson)?.domain===d.id&&(!d.heirPerson||person(w,d.heirPerson)?.domain===d.id)&&(!d.lieutenant||person(w,d.lieutenant)?.domain===d.id)&&Object.values(d.offices||{}).every(i=>person(w,i)?.domain===d.id))&&w.holdings.every(h=>!D.domain(w,h.owner)?.regentPerson||person(w,h.holder)?.domain===h.owner)&&w.personalTies.every(t=>person(w,t.a)&&person(w,t.b)&&t.a!==t.b)&&w.factions.every(f=>D.domain(w,f.domain)&&(person(w,f.leader)?.domain===f.domain||D.domain(w,person(w,f.leader)?.domain)?.parentRealm===f.domain)&&Number.isInteger(f.loyalty)&&f.loyalty>=0&&f.loyalty<=4&&Number.isInteger(f.pressure)&&f.pressure>=0&&f.pressure<=4)}
function note(w,s){w.politicalHistory.unshift({tick:w.tick,text:s});w.politicalHistory=w.politicalHistory.slice(0,300);D.report(w,s)}
function skill(w,q){if(q.kind==="Seasonal petition"&&domainSkills.includes(q.domainSkill))return q.domainSkill;let h=D.get(w.holdings,q.holding);if(q.kind.includes("trade")||q.kind==="Finance"||q.kind==="Diplomacy"&&["Supply contract","Cancel supply"].includes(q.choice))return "Guild";if(q.kind.includes("ritual")||q.kind.includes("ley line"))return q.channel==="Temple"?"Temple":"Source";if(["Diplomacy","Agitate","Improve loyalty","Ceremony / investiture","Espionage"].includes(q.kind))return "Diplomacy";if(["Muster / train","Move troops","Occupy province","Fortify / relieve siege"].includes(q.kind))return "War";if(h||q.kind==="Create holding")return h?.type||q.type||"Law";return "Law"}
function officers(w,d,q){if(!d.regentPerson)return [];let k=skill(w,q),r=person(w,d.regentPerson),court=D.courtKinds.includes(q.kind),choices=[r];if(court||!D.characterKinds.includes(q.kind)&&q.kind!=="Cast realm ritual"&&q.kind!=="Ceremony / investiture")choices.push(person(w,d.lieutenant),...Object.values(d.offices||{}).map(i=>person(w,i)),...people(w,d).filter(p=>["captain","champion"].includes(p.role)&&k==="War"),...w.holdings.filter(h=>h.owner===d.id&&(q.holding===h.id||q.province===h.province&&h.type===k)).map(h=>person(w,h.holder)));return [...new Set(choices)].filter(p=>active(p)&&!p.independent&&!p.courtDeparted)}
function actionSkill(w,p,q){let k=skill(w,q);if(!p?.sheet)return p?.skills[k]??q.mod??0;let d=CharacterEngine.derived(p.sheet.build),s=d.skill,alternate=(n,a)=>d.m[a]+s[n]-d.m[CharacterData.skills[n]],max=(...a)=>Math.max(...a);
switch(q.kind){
case "Build":case "Fortify / relieve siege":return s.Investigation;
case "Occupy province":return s.Intimidation;
case "Agitate":case "Contest trade route":return max(s.Persuasion,s.Intimidation);
case "Ceremony / investiture":return max(s.Persuasion,alternate("Religion","Wis"));
case "Create ley line":return max(s.Arcana,alternate("Nature","Wis"));
case "Create trade route":return s.Persuasion;
case "Diplomacy":return max(s.Persuasion,s.Deception);
case "Espionage":return max(s.Investigation,s.Deception);
case "Rule province":return max(s.Persuasion,s.History);
case "Improve loyalty":return max(s.Persuasion,s.Insight);
case "Research realm ritual":return q.channel==="Temple"?alternate("Religion","Wis"):s.Arcana;
default:return p.skills[k]??q.mod??0;
}}
function choose(w,d,q){return officers(w,d,q).sort((a,b)=>actionSkill(w,b,q)-actionSkill(w,a,q))[0]}
function featActor(w,d,q){return q.officer?person(w,q.officer):q.actor?person(w,q.actor):null}
function availableFeat(p,name){return active(p)&&p.sheet&&CharacterEngine.featList(p.sheet.build).includes(name)&&!(p.sheet.runtime.spent[name]||0)}
function consumeFeat(w,p,name){CharacterEngine.use(p.sheet,name);CharacterEngine.note(p.sheet,w.tick,name+" used in realm action.");D.report(w,p.name+" · "+name)}
function realmFeat(w,d,q,gb,test,mode){let p=featActor(w,d,q),k=skill(w,q),f="";
if(gb>1&&["Build","Create holding","Rule holding"].includes(q.kind)&&availableFeat(p,"Steward of the Hall")){consumeFeat(w,p,"Steward of the Hall");gb--}
if(test&&mode!=="Advantage"){
 if(["Ceremony / investiture","Contest holding","Rule holding"].includes(q.kind)&&availableFeat(p,"Brehon Jurist"))f="Brehon Jurist";
 else if((q.kind==="Create ley line"||q.kind==="Rule holding"&&["Source","Temple"].includes(k))&&availableFeat(p,"Keeper of Sacred Sites"))f="Keeper of Sacred Sites";
 else if((q.kind==="Create trade route"||q.kind==="Build"&&q.type==="Road / causeway"||q.kind==="Diplomacy"&&["Passage","Access","Holding access","Permission"].includes(q.choice))&&availableFeat(p,"Master of Roads and Markets"))f="Master of Roads and Markets";
 if(f){consumeFeat(w,p,f);mode=mode==="Disadvantage"?"Normal":"Advantage"}
}
if(test&&mode!=="Advantage"&&q.autoOfficer&&p?.sheet){
 let b=p.sheet.build,ds=CharacterEngine.derived(b),names={"Build":["Investigation"],"Fortify / relieve siege":["Investigation"],"Occupy province":["Intimidation"],"Agitate":["Persuasion","Intimidation"],"Contest trade route":["Persuasion","Intimidation"],"Create trade route":["Persuasion"],"Diplomacy":["Persuasion","Deception"],"Espionage":["Investigation","Deception"],"Rule province":["Persuasion","History"],"Improve loyalty":["Persuasion","Insight"]}[q.kind]||[];
 let skillUsed=names.find(n=>ds.skill[n]===actionSkill(w,p,q)&&ds.profs.includes(n)),gift="";
 if(q.kind==="Occupy province"&&b.gifts.includes("Ominous presence"))gift="Ominous presence";
 else if(q.kind==="Ceremony / investiture"&&b.gifts.includes("Scion’s presence")&&ds.skill.Persuasion===actionSkill(w,p,q))gift="Scion’s presence";
 else if(skillUsed&&b.gifts.includes("Many-skilled"))gift="Many-skilled";
 if(gift&&!(p.sheet.runtime.spent[gift]||0)){consumeFeat(w,p,gift);mode=mode==="Disadvantage"?"Normal":"Advantage"}
}
return {gb,mode}
}
function realmReroll(w,d,q,result,mod,dc,rng){let p=featActor(w,d,q);if(!result.ok&&["Agitate","Diplomacy"].includes(q.kind)&&availableFeat(p,"Rí’s Voice")){consumeFeat(w,p,"Rí’s Voice");let r=D.check(mod,dc,"Normal",rng);r.text=result.text+"; Rí’s Voice reroll: "+r.text;return r}return result}
function warCaptain(w,b,u){let p=all(w).find(p=>p.name===u.commander);if(!active(p)||p.courtDeparted||!p.sheet||p.domain!==u.owner||!CharacterEngine.featList(p.sheet.build).includes("War-captain"))return false;b.captainUsed??=[];if(b.captainUsed.includes(p.id))return false;b.captainUsed.push(p.id);D.report(w,p.name+" · War-captain supports "+u.name);return true}

function bindOrder(w,q){let d=D.domain(w,q.owner);if(!d?.regentPerson)return;let eligible=officers(w,d,q);if(q.officer==="auto"){q.autoOfficer=true;q.officer=choose(w,d,q)?.id||"";}if(q.officer) {if(!eligible.some(p=>p.id===q.officer))fail("The named officer is unavailable or ineligible.");} else if(!active(person(w,d.regentPerson))){if(q.slot==="Court"&&eligible.length)q.officer=choose(w,d,q).id;else fail("Regency vacant: appoint a recognised successor before this action.");}if(q.slot==="Standard"&&!active(person(w,d.regentPerson)))fail("Standard action requires an active regent.");if((D.characterKinds.includes(q.kind)||q.kind==="Cast realm ritual"||q.kind==="Ceremony / investiture")&&q.officer&&q.officer!==d.regentPerson)fail("This action requires the regent personally.");if(q.kind==="Cast realm ritual"||D.characterKinds.includes(q.kind)||q.kind==="Ceremony / investiture")q.actor=d.regentPerson}
function checkOrder(w,q){let d=D.domain(w,q.owner);if(!d?.regentPerson)return;if(q.actor&&q.actor!==d.regentPerson)fail("The original regent no longer holds office.");if(q.officer&&!officers(w,d,q).some(p=>p.id===q.officer))fail("Named officer no longer available.");if(!active(person(w,d.regentPerson))&&(!q.officer||q.slot!=="Court"||!D.courtKinds.includes(q.kind)))fail("Regency vacant; no eligible court officer.")}
function modifier(w,d,q){if(!d.regentPerson)return q.mod||0;let k=skill(w,q),p=person(w,q.officer);if(q.kind==="Research realm ritual"&&!p)p=person(w,q.actor||d.regentPerson);let m=p?.sheet?actionSkill(w,p,q):q.kind==="Research realm ritual"?d.caster.skill:p?p.skills[k]??q.mod??0:q.mod||0;let f=factions(w,d).filter(f=>f.interest===k&&active(person(w,f.leader)));if(f.some(f=>f.loyalty<=1))m--;else if(f.some(f=>f.loyalty===4))m++;if(q.kind==="Diplomacy"&&q.other){let ties=w.personalTies.filter(t=>{let a=person(w,t.a),b=person(w,t.b);return active(a)&&active(b)&&[a.domain,b.domain].includes(d.id)&&[a.domain,b.domain].includes(q.other)&&a.domain!==b.domain});let contact=Reputation.domainContact(w,d,q),actor=p||person(w,d.regentPerson);if(!w.personalRS?.some(r=>r.from===contact?.id&&r.to===actor?.id))m+=clamp(ties.reduce((s,t)=>s+t.bonus,0),-1,1)}return m+clamp(Reputation.domainMods(w,d,q).reduce((sum,r)=>sum+r.value,0),-3,3)}
function score(w,d,q){let k=skill(w,q);return (typeof NPCProfiles!=="undefined"?NPCProfiles.policy(w,d,q):0)+factions(w,d).filter(f=>f.loyalty<=2&&f.pressure>=1&&f.interest===k).reduce((s,f)=>s+Math.min(2,f.pressure),0)+(q.kind==="Improve loyalty"&&factions(w,d).some(f=>f.loyalty<=1)?3:0)}
function afterAction(w,d,q,p,result){if(!d.regentPerson)return;sync(w);Reputation.domainComplete(w,d,q,p,result);if(!result.ok)return;
if(q.kind==="Improve loyalty"&&p&&(p.loyalty[d.id]??0)>=2)for(let r of (w.politicalCrises||[]).filter(r=>r.owner===d.id&&r.province===p.id&&r.type==="Rebellion"&&openCrisis(r)))resolveCrisis(w,r,"Major success","The court resolved the local grievances through a lawful domain action.");
if(typeof DomainNPC!=="undefined"){let other=q.other|| (q.kind==="Contest holding"?D.get(w.holdings,q.holding)?.owner:q.kind==="Create trade route"?D.get(w.holdings,q.secondHolding)?.owner:null);if(other&&other!==d.id&&D.domain(w,other)){let delta=q.kind==="Contest holding"?-1:q.kind==="Create trade route"||q.kind==="Diplomacy"&&["Alliance","Peace","Passage"].includes(q.choice)?1:0;if(delta){DomainNPC.shiftRS(w,other,d.id,delta,q.kind+" resolved");if(delta>0)DomainNPC.shiftRS(w,d.id,other,delta,q.kind+" resolved");}}}
for(let f of factions(w,d)){if(q.kind==="Improve loyalty"&&p?.owner===d.id&&f.base===p.id){f.loyalty=clamp(f.loyalty+1,0,4);f.pressure=Math.max(0,f.pressure-1)}if(q.kind==="Decree"&&p?.id===f.base&&f.interest==="Guild"){if(q.choice==="Heavy"){f.loyalty=Math.max(0,f.loyalty-1);f.pressure=clamp(f.pressure+1,0,4)}else if(q.choice==="Light")f.loyalty=Math.min(4,f.loyalty+1)}}}
function seasonal(w){if(!w.politicsEdition)return;for(let p of all(w))if(p.sheet)CharacterEngine.resetSeason(p.sheet);for(let f of w.factions){let d=D.domain(w,f.domain),p=D.province(w,f.base);if(d.arrears>0||p?.occupier&&p.occupier!==d.id||!active(person(w,f.leader))){f.pressure=clamp(f.pressure+1,0,4);f.loyalty=Math.max(0,f.loyalty-1)}else if(f.loyalty>=3)f.pressure=Math.max(0,f.pressure-1);if(f.pressure>=3||f.loyalty<=1)note(w,d.name+" · "+f.name+" demands attention: "+f.goal+". (Loyalty "+f.loyalty+", pressure "+f.pressure+")")}}
function appoint(w,did,hid,pid){let d=D.domain(w,did),h=D.get(w.holdings,hid),p=person(w,pid);if(!h||h.owner!==did||p?.domain!==did||!active(p)||p.independent||p.courtDeparted)fail("Choose an active eligible person of the charter's domain.");h.holder=p.id;note(w,p.name+" personally holds the "+h.type+" charter at "+h.province+" for "+d.name+".")}
function appointOffice(w,did,type,pid){let d=D.domain(w,did),p=person(w,pid);if(!d?.regentPerson||!domainSkills.includes(type)||!adult(p)||p.domain!==did||p.independent||p.courtDeparted)fail("Select an eligible court officer.");(d.offices??={})[type]=pid;note(w,p.name+" appointed "+type+" officer of "+d.name+". Existing personal charters remain with their holders until reassigned.");if(typeof CourtPersonnel!=="undefined")CourtPersonnel.appointment(w,d,p)}
function officeTitle(d,k){let titles=d.playerOffice==="Voice"?{Law:"Charter clerk",Guild:"Chief factor",Temple:"Guild chaplain",Source:"Lore keeper",War:"Caravan captain",Diplomacy:"Trade envoy"}:d.playerOffice==="Sacred Flame"?{Law:"Sanctuary brehon",Guild:"Provisioner",Temple:"Ritual keeper",Source:"Grove warden",War:"Sanctuary guard",Diplomacy:"Sacred envoy"}:{Law:"Brehon",Guild:"Steward",Temple:"Shrine keeper",Source:"Lore keeper",War:"War-captain",Diplomacy:"Fili / envoy"};return titles[k]||k}
function appointLieutenant(w,did,pid){let d=D.domain(w,did),p=person(w,pid);if(!d?.regentPerson)fail("Select an established domain.");if(!pid){delete d.lieutenant;note(w,d.name+" releases its lieutenant appointment.");return}if(!active(p)||p.domain!==did||p.independent||p.courtDeparted||p.id===d.regentPerson)fail("Choose a willing, active member of the domain other than its regent.");d.lieutenant=p.id;note(w,p.name+" appointed lieutenant of "+d.name+". No additional action slot is created.");if(typeof CourtPersonnel!=="undefined")CourtPersonnel.appointment(w,d,p)}
function recruitCourt(w,did,name,specialty,{free=false,origin="inherited retinue"}={}){let d=D.domain(w,did);name=String(name||"").trim();if(!d?.regentPerson||!name||name.length>80||all(w).some(p=>p.name.toLowerCase()===name.toLowerCase())||!domainSkills.includes(specialty))fail("Choose a distinct name and domain specialty.");if(!free)D.pay(d,2);let secondary={Law:"Diplomacy",Guild:"Law",Temple:"Diplomacy",Source:"Temple",War:"Law",Diplomacy:"Guild"}[specialty],skills=Object.fromEntries(domainSkills.map(k=>[k,k===specialty?4:k===secondary?2:1]));let p=make(w,d,"retainer-"+D.id(w,"p"),name,{role:"retainer",skills,specialty,objective:"Serve the charter as "+officeTitle(d,specialty).toLowerCase()+"; seek recognition for faithful service."});note(w,name+" joins "+d.name+" as a "+specialty+" specialist"+(free?" ("+origin+").":" (2 GB recruitment expense)."));return p}
function setStatus(w,pid,status){let p=person(w,pid);if(!p||!["Active","Imprisoned","Missing","Dead","Defected"].includes(status)||p.status==="Dead"&&status!=="Dead")fail("Invalid status or deceased person.");if(p.status===status)return;p.status=status;if(status==="Dead")p.deathTick=w.tick;if(p.monsterState&&status==="Dead")p.monsterState.hp=0;if(p.sheet){p.sheet.runtime.status=status;if(status==="Dead")p.sheet.runtime.hp=0;}note(w,p.name+" is "+status.toLowerCase()+".");if(status!=="Active"){let d=D.domain(w,p.domain);if(d.regentPerson===p.id)note(w,d.name+" requires succession or restored regency; existing units retain their orders.");for(let r of w.relics||[])if(r.custodian===p.name&&r.attuned){r.attuned=false;r.unit="";r.history.push({tick:w.tick,text:"Bearer unavailable; recover or reassign by DM."})}}}
function succeed(w,did,pid){let d=D.domain(w,did),p=person(w,pid),old=person(w,d?.regentPerson);if(!d||!old||!adult(p)||p.domain!==did||p===old||p.independent||p.courtDeparted)fail("Choose a living, eligible candidate of this realm.");if(pid!==d.heirPerson&&!p.claim)fail("Designate a lawful or disputed candidate before recognition.");old.ritualRecord={known:d.known,research:d.research,ritualChannels:d.ritualChannels||{},researchChannels:d.researchChannels||{},caster:d.caster};d.regentPerson=p.id;d.successionTick=w.tick;if(d.lieutenant===p.id)delete d.lieutenant;d.regent=p.name;d.blood=p.blood;d.lineage=p.lineage;d.regentClass=p.class||"";d.regentLevel=p.level||0;d.faith=p.faith;d.corruption=p.corruption||0;d.rp=Math.min(d.rp,3*d.blood);d.cha=p.class==="Bard"?3:2;let pb=2+Math.floor((Math.max(1,p.level)-1)/4),c=["Druid","Bard","Cleric","Wizard","Sorcerer"].includes(p.class)?p.class:"None";let rec=p.ritualRecord||{};d.caster=rec.caster||{class:c,level:p.level||1,mod:2,pb,skill:pb+2};d.known=rec.known||[];d.research=rec.research||{};d.ritualChannels=rec.ritualChannels||{};d.researchChannels=rec.researchChannels||{};if(d.npc)d.npc.skill=p.skills.Diplomacy||2;d.heirPerson="";if(p.sheet&&typeof CharacterEngine!=="undefined")CharacterEngine.applyNPC(w,p,p.sheet);if(typeof DomainNPC!=="undefined"&&!d.playerOffice)DomainNPC.successionPolicy(w,d,p);
for(let q of w.queue.filter(q=>q.owner===did&&q.slot==="Standard"))if(q.prepaid)note(w,"Prepaid ritual abandoned by succession; costs retained.");let removed=w.queue.filter(q=>q.owner===did&&(q.slot==="Standard"||q.actor===old.id));w.queue=w.queue.filter(q=>!removed.includes(q));for(let n of w.npcPlans||[])if(n.owner===did&&(n.status==="Pending"||removed.some(q=>q.id===n.order)))n.status="Superseded by succession";
for(let h of w.holdings.filter(h=>h.owner===did&&h.holder===old.id))h.holder=p.id;for(let v of w.provinces.filter(v=>v.owner===did&&v.governor===old.id))v.governor=p.id;note(w,p.name+" recognised as regent of "+d.name+"; prior regent "+old.name+". RP capped by personal bloodline. Designate the next successor.");}
function designation(w,did,pid,claim){let d=D.domain(w,did),p=person(w,pid);if(!d||!adult(p)||p.domain!==did||pid===d.regentPerson||p.independent||p.courtDeparted)fail("Choose an active candidate other than the regent.");p.claim=claim||"Designated candidate";d.heirPerson=pid;note(w,p.name+" designated successor of "+d.name+" ("+p.claim+").")}
// Annual dynasty and monthly political threat ledger. Fictional campaign probabilities.
const pcHolder=(w,p)=>w.domains.some(d=>d.playerOffice&&d.regentPerson===p.id);
const ageOf=p=>p?.sheet?.build.age??p?.age??(p?.role==="heir"?26:p?.role==="consort"?36:42);
const adult=p=>active(p)&&ageOf(p)>=18;
const mortalNPC=p=>p&&!p.monsterState&&(typeof CharacterEngine==="undefined"||CharacterEngine.mortal(p));
const crises=w=>w.politicalCrises||(w.politicalCrises=[]), reviews=w=>w.mortalityReviews||(w.mortalityReviews=[]);
const openCrisis=r=>!!r&&["Open","Escalated","Review"].includes(r.status);
function createCrisis(w,{type,owner,person:pid="",attacker="",province="",holding="",source="",reason="",due=3,publicText=""}){
 if(!["Assassination","Bloodtheft","Rebellion","Charter dispute","Succession"].includes(type)||!D.domain(w,owner))fail("Invalid political crisis.");
 if(type==="Charter dispute"&&!holding)holding=w.holdings.find(h=>h.owner===owner&&h.province===province&&h.type!=="Source")?.id||"";
 let old=crises(w).find(r=>openCrisis(r)&&r.type===type&&r.owner===owner&&r.person===pid&&r.province===province&&(type==="Rebellion"||r.holding===holding));if(old)return old;
 let r={id:D.id(w,"crisis"),type,owner,person:pid,attacker,province,holding,source,reason,publicText,status:"Open",created:w.tick,due:w.tick+4*Math.max(1,due),escalations:0};crises(w).push(r);note(w,D.domain(w,owner).name+" · "+type+" — "+reason);return r
}
function mortalityReview(w,p,cause){if(reviews(w).some(r=>r.person===p.id&&r.status==="Pending"))return;reviews(w).push({id:D.id(w,"mort"),person:p.id,tick:w.tick,cause,status:"Pending"});note(w,p.name+" · mortality review required ("+cause+").")}
function confirmMortality(w,id,death,reason){let r=reviews(w).find(r=>r.id===id),p=person(w,r?.person);if(!r||r.status!=="Pending"||!p||pcHolder(w,p)||!reason?.trim())fail("Select a pending NPC review and record a ruling.");r.status=death?"Confirmed":"Deferred";r.note=reason;if(death&&p.status!=="Dead")setStatus(w,p.id,"Dead");note(w,p.name+" · "+r.status+" mortality review — "+reason)}
function annual(w,rng,protectedNPC=()=>false){
 if(!w.politicsEdition||w.dynastyYear===w.season)return;w.dynastyYear=w.season;
 for(let p of [...all(w)]){if(p.status==="Dead"||!mortalNPC(p))continue;let age=Math.min(110,ageOf(p)+1);if(p.sheet)p.sheet.build.age=age;else p.age=age;if(pcHolder(w,p)||!active(p)||reviews(w).some(r=>r.person===p.id&&r.status==="Pending"))continue;
  let threshold=age<18?1:age<40?1:age<50?4:age<60?8:age<70?20:age<80?40:age<90?80:140;
  // Two d20s give 400 evenly spaced outcomes without perturbing the domain action die convention.
  if((rng()-1)*20+rng()>threshold)continue;
  if(protectedNPC(p))mortalityReview(w,p,"Age-related mortality at "+age);else setStatus(w,p.id,"Dead");
 }
 // A recorded NPC-only consort household can welcome a dynastic child. No player family outcome is imposed.
 for(let t of (w.personalTies||[]).slice()){if(!/consort|marri/i.test(t.type))continue;let a=person(w,t.a),b=person(w,t.b);if(!adult(a)||!adult(b)||!mortalNPC(a)||!mortalNPC(b)||pcHolder(w,a)||pcHolder(w,b)||Math.min(ageOf(a),ageOf(b))>45||Math.max(ageOf(a),ageOf(b))>65)continue;
  let children=all(w).filter(p=>p.parents?.includes(a.id)&&p.parents.includes(b.id));if(children.length>=3||children.some(p=>ageOf(p)<3)||rng()>2)continue;
  let home=[a,b].find(p=>D.domain(w,p.domain)?.regentPerson===p.id)||a,d=D.domain(w,home.domain),strong=a.blood>=b.blood?a:b,child=make(w,d,"child-"+D.id(w,"p"),"Child of "+home.name+" (Year "+(Math.floor(w.season/4)+1)+")",{role:"heir",age:0,birthTick:w.tick,parents:[a.id,b.id],blood:Math.ceil(strong.blood/2),lineage:strong.blood?strong.lineage:"",class:"",level:0,claim:"Dynastic child",objective:"Grow into the household's obligations."});
  for(let parent of [a,b])w.personalTies.push({a:parent.id,b:child.id,type:"Parent and child",note:"Recorded household birth",bonus:1});
  note(w,d.name+" · "+child.name+" joins the dynasty (Bloodline "+child.blood+").");
 }
}
function dynastyCandidates(w,d){let old=person(w,d.regentPerson);return people(w,d).filter(p=>adult(p)&&p!==old&&!p.independent&&!p.courtDeparted).filter(p=>p.id===d.heirPerson||p.claim||p.parents?.includes(old?.id)||nonHereditary.has(d.atlasCode)&&["temple","source","law","guild","heir"].includes(p.role)).sort((a,b)=>(b.id===d.heirPerson)-(a.id===d.heirPerson)||(b.parents?.includes(old?.id)?1:0)-(a.parents?.includes(old?.id)?1:0)||b.blood-a.blood||a.id.localeCompare(b.id))}
function settleCrisis(w,r,status,reason){r.status=status;r.resolved=w.tick;r.result=reason;note(w,D.domain(w,r.owner).name+" · "+r.type+" — "+status+" · "+reason)}
function recognise(w,d,p,reason){if(!dynastyCandidates(w,d).includes(p)||!reason?.trim()||pcHolder(w,person(w,d.regentPerson)))fail("Select an eligible adult NPC claimant and record recognition.");designation(w,d.id,p.id,p.claim||"Recognised candidate");succeed(w,d.id,p.id);for(let r of crises(w).filter(r=>r.owner===d.id&&r.type==="Succession"&&openCrisis(r)))settleCrisis(w,r,"Resolved",p.name+" recognised. "+reason)}
function successionMonth(w){
 for(let d of w.domains){if(d.playerOffice||!d.regentPerson)continue;let old=person(w,d.regentPerson);if(old?.status==="Dead"){
  let list=dynastyCandidates(w,d),designated=list.find(p=>p.id===d.heirPerson&&!/disputed|contested/i.test(p.claim||"")),children=list.filter(p=>p.parents?.includes(old.id));
  let heir=designated||(!nonHereditary.has(d.atlasCode)&&children.length===1?children[0]:null);
  if(heir)recognise(w,d,heir,"Clear designated or sole adult direct heir.");else createCrisis(w,{type:"Succession",owner:d.id,province:d.seat||"",person:old.id,due:3,reason:"Vacant regency; no unambiguous adult heir. Recognition requires a lawful assembly.",publicText:"The court faces an unresolved succession."});
 }
 // Replace deceased appointed holders without changing charter ownership.
 for(let [type,pid] of Object.entries(d.offices||{})){if(person(w,pid)?.status!=="Dead")continue;let role=type.toLowerCase(),next=people(w,d).filter(p=>adult(p)&&p.id!==d.regentPerson&&!p.independent&&!p.courtDeparted&&p.role===role).sort((a,b)=>(b.skills[type]||0)-(a.skills[type]||0))[0]|| (adult(person(w,d.regentPerson))?person(w,d.regentPerson):null);if(next){d.offices[type]=next.id;note(w,next.name+" assumes the vacant "+type+" office of "+d.name);}}
 for(let h of w.holdings.filter(h=>h.owner===d.id&&person(w,h.holder)?.status==="Dead")){let next=person(w,d.offices?.[h.type])||person(w,d.regentPerson);if(adult(next))h.holder=next.id;}
 }
}
function usurpBlood(w,recipient,victim,die,reason){let a=person(w,recipient),b=person(w,victim);if(!active(a)||!b||a===b||b.status!=="Dead"||b.bloodtheftClaimed||!a.blood||b.blood<=a.blood||!reason?.trim()||!Number.isInteger(die)||die<1||die>20)fail("Confirmed death of a stronger scion and a deliberate bloodtheft event are required.");let old=a.blood,change=a.lineage!==b.lineage&&die+(a.sheet?CharacterEngine.derived(a.sheet.build).saves.Wis:2)<15;let lineage=change?b.lineage:a.lineage;if(a.sheet){let E=CharacterEngine,draft=E.copy(a.sheet.build),tiers=draft.gifts.map(n=>E.giftOptions(draft).find(g=>g.name===n)?.tier);draft.blood=Math.min(20,old+1);draft.lineage=lineage;let options=E.giftOptions(draft),previous=draft.gifts.slice();draft.gifts=[];for(let [i,tier] of tiers.entries()){let g=options.find(g=>g.name===previous[i]&&g.tier===tier&&!draft.gifts.includes(g.name))||options.find(g=>g.tier===tier&&!draft.gifts.includes(g.name));if(g){draft.gifts.push(g.name);try{E.verifyBuild(draft,{npc:true})}catch{draft.gifts.pop()}}}E.applyNPC(w,a,E.initSheet(draft,a.sheet));}else{a.blood=Math.min(20,old+1);a.lineage=lineage;let d=D.domain(w,a.domain);if(d.regentPerson===a.id){d.blood=a.blood;d.lineage=lineage;}}
 b.bloodtheftClaimed=a.id;note(w,a.name+" · bloodtheft +1 Bloodline ("+old+" → "+a.blood+")"+(change?" · derivation changed to "+lineage:"")+" — "+reason);return a.blood
}
function resolveCrisis(w,r,grade,reason){if(!openCrisis(r)||!reason?.trim())fail("Select an active crisis and record the outcome.");let d=D.domain(w,r.owner),p=D.province(w,r.province),h=D.get(w.holdings,r.holding);
 if(grade==="Major success"){if(r.type==="Rebellion"&&p?.owner===d.id){p.loyalty[d.id]=Math.min(4,(p.loyalty[d.id]??2)+1);for(let f of factions(w,d).filter(f=>f.base===p.id))adjustFaction(w,f.id,Math.min(4,f.loyalty+1),Math.max(0,f.pressure-1));}if(h&&(r.suppressedByCrisis||r.type==="Charter dispute")&&h.owner===d.id)h.suppressed=false;settleCrisis(w,r,"Resolved",reason);}
 else if(grade==="Minor success"){r.due=w.tick+8;r.status="Open";r.result=reason;note(w,r.type+" · temporarily contained — "+reason)}
 else {r.due=w.tick;r.result=reason;note(w,r.type+" · response failed — "+reason)}
}
function monthCrises(w,rng,protectedNPC=()=>false){
 if(!w.politicsEdition||w.politicsMonth===w.season*3+w.month)return;w.politicsMonth=w.season*3+w.month;
 successionMonth(w);
 for(let r of crises(w).filter(r=>openCrisis(r)&&r.status!=="Review"&&r.due<=w.tick)){let d=D.domain(w,r.owner),p=D.province(w,r.province),target=person(w,r.person),attacker=person(w,r.attacker);if(r.type==="Succession"){r.due=w.tick+12;r.status="Escalated";continue}
  if(["Assassination","Bloodtheft"].includes(r.type)){if(!active(target)){settleCrisis(w,r,"Resolved","Target no longer available.");continue}if(pcHolder(w,target)||protectedNPC(target)||d.playerOffice){r.status="Review";note(w,r.type+" · GM must adjudicate the unresolved threat to "+target.name);continue}if(rng()<=4){setStatus(w,target.id,"Dead");if(r.type==="Bloodtheft"&&active(attacker)&&attacker.blood&&attacker.blood<target.blood&&!target.bloodtheftClaimed)usurpBlood(w,attacker.id,target.id,rng(),"Unopposed NPC plot resolved");settleCrisis(w,r,"Failed","The targeted NPC died; succession follows.")}else settleCrisis(w,r,"Resolved","Court agents foiled the plot.");continue}
  if(r.type==="Rebellion"&&p?.owner===d.id){p.loyalty[d.id]=Math.max(0,(p.loyalty[d.id]??2)-1);let h=w.holdings.find(h=>h.owner===d.id&&h.province===p.id&&h.type==="Law"&&!h.suppressed);if(h){h.suppressed=true;r.holding=h.id;r.suppressedByCrisis=true;}for(let f of factions(w,d).filter(f=>f.base===p.id))adjustFaction(w,f.id,Math.max(0,f.loyalty-1),Math.min(4,f.pressure+1));}
  if(r.type==="Charter dispute"){let h=D.get(w.holdings,r.holding);if(h&&h.owner===d.id&&!h.suppressed){h.suppressed=true;r.suppressedByCrisis=true;}}
  r.status="Escalated";r.escalations++;r.due=w.tick+12;note(w,d.name+" · "+r.type+" escalated; lawful ownership remains unchanged.");
 }
 successionMonth(w);
 // Build opportunities from live local discontent, contested holdings and hostile court relations; at most one new intrigue per season.
 for(let p of w.provinces){let d=D.domain(w,p.owner);if(!d||!d.regentPerson||!d.playerOffice&&d.npc?.mode==="Manual")continue;let l=p.loyalty[d.id]??2;if(l<=1&&factions(w,d).some(f=>f.base===p.id&&f.pressure>=3))createCrisis(w,{type:"Rebellion",owner:d.id,province:p.id,due:2,reason:"Low loyalty and organised faction pressure threaten the ruler's authority.",publicText:"Local households are organising resistance to the ruling charter."});}
 for(let h of w.holdings.filter(h=>h.suppressed&&h.rank>0)){let d=D.domain(w,h.owner);if(d?.playerOffice)createCrisis(w,{type:"Charter dispute",owner:d.id,province:h.province,holding:h.id,due:3,reason:"A rival has suppressed the legal charter.",publicText:"The charter has lost practical authority.",});}
 if(w.intrigueSeason!==w.season&&w.month===0){w.intrigueSeason=w.season;let candidates=w.domains.filter(d=>d.regentPerson&&!d.playerOffice&&d.npc?.mode!=="Manual"&&active(person(w,d.regentPerson))).flatMap(d=>w.domains.filter(t=>t!==d&&active(person(w,t.regentPerson))&&(!t.playerOffice||DomainNPC.playerBudget(w,d,w.season*3+w.month))&&DomainNPC.relationship(w,d.id,t.id)<=-3&&w.provinces.some(p=>p.owner===d.id&&w.edges.some(e=>[e.a,e.b].includes(p.id)&&D.province(w,e.a===p.id?e.b:e.a)?.owner===t.id))).map(t=>[d,t]));if(candidates.length&&rng()<=5){let [a,b]=candidates[(rng()-1)%candidates.length],actor=person(w,a.regentPerson),victim=person(w,b.regentPerson),type=actor.blood&&actor.blood<victim.blood&&["Mystic","Opportunist"].includes(a.npc.personality)?"Bloodtheft":"Assassination";createCrisis(w,{type,owner:b.id,person:victim.id,attacker:actor.id,province:b.seat||"",due:3,reason:"A hostile court's clandestine threat has surfaced.",publicText:"A credible rumour of danger to a blooded court has reached the household."});}}
}
function validateDynasty(w){return (!w.politicalCrises||Array.isArray(w.politicalCrises)&&new Set(w.politicalCrises.map(r=>r.id)).size===w.politicalCrises.length&&w.politicalCrises.every(r=>D.domain(w,r.owner)&&(!r.person||person(w,r.person))&&(!r.attacker||person(w,r.attacker))&&(!r.province||D.province(w,r.province))&&["Open","Escalated","Review","Resolved","Failed"].includes(r.status)&&Number.isInteger(r.due)))&&(!w.mortalityReviews||Array.isArray(w.mortalityReviews)&&w.mortalityReviews.every(r=>person(w,r.person)&&["Pending","Confirmed","Deferred"].includes(r.status)))}
function adjustFaction(w,id,loyalty,pressure){let f=D.get(w.factions,id);if(!f||!Number.isInteger(loyalty)||loyalty<0||loyalty>4||!Number.isInteger(pressure)||pressure<0||pressure>4)fail("Faction ratings must be 0–4.");f.loyalty=loyalty;f.pressure=pressure;note(w,f.name+" · loyalty "+loyalty+", pressure "+pressure+".")}
return {install,sync,validate,ageOf,adult,annual,confirmMortality,reviews,crises,openCrisis,createCrisis,resolveCrisis,monthCrises,successionMonth,dynastyCandidates,recognise,usurpBlood,person,people,factions,active,roleNames,domainSkills,officeTitle,appointLieutenant,recruitCourt,skill,officers,choose,bindOrder,checkOrder,modifier,score,actionSkill,realmFeat,realmReroll,warCaptain,afterAction,seasonal,appoint,appointOffice,setStatus,succeed,designation,adjustFaction};
})();

// Personal reputation is distinct from court RS, faction loyalty and formal claims.
// All callers use the political person record, including linked player characters.
const Reputation=(()=>{
const D=DomainEngine,P=Politics,clamp=n=>Math.max(-5,Math.min(5,n));
const labels={honour:"Honour",popularity:"Popularity"};
const score=(p,k)=>clamp(Number(p?.reputation?.[k])||0);
const band=n=>Math.abs(n)<2?0:Math.sign(n)*(Math.abs(n)>=4?2:1);
const mod=(p,k)=>band(score(p,k));
function change(w,p,k,delta,reason,{key=""}={}){
 if(!P.active(p)||!Object.hasOwn(labels,k)||!Number.isInteger(delta)||!delta||!reason?.trim())return null;
 let history=w.reputationHistory??=[];
 if(key&&history.some(x=>x.key===key&&x.person===p.id&&x.kind===k))return null;
 let before=score(p,k),after=clamp(before+delta);
 p.reputation??={honour:0,popularity:0};p.reputation[k]=after;
 let row={person:p.id,kind:k,before,after,delta:after-before,reason,tick:w.tick,key};
 history.unshift(row);if(after!==before)D.report(w,p.name+" · "+labels[k]+" "+before+" → "+after+" · "+reason);
 return row;
}
function rsChange(w,contact,actor,delta,reason){
 if(!P.active(contact)||!P.active(actor)||contact.id===actor.id||!delta)return null;
 let before=DomainNPC.personalRS(w,contact.id,actor.id),after=clamp(before+delta);
 if(before===after)return null;
 DomainNPC.setPersonalRS(w,contact.id,actor.id,after,reason);
 return {person:contact.id,target:actor.id,kind:"rs",before,after,delta:after-before,reason,tick:w.tick};
}
const group=(s)=>new Set(s.split(/\s+/).filter(Boolean));
// Reviewed public hearings, civic protection, adjudication and pledges. Private
// inquiries, technical research, consent-only votes and tactical beats earn no
// standing by themselves. Existing banquet/contest awards remain authoritative.
const honour=group("s101-objection s105-fair-fraud s105-mark s106-terms s106 s105 s108 s112 s113 s118 s119 s124 s202 s205 s207 s213 s217 s218 s219 s224 s301 s302 s305 s307 s310 s313 s319 s322 s323 s324 s401 s402 s404 s405 s408 s413 s414 s422 s423 s424 s501 s504 s505 s507 s510 s513 s517 s522 s523");
const popularity=group("s105-fair-access s106-feud s106-sanctuary s110 s115 s203 s214 s320 s417 s508 s521");
const publicChoices=group("s107 s114 s116 s122 s123 s201 s206 s208 s212 s220 s220-p2 s223 s303 s309 s316 s407 s416 s502 s514 s516 s519 s524");
const direct=group("s101-objection s105 s117 s118 s119 s120 s122 s202 s203 s204 s205 s206 s207 s208 s210 s212 s213 s214 s216 s217 s218 s219 s220 s220-p2 s222 s223 s224 s302 s303 s305 s306 s309 s310 s312 s312-p2 s313 s315 s318 s319 s320 s321 s321-p2 s321-p3 s403 s404 s405 s406 s406-p2 s408 s409 s410 s412 s413 s414 s415 s417 s418 s418-p2 s421 s504 s505 s508 s510 s513 s517 s519 s524");
const ratify=s=>/^s50[369](?:-p\d+)?$|^s512(?:-p\d+)?$/.test(s.id);
function category(s){return honour.has(s.id)?"honour":popularity.has(s.id)?"popularity":publicChoices.has(s.id)||ratify(s)||direct.has(s.id)?"honour": s.ballBeat?.kind==="talk"?"honour":s.id==="s105-fair-trade"?"honour":s.tailtiu?.guest&&s.id!=="s105-family"?"popularity":null}
function contact(w,s,r){
 if(s.id==="s105-family")return null;if(s.ratification){let ruler=P.person(w,w.domains.find(d=>d.atlasCode===s.ratification)?.regentPerson);return P.active(ruler)?ruler:null;}
 if(s.id==="s105-fair-trade"&&r?.commercePlan?.merchant)return P.active(P.person(w,r.commercePlan.merchant))?P.person(w,r.commercePlan.merchant):null;let name=s.ballBeat?.guest||s.tailtiu?.guest||(direct.has(s.id)||ratify(s)?s.npcs?.[0]:null);
 if(!name||r?.unavailableCast?.includes(name))return null;
 return w.people?.find(p=>(p.id===name||p.name===name)&&P.active(p))||null;
}
function sceneMods(w,s,r,p,skill){
 let k=s.ballBeat?.kind==="performance"?(["History","Religion","Athletics"].includes(skill)?"honour":"popularity"):category(s),n=contact(w,s,r),out=[];
 // Insight observes a person: existing affinity is not evidence of a secret.
 if(!P.active(p)||s.challenge.kind!=="check"||!k||(!["Persuasion","Deception","Intimidation","Performance","History","Religion"].includes(skill)))return out;
 if(!["s101-ball-fine","s101-ball-donnchad","s101-ball-coast","s105-friends","s105-fair-friends"].includes(s.id)&&s.npcs?.some(name=>w.people?.some(n=>P.active(n)&&(n.id===name||n.name===name)&&!r?.unavailableCast?.includes(name)))){let value=mod(p,k);if(value)out.push({label:labels[k]+" · known audience",value});}
 if(n&&n.id!==p.id&&["Persuasion","Deception","Intimidation","Performance"].includes(skill)){let value=band(DomainNPC.personalRS(w,n.id,p.id));if(value)out.push({label:"Personal RS · "+n.name,value});}
 return out;
}
const gradeOf=o=>o.when&&o.when!=="any"?o.when:o.id.replace(/^graded-/,"");
function forecast(s,o){
 let g=gradeOf(o),k=honour.has(s.id)?"honour":popularity.has(s.id)?"popularity":null,parts=[];
 if(s.id==="s101"||s.id==="s101-voice"||s.id==="s101-flame"){if(g==="strong")parts.push("Honour +1 for the sworn public oath.");}
 else if(s.id==="s101-p2"){if(g==="open"||g==="refuse")parts.push("Popularity "+(g==="open"?"+1":"−1")+" for the announced fair policy.");}
 else if(s.id==="s103-price"&&g==="strong")parts.push("Honour +1 for actual witness protection; secret harm is not public reputation.");
 else if(s.id==="s103-closure"&&(g==="strong"||s.witnessRevision&&g==="weak"))parts.push("All three invested heroes: Honour +1.");
 else if(s.id==="s105-levy"){if(g==="strong")parts.push("Honour +1 for a fair hearing.");else if(g==="failure")parts.push("Popularity −1 for public censure.");}
 else if(s.id==="s105-fair-access")parts.push("Popularity −1 for Voice-first allocation; +1 for a successful open allocation; otherwise a major failure can cost −1.");
 else if(s.id==="s105-insult"){if(g==="strong"||g==="failure")parts.push("Honour "+(g==="strong"?"+1":"−1")+" for the response to the public insult.");}
 else if(s.id==="s106-levy"){if(g==="strong"||g==="relief")parts.push("Honour +1"+(g==="relief"?", Popularity +1 for proven hardship remission.":"."));}
 else if(k){let d=g==="strong"?(s.challenge.kind==="battle"?"+1":"+2"):g==="success"?"+1":g==="major-failure"?"−1":"";if(d)parts.push(labels[k]+" "+d+" for the public outcome.");}
 else if(publicChoices.has(s.id)&&g==="strong")parts.push((s.id==="s123"?"Popularity":"Honour")+" +1 for the actual public undertaking.");
 if(!s.ballBeat&&!s.tailtiu&&!s.warBeat&&!s.saga&&s.id!=="s101-objection"&&s.id!=="s101-p2"&&(direct.has(s.id)||ratify(s))){let d=g==="strong"?"+2":g==="success"?"+1":s.challenge.kind==="check"&&g==="major-failure"?"−2":s.challenge.kind==="check"&&g==="failure"?"−1":"";if(d)parts.push("Personal RS "+d+" from "+(s.ratification?"the current recognised regent":s.npcs?.[0]||"the named counterpart")+" toward the acting hero, only if present.");}
 return parts.join(" ");
}
function sceneComplete(c,w,st,s,r,o){
 if(c.manuscript.id!=="crowns-of-eire"||r.reputationChanges)return;
 let p=P.person(w,st.characters[r.actor]?.officePerson),g=gradeOf(o),rows=[],reason=s.title+" · "+o.label;
 const gain=(who,k,delta)=>{let x=change(w,who,k,delta,reason,{key:"scene:"+s.id});if(x)rows.push(x)};
 let positive=["strong","success"].includes(g),negative=g==="major-failure";
 if(s.id==="s101"||s.id==="s101-voice"||s.id==="s101-flame"){if(g==="strong")gain(p,"honour",1);}
 else if(s.id==="s101-p2"){if(g==="open")gain(p,"popularity",1);else if(g==="refuse")gain(p,"popularity",-1);}
 else if(s.id==="s103-price"){if(g==="strong")gain(p,"honour",1); /* secret killings do not create public reputation */}
 else if(s.id==="s103-closure"){if(g==="strong"||s.witnessRevision&&g==="weak")for(let pc of st.characters)gain(P.person(w,pc.officePerson),"honour",1);}
 else if(s.id==="s105-levy"){if(g==="strong")gain(p,"honour",1);else if(g==="failure")gain(p,"popularity",-1);}
 else if(s.id==="s105-fair-access"){let policy=r.fairAllocation?.policy;if(policy==="priority")gain(p,"popularity",-1);else if(positive&&policy==="open")gain(p,"popularity",1);else if(negative)gain(p,"popularity",-1);}
 else if(s.id==="s105-insult"){if(g==="strong")gain(p,"honour",1);else if(g==="failure")gain(p,"honour",-1);}
 else if(s.id==="s106-levy"){if(g==="strong"||g==="relief")gain(p,"honour",1);if(g==="relief")gain(p,"popularity",1);}
 else if(honour.has(s.id)||popularity.has(s.id)){let k=honour.has(s.id)?"honour":"popularity";if(positive)gain(p,k,s.challenge.kind==="battle"?1:g==="strong"?2:1);else if(negative)gain(p,k,-1);}
 else if(publicChoices.has(s.id)&&g==="strong")gain(p,s.id==="s123"?"popularity":"honour",1);
 // The existing ChapterOne, war and saga handlers own their personal RS shifts.
 if(!s.ballBeat&&!s.tailtiu&&!s.warBeat&&!s.saga&&s.id!=="s101-objection"&&s.id!=="s101-p2"&&(direct.has(s.id)||ratify(s))){
  let n=contact(w,s,r),delta=positive?(g==="strong"?2:1):negative?-2:g==="failure"&&s.challenge.kind==="check"?-1:0;
  // Refusal to accept a proposal or personal bond is not an offence.
  if(s.challenge.kind==="choice"&&g!=="strong")delta=0;
  let x=rsChange(w,n,p,delta,reason);if(x)rows.push(x);
 }
 r.reputationChanges=rows;
}
function domainContact(w,d,q){
 let route=q.kind==="Create trade route"?D.get(w.routes,q.target):q.kind==="Contest trade route"?D.get(w.routes,q.target):null,tradeOwner=(route?.owners||[D.get(w.holdings,q.holding)?.owner,D.get(w.holdings,q.secondHolding)?.owner]).find(x=>x&&x!==d.id);let other=D.domain(w,q.other)|| (q.kind==="Contest holding"?D.domain(w,D.get(w.holdings,q.holding)?.owner):["Create trade route","Contest trade route"].includes(q.kind)?D.domain(w,tradeOwner):null);
 return other&&other.id!==d.id?P.person(w,other.regentPerson):null;
}
function domainKind(q){if(q.kind==="Seasonal petition"&&q.reputationAudience)return q.reputationAudience;if(["Improve loyalty","Agitate"].includes(q.kind))return "popularity";if(q.kind==="Diplomacy"&&q.choice!=="Cancel supply"||q.kind==="Ceremony / investiture"||q.kind==="Create trade route")return "honour";return null}
function domainMods(w,d,q){
 let p=P.person(w,q.officer)||P.person(w,d.regentPerson),k=domainKind(q),n=domainContact(w,d,q),out=[];
 if(k&&P.active(p)){let value=mod(p,k);if(value)out.push({label:labels[k],value});}
 // Only explicit directional RS supersedes an already counted dynastic tie.
 if(n&&p&&["Diplomacy","Create trade route","Ceremony / investiture"].includes(q.kind)&&w.personalRS?.some(r=>r.from===n.id&&r.to===p.id)){
 let value=band(DomainNPC.personalRS(w,n.id,p.id));if(value)out.push({label:"Personal RS · "+n.name,value});
 }
 return out;
}
function domainComplete(w,d,q,province,result){
 let p=P.person(w,q.officer)||P.person(w,d.regentPerson),n=domainContact(w,d,q),k=domainKind(q),delta=0;
 if(!P.active(p))return;
 let reason=q.kind+(q.choice?" · "+q.choice:""),key="domain:"+w.season+":"+q.kind;
 if(result.ok){
  if(q.kind==="Decree"&&["Heavy","Light"].includes(q.choice)){k="popularity";delta=q.choice==="Light"?1:-1;}
  else if(q.kind==="Improve loyalty"||q.kind==="Ceremony / investiture")delta=1;else if(q.kind==="Rule province"&&result.total-result.dc>=5){k="popularity";delta=1;}
  else if(q.kind==="Diplomacy"&&["Peace","Alliance","Passage"].includes(q.choice))delta=1;
  if(delta)change(w,p,k,delta,reason,{key});
  if(q.kind==="Contest holding"||q.kind==="Contest trade route"||q.kind==="Occupy province"||q.kind==="Agitate"&&q.choice==="Decrease"){
   n=n||P.person(w,D.domain(w,province?.owner)?.regentPerson);rsChange(w,n,p,-1,reason);
  }else if(n&&["Diplomacy","Create trade route","Ceremony / investiture","Finance"].includes(q.kind)&&q.choice!=="Cancel supply")rsChange(w,n,p,1,reason);
 }else if(k&&Number.isFinite(result.total)&&result.total-result.dc<=-10){
  if(q.kind==="Improve loyalty")change(w,p,"popularity",-1,reason,{key});
  if(q.kind==="Diplomacy")rsChange(w,n,p,-1,reason);
 }
}
function validate(w){return (w.people||[]).every(p=>!p.reputation||["honour","popularity"].every(k=>p.reputation[k]===undefined||Number.isInteger(p.reputation[k])&&Math.abs(p.reputation[k])<=5))&&(!w.reputationHistory||Array.isArray(w.reputationHistory)&&w.reputationHistory.every(r=>P.person(w,r.person)&&Object.hasOwn(labels,r.kind)&&Number.isInteger(r.before)&&Number.isInteger(r.after)&&Math.abs(r.before)<=5&&Math.abs(r.after)<=5&&r.delta===r.after-r.before&&typeof r.reason==="string"));}
return {labels,score,band,mod,change,rsChange,category,contact,sceneMods,sceneComplete,forecast,domainKind,domainContact,domainMods,domainComplete,validate};
})();
