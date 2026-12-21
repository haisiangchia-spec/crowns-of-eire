/* Authored chapter calendar. Offsets are seasons, relative to the first chapter. */
const CampaignCalendar=(()=>{
const plan=[
 ["b1c1",0],["b1c2",2],["b1c3",3],["b1c4",4],["b1c5",5],["b1c6",6],["b1c7",8],["b1c8",11],
 ["b2c1",12],["b2c2",13],["b2c3",14],["b2c4",15],["b2c5",17],["b2c6",18],["b2c7",22],["b2c8",23],
 ["b3c1",24],["b3c2",26],["b3c3",28],["b3c4",30],["b3c5",32],["b3c6",34],["b3c7",37],["b3c8",39],
 ["b4c1",40],["b4c2",43],["b4c3",46],["b4c4",48],["b4c5",51],["b4c6",54],["b4c7",57],["b4c8",59],
 ["b5c1",60],["b5c2",62],["b5c3",64],["b5c4",67],["b5c5",70],["b5c6",73],["b5c7",77],["b5c8",79]
];
const offsets=Object.fromEntries(plan);
const development={
 61:["Before the northern seals","Ratification needs living authorities and actual peaceful relations.","Resolve disputes, consult heirs and negotiate existing wars through lawful diplomacy."],
 63:["The sovereign councils","The western and northern ratifications leave individual reservations.","Review actual accords, RS, holding rights and intelligence; address any contested succession."],
 65:["The southern accounts","Establish genuine fiscal and commercial preparations.","Develop open routes, pay armies, honour separate port guarantees and protect witnesses."],
 66:["The sacred warrant","The Cairn inquiry needs independent witnesses and actual ritual access.","Investigate Bloodtheft and assassination threats, research rituals and prepare the party's resources."],
 68:["The oath's aftermath","The Cairn expedition and sacred courts leave concrete evidence or unresolved risks.","Review the actual relic and intelligence ledgers; settle disputes and protect sources."],
 69:["The northern muster","The offshore expedition needs real ships, captains and lawful routes.","Muster supplied fleets and specifically pledged allied ships; stage at Foyle or Tír Conaill."],
 71:["After the convoy","Assess actual maritime damage, ship commitments and landing capacity.","Repair hulls, fund supply, secure lawful access and prepare transports."],
 72:["The fortress preparations","No force reaches Dún Balair without an actual route.","Move or transport supplied formations lawfully; prepare siege support and negotiate independent safe conduct."],
 74:["The saltglass preparations","The fortress result determines what real access the household can obtain.","Seek actual shard custody, verify intelligence and prepare protective realm rituals."],
 75:["The oath and the shard","The final encounter requires actual personal resources and evidence.","Research, train, recover and bring the Eye-shard through the normal custody and travel rules."],
 76:["Before the gaze","A final voluntary approach must be chosen without inventing a successful assault.","Address outstanding threats, active war, sanctuary and available spell resources."],
 78:["The last councils","The household prepares an honest account of the actual world.","Resolve lawful ratifications, active wars and occupations; pursue final personal sagas and relief."],
 41:["The Nore charter","The border kingdom demands proof of lawful dealings.","Develop routes, local holdings and court intelligence; seek independent consent."],
 42:["The southern warrants","Prepare for competing claims of ritual and dynastic precedence.","Review heirs, succession disputes, domain RS and actual political agreements."],
 44:["The southern host","Prepare the land-watch operation, rather than promising troops that do not exist.","Deploy three supplied formations, fund depots and negotiate actual access."],
 45:["Roads and depots","The southern roads require real supply and court permission.","Stage the host near the Nore, build supply and obtain named allied pledges."],
 47:["Reckoning and recovery","Repair the host and settle claims from the land watch.","Pay and replenish units, replenish court officers and pursue claims or relief."],
 49:["The wards of the wells","The site evidence raises concerns about illicit magic and bloodline predation.","Research actual protective rituals, investigate real crises and build Source capacity."],
 50:["The road to the ports","The southern ports require transparent commercial practice.","Audit trade and coastal networks, develop harbours and pursue lawful charter recovery."],
 52:["Hulls and captains","A maritime pact needs existing vessels and willing crews.","Muster two fleets, fund harbours, arrange actual passage and seek allied pledges."],
 53:["Before the convoy","Prepare the actual southern sea lanes.","Stage supplied ships at lawful southern harbours and develop coastal trade routes."],
 55:["Repair the southern fleet","The convoy result leaves real losses, commitments and claims.","Repair ships, replenish resources, settle grievances and review agreements."],
 56:["The warning in the metal","Prepare a lawful expedition and address outstanding coercion or realm-magic threats.","Train companions, research wards and pursue active intelligence or counterintelligence."],
 58:["Before the last mandate","The living courts must decide what they can actually support.","Audit distinct pledges, readiness, sacred networks and actual succession or political disputes."],
 25:["Shannon charters","Prepare reciprocal passage without claiming Uí Maine’s holdings.","Build roads and trade routes; gather intelligence and train court officers."],
 27:["Protect the heirs","The western inquiry tests the security of every household.","Address succession crises, counterintelligence and voluntary kinship arrangements."],
 29:["The wounded land","The sacred sites demand patient recovery and consultation.","Research lawful rituals; develop sources and train the Flame’s companions."],
 31:["The western network","Prepare for trade and sacred cooperation beyond Mide.","Negotiate passage, fund routes, build depots and shore up local holdings."],
 33:["Northern preparations","The northern watch needs actual supplied formations and lawful routes.","Muster three field formations, establish supply and seek named allied pledges."],
 35:["After the watch","The commanders and households must recover and account for losses.","Repair units, pay upkeep, settle claims and address local threats."],
 36:["Changing households","Northern and western dynasties may have changed.","Investigate new rulers, review RS and existing accords, develop estates."],
 38:["Before the many crowns","Gather real records and readiness before the final assembly.","Consolidate routes, wards, forces and independent council pledges."],
 1:["The household takes root","The new compact must become a working government. Appoint officers, secure Tara, earn the confidence of the free moot and prepare for the harvest recognition.","Fortify Tara, build local readiness, improve loyalty and seek witnesses."],
 7:["Peace on the Five Roads","The roads carry the consequences of the border settlement. Whether peace is secure or fragile, households need relief and the companies need supply.","Repair losses, build a supply depot, keep trade open and prepare sacred works."],
 9:["The hearths of Mide","The college's decision and the expedition have changed the court's obligations. The spring assemblies call for lasting stewardship.","Expand Sources, endow a grove, research a realm ritual and settle personal commitments. Use voluntary treasury transfers to fund the Sacred Flame if required."],
 10:["Before the crown","The harvest gathers more than tribute: it gathers witnesses to the household's rule. The winter assembly will judge the record of the three offices.","Maintain field forces, forts, supply, trade routes and sacred readiness before Lia Fáil."],
 16:["Across the Liffey","The eastern agreements now need practical guarantees. Delegations from Laigin ask what Mide can actually protect.","Open coastal trade, extend sources, secure cross-border access and build a ley line."],
 19:["Keeping the pledge","A hard winter tests what the Laigin negotiations achieved. Different faiths and households seek the protection promised in the valley.","Honour accords, check religious factions, field forces and supply lines."],
 20:["The estuary commission","The next phase concerns ports, fisheries and the Slaney. Messengers travel to separate courts rather than treating them as one realm.","Fund a harbour, raise fleets or secure named allied fleet pledges, improve coastal trade and court capacity."],
 21:["The sea-road muster","The sailing months offer time to negotiate and provision before the harvest conference at Ferns.","Ensure two ready coastal formations, coastal trade, troops, forts, funds and willing allies."]
};
// Late hearings are deliberately separated from the urgent first-month operation. No extra adventure charge.
const late=new Set(["s105","s106","s112","s115","s118","s123","s124","s212","s218","s224","s306","s312","s317","s318","s321","s324","s406","s408","s409","s412","s415","s417","s418","s424","s503","s506","s509","s512","s515","s517","s518","s524"]);
const supported=c=>c?.manuscript?.id==="crowns-of-eire", enabled=c=>supported(c)&&c.calendarV2===true;
function sceneMonth(s){return late.has(s?.parentId||s?.id)?2:0}
function chapterOffset(id){return offsets[id]}
function nextGap(row,next){let a=offsets[row?.chapter.id],b=offsets[next?.chapter.id];return Number.isInteger(a)&&Number.isInteger(b)?Math.max(1,b-a):1}
function releaseOffset(s){return s?.id==="s524"?12:sceneMonth(s)*4}
function goal(c,w,row,next,scene){if(!row)return Math.ceil(w.tick/12)*12;let start=c.chapters[row.chapter.id].start;return scene?Math.max(w.tick,start+releaseOffset(scene)):Math.max(w.tick,start+nextGap(row,next)*12)}
function developmentFor(c,w,row){let offset=(offsets[row?.chapter.id]??0)+Math.floor((w.tick-c.chapters[row.chapter.id].start)/12),d=development[offset];return {id:"development-"+w.season,title:d?.[0]||"Domain development",description:d?.[1]||"The three offices attend to their own obligations before the next chapter.",priorities:d?.[2]||"Prepare for the next chapter using the live strategic readiness ledger.",kind:"development",chapter:row.chapter.id}}
function storyTurn(row){return {id:row.chapter.id,title:row.chapter.title,kind:"story",chapter:row.chapter.id}}
function freeMonth(c,w){return !!c.seasonTurn&&!c.seasonTurn.closed&&(c.seasonTurn.kind==="development"||w.month!==0)}
function dateLabel(t){return seasonNames[Math.floor(t/12)%4]+" · Year "+(Math.floor(t/48)+1)+" · Month "+(Math.floor(t/4)%3+1)}
function plannedDate(c,row){let actual=c.chapters[row.chapter.id];if(actual)return actual.start;let rows=CampaignEngine.sceneRows(c.manuscript),cur=CampaignEngine.current(c),offset=offsets[row.chapter.id];if(!Number.isInteger(offset))return null;if(cur&&enabled(c)){let co=offsets[cur.chapter.id];if(Number.isInteger(co))return c.chapters[cur.chapter.id].start+(offset-co)*12;}if(c.index<0&&enabled(c))return offset*12;return null}
// Chronological month slots, including development seasons, with actual dates taking precedence.
function monthSchedule(c,w){
 let rows=CampaignEngine.sceneRows(c.manuscript),cur=CampaignEngine.current(c),anchor=cur&&Number.isInteger(offsets[cur.chapter.id])?c.chapters[cur.chapter.id].start-offsets[cur.chapter.id]*12:Math.ceil(w.tick/12)*12,bySeason=new Map(),last=Math.max(-1,...rows.map(r=>offsets[r.chapter.id]??-1));
 for(let offset=0;offset<=last;offset++){let r=rows.find(r=>offsets[r.chapter.id]===offset),dev=development[offset],start=anchor+offset*12;if(start<0)continue;bySeason.set(start,{start,kind:r?"story":"development",title:r?.chapter.title||dev?.[0]||"Domain development",row:r,planned:true});}
 for(let t of [...(c.seasonArchive||[]),...(c.seasonTurn?[c.seasonTurn]:[])])if(Number.isInteger(t.start)&&t.start%12===0){let r=rows.find(r=>r.chapter.id===(t.chapter||t.scene));bySeason.set(t.start,{start:t.start,kind:t.kind||"story",title:t.title||r?.chapter.title||"Recorded campaign season",row:t.kind==="development"?undefined:r,planned:false});}
 for(let r of rows){let rec=c.chapters[r.chapter.id];if(rec)bySeason.set(rec.start,{start:rec.start,kind:"story",title:r.chapter.title,row:r,planned:false});}
 let now=w.season*12+w.month*4,started=c.index>=0;if(!c.finished&&cur?.chapter.id==="b5c8"&&now===c.chapters.b5c8.start+12)now-=4;
 return [...bySeason.values()].sort((a,b)=>a.start-b.start).flatMap(season=>[0,1,2].map(month=>{let tick=season.start+month*4,status=!started?"Locked":tick<now||c.finished&&tick<=now?"Complete":tick===now&&!c.finished?"Open":"Locked";let story=season.kind==="story"&&month===0,hearing=season.kind==="story"&&month===2&&season.row?.chapter.scenes.some(s=>sceneMonth(s)===2);return {tick,year:Math.floor(tick/48)+1,season:seasonNames[Math.floor(tick/12)%4],month:month+1,status,kind:story?"Campaign":hearing?"Campaign & domain":"Domain development",title:season.title,row:season.row,story,hearing,discretionary:!story}}));
}
return {plan,offsets,development,supported,enabled,sceneMonth,releaseOffset,chapterOffset,nextGap,goal,developmentFor,storyTurn,freeMonth,dateLabel,plannedDate,monthSchedule};
})();

