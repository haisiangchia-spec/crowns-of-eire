/* Original, syncretic campaign starting position. Historic names and sites are anchors, not a synchronous historical reconstruction. */
const atlasRitualCatalog=realms;
const AtlasWorld=(()=>{
const D=DomainEngine,N=DomainNPC;
const references=[
 ["politics","Clare Downham, Medieval Ireland — early medieval political map","https://assets.cambridge.org/97811070/31319/frontmatter/9781107031319_frontmatter.pdf#page=12"],
 ["royal","World Heritage Ireland — Royal Sites of Ireland","https://www.worldheritageireland.ie/tentative-list/royal-sites-of-ireland/"],
 ["ailech","Heritage Ireland — Grianán of Aileach","https://heritageireland.ie/unguided-sites/grianan-of-aileach/"],
 ["norse","National Museum of Ireland — Viking Age in Ireland","https://source.museum.ie/en-IE/Collections-Research/Irish-Antiquities-Division-Collections/Collections-List-%281%29/Viking/The-Viking-Age-in-Ireland"],
 ["roman","Fingal County Council — Drumanagh","https://www.fingal.ie/digging-drumanagh"],
 ["romanEvidence","Fingal cultural heritage study — Roman contact, not proven settlement","https://www.fingal.ie/sites/default/files/2020-06/cultural-heritage-study-irelands-eye.pdf#page=12"],
 ["norman","Bannow Historical Society — Norman landing","https://bannowhistory.ie/rebuilding-bannow/"],
 ["dyfed","Archaeology of Wales — early medieval Irish Sea contacts","https://www.archaeoleg.org.uk/pdf/earlymed/VERSION%2001%20EARLY%20MEDIEVAL.pdf#page=28"],
 ["dalriata","Historic Environment Scotland — Dunadd","https://www.historicenvironment.scot/visit/all/kilmartin-glen-dunadd-fort/history-and-stories/"],
 ["táin","CELT — Táin Bó Cúalnge, Book of Leinster","https://celt.ucc.ie/published/T301035.html"],
 ["tory","Donegal County Council — Tory Island and Dún Bhaloir","https://www.donegalculture.ie/media/xqbdyz3f/birdsandwildlifeoftoryisland2.pdf#page=1"],
 ["mag","CELT — Cath Maige Tuired","https://celt.ucc.ie/published/T300010.html"],
 ["fionn","CELT — The Death of Finn Mac Cumaill","https://celt.ucc.ie/document/G303003/"],
 ["clon","Heritage Ireland — Clonmacnoise","https://heritageireland.ie/places-to-visit/clonmacnoise-monastic-site/"],
 ["aran","Heritage Ireland — Dún Aonghasa","https://heritageireland.ie/places-to-visit/dun-aonghasa/"],
 ["glendalough","Heritage Ireland — Glendalough","https://heritageireland.ie/places-to-visit/glendalough-monastic-site/"],
 ["skellig","Heritage Ireland — Sceilg Mhichíl","https://heritageireland.ie/visit/places-to-visit/sceilg-mhichil/"]
];
// Code, realm, regent, tradition, personality, class, level, blood, lineage, treasury, court, seat, rival, faith, objective, political description.
const realms=[
 ["ailech","Kingdom of Ailech","Áed of the Rowan Crown","Gaelic","Warlord","Fighter",8,12,"Lugh",15,2,"u2","ulaid","Lugh and Macha","Win recognition of northern overlordship.","Northern Uí Néill-inspired hill kingdom. Áed's claim rests on a network of fortified cattle lands rather than the ancient Emain throne."],
 ["conaill","Tír Conaill","Nessa of the White Stag","Gaelic","Diplomat","Bard",7,9,"Manannán",10,1,"u5","ailech","Manannán and Ériu","Keep the Atlantic coast independent; bargain for protection without vassalage.","A Cenél Conaill-inspired confederacy whose island pilots link the northern coast to the western sea."],
 ["ulaid","Kingdom of Ulaid","Conchobar mac Nessa","Gaelic","Warlord","Fighter",10,14,"Morrígan",19,2,"u3","connacht","Macha and the Morrígan","Defend Emain, outface Medb, and regain the northern kingship.","The legendary king and Red Branch court reimagined from the Ulster Cycle. Champions such as Cú Chulainn are not autonomous regents."],
 ["airgialla","Airgíalla","Fergus of the Three Oaths","Gaelic","Diplomat","Bard",6,8,"Lugh",11,1,"u6","ailech","Lugh and Ogma","Keep the central northern fords open; prevent annexation by either northern king.","A federation inspired by the middle kingdoms straddling Ulster's inland routes."],
 ["riata","Dál Riata","Erc of the Two Shores","Gaelic","Diplomat","Ranger",7,8,"Manannán",10,1,"u7","norseD","Manannán","Preserve cross-channel fosterage and freedom of navigation.","A transmarine Gaelic kingdom, with Pictish kin and visiting seafarers; not a Pictish colony."],
 ["connacht","Kingdom of Connacht","Medb of Cruachan","Gaelic","Opportunist","Bard",10,15,"Morrígan",21,2,"c2","ulaid","Ériu and the Morrígan","Win the right to convene a national assembly; bind western lords by oath.","Medb and Ailill's legendary royal court, reinterpreted from traditional tales; western cattle wealth meets sacred mound politics."],
 ["maine","Uí Maine","Áine of the Hazel Ford","Gaelic","Steward","Druid",7,9,"Dagda",12,1,"c6","connacht","Dagda and Boann","Defend toll rights along the Suck and Shannon.","A midland-western kingdom with fertile plains and contested river crossing rights."],
 ["conmaicne","Conmaicne Mara","Cáel of the Storm Oak","Gaelic","Balanced","Ranger",7,8,"Manannán",9,1,"c4","connacht","Manannán and Brigid","Keep mountain passes and fishing rights in local hands.","Western coastal and inland clans united by seasonal assemblies; welcomes travellers but resists royal levies."],
 ["aran","Isles of Árainn","Muirenn of the Cliff Gate","Gaelic","Mystic","Druid",9,10,"Manannán",10,1,"c5","cairns","Manannán and Donn","Guard the stepping stones between the mortal coast and the Otherworld.","Island guardians based around the ancient stone fort of Dún Aonghasa; the supernatural gate is fictional."],
 ["mide","Kingdom of Mide","Máel Sechnaill of the Five Roads","Gaelic","Diplomat","Fighter",9,13,"Lugh",19,2,"m1","brega","Lugh and Ériu","Secure Tara's recognition as a seat of common law, not a hereditary empire.","Southern Uí Néill-inspired royal house. Tara is prestigious but the High Kingship remains vacant and contested."],
 ["brega","Kingdom of Brega","Flann of the Boyne","Gaelic","Opportunist","Bard",8,11,"Dagda",15,2,"m4","mide","Boann and Dagda","Control the Boyne tolls and oppose an exclusive Tara claim.","A fertile eastern rival within the Mide region, grants carefully limited foreign concessions at Drumanagh."],
 ["laigin","Kingdom of North Laigin","Brandub of Dún Ailinne","Gaelic","Steward","Fighter",9,12,"Lugh",18,2,"l5","chenn","Lugh and Brigid","Hold the Liffey plain and seek lawful terms with the sea towns.","A royal bloc rooted in the Uí Dúnlainge and Dún Ailinne traditions, competing with southeastern Laigin."],
 ["chenn","Uí Chennselaig","Diarmait of the Slaney","Gaelic","Opportunist","Fighter",8,10,"Morrígan",13,1,"l4","laigin","Morrígan and Ériu","Restore lost Leinster precedence by limited foreign aid.","An Uí Chennselaig-inspired southern kingship. Its invitation to Marcher mercenaries echoes the historical contact but the present story is original."],
 ["osraige","Kingdom of Osraige","Cerball of the Black Thorn","Gaelic","Diplomat","Fighter",8,10,"Lugh",13,1,"l6","cashel","Lugh and Brigid","Stay independent between Laigin and Mumu; control Nore passage.","A border kingdom astride the Nore and Barrow corridors; a buffer between rival kings."],
 ["cashel","Eóganacht of Cashel","Cormac of the Golden Ram","Gaelic","Devout","Bard",9,13,"Dagda",19,2,"s1","dalcais","Áine and Dagda","Preserve the ritual precedence of Cashel against the upstart Shannon kings.","An Eóganachta-inspired southern royal house; ritual authority and wealthy valleys sustain its claim."],
 ["dalcais","Dál Cais","Brian of the River Crown","Gaelic","Warlord","Fighter",10,14,"Lugh",18,2,"s6","cashel","Lugh and Ériu","Secure the lower Shannon and force Cashel to recognise equal kingship.","A Dál Cais-inspired rising dynasty, drawing on the history of Thomond and southern political change."],
 ["iarmumu","Iarmumu","Sadb of the Mountain Wells","Gaelic","Mystic","Druid",9,10,"Dagda",12,1,"s3","cashel","Áine and Donn","Maintain the independence of western mountain clans and their sanctuaries.","Eóganacht Locha Léin-inspired lakes and Atlantic peninsulas; its rocky country shelters sacred springs."],
 ["loigde","Corcu Loígde","Fíanna of the Copper Shore","Gaelic","Steward","Ranger",7,8,"Manannán",10,1,"s4","norseC","Manannán and Goibniu","Retain copper exports and independent fishing enclaves.","A southwest maritime confederacy familiar with offshore traders and storm routes."],
 ["deisi","Déisi Muman","Eithne of the Reed Spear","Gaelic","Diplomat","Bard",7,8,"Brigid",12,1,"s9","norseW","Brigid and Boann","Protect Suir and Blackwater ferries from fortified outsiders.","A Déisi-inspired kingdom of river valleys and coastal fields; ancient cross-sea kinship with Dyfed shapes its politics."],
 ["norseD","Sea Kingdom of Dubhlinn","Jarl Ragnvald Silver-Hand","Northmen","Steward","Fighter",9,9,"Manannán",20,2,"l1","brega","Odin, Thor and Manannán","Retain an open Irish Sea market and charter the Liffey crossings.","Hiberno-Northman port realm of shipwrights, Gaelic merchants and oath-bound captains. Its wealth depends on open trade."],
 ["norseL","Sea Kingdom of Luimnech","Astrid River-Wolf","Northmen","Opportunist","Barbarian",8,8,"Manannán",15,1,"s2","dalcais","Thor and Freyja","Protect the river tolls and prevent either Munster king from monopolising the estuary.","Northman-Irish harbour kingdom. A river fleet and mixed artisan guilds link the Shannon to the Atlantic."],
 ["norseW","Sea Kingdom of Port Láirge","Jarl Hákon Red Sail","Northmen","Steward","Fighter",8,8,"Manannán",15,1,"s7","march","Thor and Njord","Maintain the Suir harbour as a free trading port.","A Northman coastal town with independent captains, an imperial merchant quarter and a disputed Marcher charter."],
 ["norseC","Port of Corcaigh","Sigrid of the Lee","Northmen","Diplomat","Bard",7,6,"Manannán",12,1,"s8","loigde","Manannán and Freyja","Keep the market and grove at peace without surrendering the harbour.","A Gaelic-Northman port where sacred communities, merchants and foreign guilds coexist."],
 ["roman","Imperial Charter of Drumanagh","Prefect Lucius Varro","Roman","Devout","Paladin",9,10,"Lugh",17,2,"m7","brega","Imperial Church","Expand by charter, fortification, protected worship and imperial citizenship.","An alternate-history Roman enclave: archaeology attests trade links, not conquest. Its fortified charter is explicitly fictional."],
 ["march","Marcher Lordship of Bannow","Lady Isabeau de la Roche","Norman","Opportunist","Paladin",8,8,"Lugh",14,1,"l8","chenn","Imperial Church","Convert a mercenary charter into inheritable landed title.","A newly established Norman lordship under contested invitation from Uí Chennselaig, with a mixed fleet and Cymric hirelings."],
 ["wex","Port of Loch Garman","Jarl Freydís of the Slaney","Northmen","Diplomat","Fighter",7,7,"Manannán",13,1,"l7","march","Freyja and Manannán","Preserve municipal independence between kings and Marchers.","The Hiberno-Northman port refuses to submit to the new nearby beachhead."],
 ["circle","Circle of Uisneach","Draoi Brénainn of the Sacred Fire","Gaelic","Mystic","Druid",11,14,"Dagda",14,1,"m3","cairns","Dagda, Ériu and Lugh","Keep the seasonal fire and prevent the misuse of sacred sites.","A sacred territorial domain; welcomes the five royal courts at the assembly but recognises no single king."],
 ["grove","Wardens of the Boyne","Fili Etain of the White Mound","Gaelic","Mystic","Druid",10,12,"Dagda",12,1,"m2","cairns","Boann and Aengus","Seal damaged mound gates and mediate disputes over the Boyne.","Custodians of Brú na Bóinne; independent Temple and Source offices under royal guarantees, not a secular monarchy."],
 ["church","Imperial Mission in Éire","Bishop Severina of the Wells","Roman","Devout","Cleric",10,10,"Lugh",14,1,"m5","circle","Imperial Church","Establish pilgrim routes and protected monasteries through conversion, not automatic conquest.","A supraterritorial ecclesiastical domain, with Roman, Norman and Gaelic converts and its own Temple revenues."],
 ["cymry","Cymric Bow Compact","Owain ap Rhys","Cymric","Diplomat","Ranger",8,7,"Lugh",10,1,"l7","march","Cymric ancestral gods","Secure independent mercenary contracts and safe passage for Welsh traders.","A chartered diaspora guild, not a territorial conquest; based on cross-Irish-Sea contacts and later mercenary networks."],
 ["picts","Sign-Stone Brotherhood","Maelchon of the Deer Stone","Pictish","Balanced","Rogue",8,7,"Manannán",10,1,"u7","norseD","Caledonian ancestral gods","Guard trans-channel kin and maintain reconnaissance contracts.","A Pictish charter and scout brotherhood attached to the Dál Riata frontier. Its presence is a fantasy adaptation."],
 ["cairns","The Cairn March","Donnchad the Hollow","Gaelic","Mystic","Sorcerer",9,11,"Balor",10,1,"c3","connacht","Balor's forbidden rites","Harvest corrupted power and force tribute from western neighbours.","A small cursed seigneury at Maigh Tuired, occupied by mortal followers rather than a whole cursed people."],
 ["deep","Fomorian Sea March","Indech of the Deep","Mixed","Warlord","Sorcerer",12,14,"Balor",32,1,"f1","conaill","Fomorian ancestral powers; Balor’s overlordship","Guard the sealed sea-vault and secure tribute from nearby shores.","An original mythic offshore expedition and fortress, distinct from the actual people of Tory Island and from Northmen. Indech commands the vanguard; Balor remains the greater antagonist."]
].map(a=>({code:a[0],name:a[1],regent:a[2],culture:a[3],personality:a[4],class:a[5],level:a[6],blood:a[7],lineage:a[8],gb:a[9],court:a[10],seat:a[11],rival:a[12],faith:a[13],goal:a[14],description:a[15]}));
// Each province: political ruler, historical anchor, settlement sites, trade/terrain significance, tension, primary references.
const provinces={
f1:["deep","Toraigh (Tory Island), Dún Bhaloir landmark and the Fomorian tales","Dún Balair sea-fort; sealed sea-vault; Giant Steps","Remote cliffs and offshore anchorage; ancient Source; reachable by ship.","Indech guards a shard of the Evil Eye and bargains for tribute; mainland kings dispute the claim.",["tory","mag"]],
u1:["ailech","Inishowen peninsula, Cenél nÉogain","Bun Cranncha; Foyle landing; hill shrines","Coastal pastoral land; Foyle ferry and sheltered fishing.","Ailech's cattle levies threaten freedom of northern pilots.",["politics","ailech"]],
u2:["ailech","Grianán of Aileach and Northern Uí Néill","Grianán ringfort; Foyle ford; stone oath-seat","Fortified ridge commanding the approach to the northwestern plains.","Áed claims superiority over the old Ulster throne.",["ailech","politics"]],
u3:["ulaid","Emain Macha (Navan Fort); traditional Ulaid","Emain Macha; Ard Macha; Red Branch hall","Royal grassland and north–south road; Macha's ceremonial enclosure.","Conchobar will not accept Ailech or Medb as superior.",["royal","táin"]],
u4:["ulaid","Lower Bann and northeastern coastal settlements","Bann ferry; Dún Lethglaise road; Lough Neagh shore","River fishery, cattle crossings and inland lough routes.","Bann ferry communities dispute dues to Emain.",["politics"]],
u5:["conaill","Tír Conaill and northwestern Donegal","Dún na nGall; Tory landing; western sea caves","Mountain-backed coastal pasture and Atlantic anchorage.","Tory pilots report impossible lights beyond the headland.",["politics","mag"]],
u6:["airgialla","Airgíalla border kingdoms","Cloch Road; Fermanagh lake crossings; oath-stone","Lake and drumlin corridors between Ulster, Mide and Connacht.","Both northern kings seek hostages and passage.",["politics"]],
u7:["riata","Dál Riata and Rathlin maritime zone","Rathlin sanctuary; glens of Antrim; Dunadd route","Short crossings toward western Alba; difficult headlands.","Pictish scouts demand safe conduct against Northman toll ships.",["dalriata","politics"]],
c1:["connacht","Uí Fhiachrach northern coast","Sligo landing; Dún Fiachrach; Moy ford","Cattle grazing, salmon fisheries and coastal trade.","Medb's retainers demand more timber for the western fleet.",["politics"]],
c2:["connacht","Rathcroghan / Cruachan royal site","Royal mound; Oweynagat; cattle fair","Fertile central Connacht with a mound gateway and ceremonial roads.","Ailill and Medb disagree over tribute demanded by the Cairn March.",["royal","táin"]],
c3:["cairns","Mag Tuired legendary battlefield and western megalithic landscape","Cairn March; healing well; broken oath-stone","Sparse stone plain, strong Source capacity; difficult ground.","Donnchad's followers extort travellers and seek the sealed well.",["mag"]],
c4:["conmaicne","Conmaicne Mara and Connemara","Killary approach; lake settlements; mountain passes","Bogs, mountain pasture and harbours; land movement costly.","Western clans oppose a royal road through their sacred bog.",["politics"]],
c5:["aran","Aran Islands and Dún Aonghasa","Dún Aonghasa; island sanctuaries; clifftop gate","Cliff fort, pilotage, sacred isolation and sea access.","An unseasonal mist conceals ships returning from the Deep.",["aran","mag"]],
c6:["maine","Uí Maine and Suck–Shannon plains","Suck ford; Dún Ló; cattle enclosures","Fertile cattle land, east–west ford and grain route.","Áine's toll claim challenges Connacht and Mide.",["politics"]],
m1:["mide","Hill of Tara and southern Uí Néill","Temair; Mound of Hostages; assembly road","Royal ceremonial hill and rich Midland approach.","The High Crown is vacant; the local king is only one claimant.",["royal","politics"]],
m2:["brega","Brú na Bóinne and Newgrange","White Mound; Knowth; Dowth; Boyne ford","Megalithic river landscape and ritual sites; Boyne corridor.","Wardens demand guarantees against extraction of sacred power.",["royal"]],
m3:["circle","Hill of Uisneach","Ail na Míreann; sacred fire; grove","Open central hill and seasonal gathering place.","Each king seeks a place at Bealtaine; none may monopolise it.",["royal"]],
m4:["brega","Brega and Boyne–Liffey plains","Dún Brega; coastal fairs; north Liffey road","Grain and cattle land; trading access to Dublin and north coast.","Flann resents the Drumanagh charter's expanding jurisdiction.",["politics","roman"]],
m5:["mide","Clonmacnoise, Shannon riverside foundation","Cluain Mhic Nóis; ferry; scriptorium","Strategic central Shannon crossing and pilgrimage route.","The bishop requests safe passage for converts across the river.",["clon"]],
m6:["mide","Tailtiu and the northern Meath plain","Tailtiu games; royal road; hill enclosures","Agricultural fairs, road junction and seasonal games.","Rivals seek public recognition of their claims at Lúnasa.",["politics","royal"]],
m7:["roman","Drumanagh headland and Lambay contact zone","Imperial headland fort; Lambay anchorage; mission chapel","Defensible east-coast port; imports of metal, wine and ceramics.","The prefect requests a second land charter; Brega refuses.",["roman","romanEvidence"]],
l1:["norseD","Dublin longphort and Hiberno-Norse town","Áth Cliath ford; Dubhlinn harbour; mint road","Liffey estuary, mint, shipyard and Irish Sea route.","Gaelic wardens seek a share of tolls; Marchers seek a charter.",["norse"]],
l2:["laigin","Wicklow uplands and Glendalough","Slíab Cualann; Glendalough valley; forest shrines","Glaciated valleys, timber and mountain tracks.","A monastic enclave disputes sacred woodland rites with druids.",["glendalough"]],
l3:["laigin","Mag Lifi and central Liffey plain","Liffey river farms; east–west royal track","Fertile grain and cattle land linking port with royal centre.","Dubhlinn merchants demand freedom from road tolls.",["politics"]],
l4:["chenn","Uí Chennselaig and Slaney lowlands","Ferns; Slaney ford; royal cattle enclosures","Fields and river corridors to Wexford and Bannow.","Diarmait's mercenary invitation is now a contested land claim.",["politics","norman"]],
l5:["laigin","Dún Ailinne and Curragh","Dún Ailinne royal enclosure; Cell Dara; Curragh","Open grassland, horse breeding and ceremonial royal seat.","Imperial clergy and local Brigid keepers dispute monastery patronage.",["royal"]],
l6:["osraige","Osraige, Barrow and Nore river corridors","Cill Chainnigh; Nore ford; hillfort approaches","Wooded river valleys and crossings of south-central Ireland.","Cashel and Laigin seek military passage through the kingdom.",["politics"]],
l7:["wex","Loch Garman (Wexford) Hiberno-Norse port","Slaney estuary; quays; Cymric trading lodge","Shallow harbour, Irish Sea commerce and access to Dyfed.","Freydís rejects the Bannow lordship's proposed toll monopoly.",["norse","dyfed"]],
l8:["march","Bannow and Baginbun landing areas","Bannow beachhead; timber palisade; chapel","Sheltered landing and bridgehead toward Slaney and Suir.","Isabeau's invitation grants service rights, not an undisputed hereditary kingdom.",["norman"]],
s1:["cashel","Cashel and Eóganacht Caisil","Rock of Cashel; royal hall; Golden Vale","Rich limestone pasture, ceremonial hill and southern roads.","Cormac contests Brian's status as an equal king.",["royal","politics"]],
s2:["norseL","Limerick Viking town and lower Shannon","Luimnech quay; river island; salt market","Estuarine harbour and inland Shannon tolls.","Astrid will not surrender the quays to Dál Cais.",["norse"]],
s3:["iarmumu","Iarmumu, Killarney lakes and western peninsulas","Locha Léin; mountain wells; Atlantic pass","Rough uplands, lake routes and sacred wild country.","An old giant's road emerges after winter floods.",["politics","skellig"]],
s4:["loigde","Corcu Loígde and southwest coast","Copper headlands; Ros Ó gCairbre; Skellig sea route","Fishing, copper and cliff harbours; Atlantic weather.","Mine workers refuse to pay port tolls until food is secured.",["politics","skellig"]],
s5:["deisi","Dún Garbhán, south coast and Blackwater approaches","Dún Garbhán landing; coastal farms; Blackwater road","Bay anchorage, fisheries and southern coastal road.","Port Láirge captains seek a winter anchorage here.",["politics"]],
s6:["dalcais","Dál Cais and Thomond","Cenn Corad; Killaloe ford; Shannon uplands","River narrows, grazing and control of inland navigation.","Brian's supporters call for a southern crown.",["politics"]],
s7:["norseW","Waterford and lower Suir","Port Láirge quay; Suir mouth; imperial factor's house","Major tidal harbour, estuarine trade and sea access.","Marchers demand an anchorage; Imperial agents seek a charter.",["norse","norman"]],
s8:["norseC","Corcaigh (Cork) and Lee estuary","Cork harbour; grove at the marsh; mission school","Sheltered estuary, river trade and craft market.","Merchant and devotional communities dispute control of a sacred marsh.",["norse"]],
s9:["deisi","Déisi Muman and lower Suir/Blackwater","Mag Fémin; Suir ferry; grain market","Rich river valleys toward the southern sea; cross-channel contacts.","Foreign contractors demand permanent protection of their estates.",["politics","dyfed"]]
};
// Rank entries: [domain, Law, Guild, Temple, Source]. Zero values omitted; each category respects province caps.
const holdings={
f1:[["deep",2,1,1,5]],
u1:[["ailech",1,1,1,1],["picts",0,1,0,1]],
u2:[["ailech",2,2,1,2],["circle",0,0,1,1]],
u3:[["ulaid",3,2,2,1],["circle",0,0,1,1]],
u4:[["ulaid",2,2,1,0],["airgialla",0,1,0,1]],
u5:[["conaill",2,2,1,2],["picts",0,0,0,1]],
u6:[["airgialla",2,2,1,1],["ailech",1,0,0,0]],
u7:[["riata",1,1,1,1],["picts",1,1,0,2],["norseD",0,1,0,0]],
c1:[["connacht",1,2,1,1],["conaill",0,0,0,1]],
c2:[["connacht",3,2,2,2],["grove",0,0,1,1]],
c3:[["cairns",1,0,1,5],["aran",0,0,0,2]],
c4:[["conmaicne",1,1,1,3],["connacht",0,1,0,1]],
c5:[["aran",1,1,1,4],["circle",0,0,0,1]],
c6:[["maine",2,2,1,2],["connacht",1,0,0,1]],
m1:[["mide",3,3,2,1],["circle",1,0,1,1],["church",0,0,1,0]],
m2:[["brega",1,1,0,0],["grove",1,1,2,5]],
m3:[["circle",2,1,3,5],["mide",1,1,0,0]],
m4:[["brega",3,2,1,1],["roman",1,1,1,0],["church",0,0,1,0]],
m5:[["mide",2,1,0,1],["church",1,2,3,0]],
m6:[["mide",2,2,1,1],["circle",0,0,1,2]],
m7:[["roman",3,2,2,0],["church",0,0,1,0],["brega",0,1,0,1]],
l1:[["norseD",3,3,1,0],["laigin",1,1,1,1],["church",0,0,1,0],["cymry",0,1,0,0]],
l2:[["laigin",1,1,1,2],["church",0,1,1,0],["circle",0,0,0,2]],
l3:[["laigin",3,2,1,1],["norseD",0,1,0,0],["church",0,0,1,0]],
l4:[["chenn",2,2,1,1],["march",1,0,1,0],["cymry",0,1,0,0]],
l5:[["laigin",3,2,2,2],["church",0,1,1,0],["circle",0,0,1,0]],
l6:[["osraige",2,2,2,1],["church",0,0,1,0]],
l7:[["wex",2,2,1,0],["cymry",0,2,0,1],["church",0,0,1,0]],
l8:[["march",2,1,1,0],["cymry",0,1,0,1],["church",0,0,1,0]],
s1:[["cashel",3,3,2,2],["church",0,0,1,0]],
s2:[["norseL",2,2,1,0],["dalcais",1,1,1,1]],
s3:[["iarmumu",1,1,1,4],["circle",0,0,1,1]],
s4:[["loigde",1,2,1,2]],
s5:[["deisi",2,2,1,1],["norseW",0,1,0,0]],
s6:[["dalcais",3,2,2,1],["church",0,0,1,0]],
s7:[["norseW",3,3,1,0],["roman",0,1,0,0],["church",0,0,1,0]],
s8:[["norseC",2,2,1,1],["church",0,1,1,0]],
s9:[["deisi",2,2,2,1],["church",0,0,1,0]]
};
// Connected route graph: [a,b,kind] road, track, rough, sea.
const crossings=[
["f1","u5","sea"],["f1","u1","sea"],
["u5","u2","rough"],["u2","u1","road"],["u2","u6","rough"],["u1","u4","track"],["u4","u7","road"],["u4","u3","road"],["u3","u6","road"],["u6","m6","road"],["u6","c1","track"],["u6","c2","track"],["u3","m2","road"],["u3","m6","road"],
["c1","c3","rough"],["c1","c2","road"],["c3","c2","rough"],["c3","c4","rough"],["c2","c4","rough"],["c2","c6","road"],["c6","c4","rough"],["c6","m5","road"],["c6","s6","road"],["c4","c5","sea"],["c4","s3","sea"],["c5","s3","sea"],
["m6","m1","road"],["m6","m3","road"],["m1","m3","road"],["m1","m2","road"],["m2","m4","road"],["m1","m4","road"],["m3","m5","road"],["m5","c2","road"],["m5","s6","road"],["m5","l6","track"],["m3","l3","road"],["m4","m7","road"],["m4","l1","road"],["m7","l1","sea"],
["l1","l3","road"],["l1","l2","road"],["l2","l3","rough"],["l3","l5","road"],["l2","l4","rough"],["l5","l4","road"],["l5","l6","road"],["l6","l4","road"],["l4","l7","road"],["l7","l8","road"],["l6","s1","road"],["l6","s9","road"],["l8","s7","sea"],
["s6","s2","road"],["s6","s1","road"],["s2","s1","road"],["s2","s3","rough"],["s3","s4","rough"],["s3","s8","rough"],["s4","s8","road"],["s1","s8","road"],["s1","s9","road"],["s9","s5","road"],["s9","s7","road"],["s5","s7","road"],["s5","s8","road"],
["u5","u1","sea"],["u1","u7","sea"],["u7","m7","sea"],["u7","l1","sea"],["u5","c1","sea"],["c1","c4","sea"],["c5","s2","sea"],["s7","l7","sea"],["l7","l1","sea"],["s2","s4","sea"],["s3","s5","sea"],["s4","s5","sea"],["s8","s7","sea"]
];
// Existing forts, sacred sites, markets, yards, watch and supply.
const assets=[
["f1","deep","Fortification",2],["f1","deep","Harbour shipyard",1],["f1","deep","Sacred grove / monastery / school",1],
["u2","ailech","Fortification",2],["u3","ulaid","Fortification",2],["u3","ulaid","Sacred grove / monastery / school",1],["u5","conaill","Watchtower",1],["u6","airgialla","Fortification",1],["u7","riata","Harbour shipyard",1],
["c2","connacht","Fortification",2],["c2","connacht","Sacred grove / monastery / school",1],["c3","cairns","Sacred grove / monastery / school",1],["c4","conmaicne","Watchtower",1],["c5","aran","Fortification",1],["c6","maine","Market / fairground",1],
["m1","mide","Fortification",2],["m1","mide","Market / fairground",1],["m2","grove","Sacred grove / monastery / school",1],["m3","circle","Sacred grove / monastery / school",1],["m5","church","Sacred grove / monastery / school",1],["m6","mide","Market / fairground",1],["m7","roman","Fortification",2],["m7","roman","Harbour shipyard",2],
["l1","norseD","Harbour shipyard",2],["l1","norseD","Market / fairground",1],["l1","norseD","Fortification",2],["l2","church","Sacred grove / monastery / school",1],["l5","laigin","Fortification",2],["l6","osraige","Fortification",1],["l7","wex","Harbour shipyard",1],["l8","march","Fortification",1],
["s1","cashel","Fortification",2],["s1","cashel","Market / fairground",1],["s2","norseL","Harbour shipyard",1],["s3","iarmumu","Sacred grove / monastery / school",1],["s6","dalcais","Supply depot",1],["s6","dalcais","Fortification",1],["s7","norseW","Harbour shipyard",2],["s7","norseW","Market / fairground",1],["s8","norseC","Harbour shipyard",1],["s9","deisi","Market / fairground",1]
];
const units=[
["ailech","u2","Shield-band",2],["ailech","u1","Kern skirmishers",1],["conaill","u5","Kern skirmishers",1],["ulaid","u3","Red Branch champions",1],["ulaid","u3","Shield-band",1],["ulaid","u4","War-spear host",1],["airgialla","u6","Fiann scouts",1],["riata","u7","Kern skirmishers",1],["riata","u7","Curragh transports",1],
["connacht","c2","Chariot champions",1],["connacht","c2","Shield-band",1],["connacht","c1","Kern skirmishers",1],["maine","c6","War-spear host",1],["conmaicne","c4","Kern skirmishers",1],["aran","c5","Túath levy",1],["cairns","c3","Kern skirmishers",1],
["mide","m1","Shield-band",2],["mide","m6","Mounted retainers",1],["brega","m4","War-spear host",1],["brega","m2","Kern skirmishers",1],["laigin","l5","Shield-band",1],["laigin","l3","War-spear host",1],["laigin","l2","Fiann scouts",1],["chenn","l4","Mounted retainers",1],["chenn","l4","Kern skirmishers",1],["osraige","l6","War-spear host",1],
["cashel","s1","Shield-band",2],["dalcais","s6","Shield-band",1],["dalcais","s6","Kern skirmishers",1],["iarmumu","s3","Fiann scouts",1],["loigde","s4","Kern skirmishers",1],["deisi","s9","War-spear host",1],
["norseD","l1","Longship raiders",2],["norseD","l1","Longship squadron",2],["norseL","s2","Longship raiders",1],["norseL","s2","Longship squadron",1],["norseW","s7","Longship raiders",1],["norseW","s7","Longship squadron",1],["norseC","s8","Longship raiders",1],["norseC","s8","Curragh transports",1],
["roman","m7","Legionary cohort",1],["roman","m7","Imperial war galley",1],["march","l8","Marcher knights",1],["march","l8","Marcher crossbowmen",1],["wex","l7","Shield-band",1],["wex","l7","Longship squadron",1],["circle","m3","Túath levy",1],["grove","m2","Túath levy",1],["church","m5","War-spear host",1],["cymry","l7","Cymric bowmen",1],["picts","u7","Pictish ambushers",1]];
const diplomacy=[
["deep","conaill","Claim","Disputed sea tribute; no open war at the opening."],["deep","cairns","Alliance","Cairn March cult bargains with Indech, not all Fomorian houses."],
["ailech","ulaid","War","Unsettled northern kingship; neither side has crossed the frontier at Imbolc."],
["conaill","airgialla","Alliance","Mutual protection of northern minor kings."],
["airgialla","mide","Passage","Recognised north–south assembly road."],
["riata","picts","Alliance","Fosterage and scouting compact."],
["connacht","ulaid","Claim","Rival sovereignty and cattle honour; not open war."],
["connacht","cairns","War","Western road and forbidden tribute."],
["maine","mide","Passage","Shannon crossings."],
["conmaicne","aran","Alliance","Western coast pilotage and sanctuaries."],
["mide","circle","Passage","Assemblies and protected sacred territory."],
["mide","brega","Claim","Disputed High Crown and Boyne tolls."],
["brega","grove","Alliance","Protected mound rights."],
["brega","roman","Passage","Narrow founding charter; dispute over future expansion."],
["roman","church","Alliance","Imperial charter and protection of the faithful."],
["mide","church","Passage","Pilgrim safe-conduct."],
["laigin","church","Passage","Cell Dara and Glendalough sanctuaries."],
["laigin","norseD","Passage","Liffey trade covenant."],
["chenn","march","Passage","Mercenary invitation; land title disputed."],
["march","cymry","Alliance","Hireling company contract."],
["cymry","wex","Passage","Port lodging and bow training."],
["roman","march","Alliance","Church protection and sea transport."],
["cashel","dalcais","War","Rival southern kingships; border garrisons hold at start."],
["cashel","osraige","Claim","Disputed tributary precedence."],
["dalcais","norseL","Passage","Conditional Shannon toll charter."],
["deisi","norseW","Passage","Suir ferry and harbour privileges."],
["loigde","norseC","Passage","Copper and Lee market access."],
["circle","grove","Alliance","Mutual custody of sacred sites."],
["church","circle","Claim","Competing claims of sacred authority; no automatic hostility."],
["wex","march","Claim","Bannow anchorage dispute."],
["norseD","norseW","Passage","Irish Sea merchant convoy rights."],
["riata","norseD","Passage","North Channel pilots."]
];
const trade=[
["ailech","u2","conaill","u5",["u2","u5"]], // rough crossing cannot serve trade; filtered below
["ulaid","u3","mide","m6",["u3","m6"]],
["airgialla","u6","connacht","c1",["u6","c1"]],
["connacht","c2","maine","c6",["c2","c6"]],
["maine","c6","church","m5",["c6","m5"]],
["mide","m1","brega","m4",["m1","m4"]],
["brega","m4","roman","m7",["m4","m7"]],
["roman","m7","norseD","l1",["m7","l1"]],
["norseD","l1","laigin","l3",["l1","l3"]],
["laigin","l5","osraige","l6",["l5","l6"]],
["chenn","l4","wex","l7",["l4","l7"]],
["cymry","l7","norseW","s7",["l7","s7"]],
["cashel","s1","norseL","s2",["s1","s2"]],
["dalcais","s6","maine","c6",["s6","c6"]],
["deisi","s5","norseC","s8",["s5","s8"]],
["loigde","s4","norseC","s8",["s4","s8"]],
["deisi","s9","norseW","s7",["s9","s7"]]
];
// Original cursed figures; mutations use existing Curse of the Eye rule, no racial curse.
const cursed=[
 {name:"Donnchad the Hollow",place:"c3",role:"Regent of the Cairn March",lineage:"Balor",marks:4,mutation:"Eye Scar",base:"Human Sorcerer, level 9",detail:"A ruined king who opened a sealed battlefield well. His eye emits a pale reflection of Balor's gaze. He seeks recognition and tribute, not the extermination of his own people.",secret:"His curse can be weakened by recovering the stolen vessel from the original well and breaking its tribute oath. The eye scar follows the existing 4-mark mutation rule."},
 {name:"The Knotted Hound",place:"u3",role:"Missing Red Branch champion",lineage:"Morrígan",marks:4,mutation:"Warped Strength",base:"Human Fighter, level 8",detail:"A former oath champion vanished during a cattle feud; witnesses describe an arm bound by an unnatural knot of sinew. He is neither Cú Chulainn nor a whole cursed lineage.",secret:"The twisted champion obeys a false oath tied to a concealed Fomorian token. Recovering his original oath can begin redemption."},
 {name:"Gráinne of the Salt Veil",place:"s3",role:"Exiled keeper of the mountain wells",lineage:"Dagda",marks:4,mutation:"Twisted Hide",base:"Human Druid, level 7",detail:"She tried to divert a corrupted spring to save a dying village. Limestone scales now cover her skin; she shelters the afflicted and distrusts both imperial and royal healers.",secret:"The source of contamination lies beneath the old giant's road. Freeing the well may reduce the curse without killing its keeper."}
];
const figures=[
["Cú Chulainn","u3","Champion of the Red Branch","Fighter",11,"Lugh","The Hound of Ulaid, bound by honour to Conchobar. He guards contested cattle roads and treats duels as sacred obligations. His reputation can secure an audience but he will not become another regent's automatic war asset.","táin"],
["Cathbad","u3","Royal draoi and omen-reader","Druid",9,"Dagda","Conchobar's spiritual counsellor recognises the difference between prophecy and political ambition. He is alarmed by signs of the Eye near the northern fords.","táin"],
["Ailill mac Máta","c2","Consort and steward of Cruachan","Bard",8,"Lugh","Medb's partner in the court; he oversees treasury, cattle wealth and negotiated marriages. He holds no separate Standard action.","táin"],
["Fergus mac Róich","c2","Exiled champion and envoy","Fighter",10,"Morrígan","A warrior with ties to both Emain and Cruachan. His personal honour complicates the feud between the two courts; he can serve as mediator or muster commander.","táin"],
["Fionn mac Cumhaill","m3","Independent captain of the Fianna","Ranger",10,"Lugh","A roaming leader of hunters and oath-bound protectors, not a territorial ruler. His companies patrol roads by contract and are reluctant to become another king's standing army.","fionn"],
["Indech of the Deep","f1","Fomorian emissary and rival sea-king","",0,"Balor","A supernatural lord from the older mythic traditions, neither Northman nor mortal culture. His allegiance to Balor is uneasy; he governs the offshore Sea March as a named regent.","mag"],
["Balor of the Evil Eye","f1","Overlord beyond the western sea","",0,"Balor","The ancient Fomorian sovereign whose destructive gaze survives in curses and forbidden manifestations. His direct confrontation belongs to the later campaign, not a starting army unit. His sea-court does not occupy an ordinary Irish province.","mag"]
];
const contacts=[
["Nordheim","u7","North Channel","Longships, timber, iron; jarldoms, not one empire."],["Nordheim","l1","Irish Sea and North Atlantic routes","Silver, craft goods and political envoys."],["Cymru","l7","Dyfed coast","Cymric traders, fosterage, bow companies and sea crossings."],["Anglia & Normandia","l8","Bannow landing","Marcher charter, mercenary recruitment and prospective land grants."],["Stone Empire of Roma","m7","Roman Britain and continental trade","Fortified treaty settlement, church mission, imperial charters and import duty."],["Caledonia","u7","Rathlin–Kintyre–Dunadd","Gaelic cross-channel kin, Pictish envoys and scout companies."],["Fomorian Deep","f1","Tory beyond the northern headland","Offshore mythic threat, tribute fleets, not Nordheim."],["Tír na nÓg","c5","Western sea / mound passages","Unstable supernatural passage, not normal naval travel."]
];
function create(atlas){let w=D.make({name:"Opening",blood:0,rp:0,gb:0,p:atlas.find(x=>x.id==="c2").pop,holdings:{Law:0,Guild:0,Temple:0,Source:0},loyalty:2,province:"c2",actions:0},atlas,0,0);w.domains=[];w.holdings=[];w.atlasEdition=1;w.npcMigrated=true;let ids={};for(let r of realms){let d=D.addDomain(w,{name:r.name,regent:r.regent,blood:r.blood,rp:r.blood,gb:r.gb,court:r.court,cha:r.class==="Bard"?3:2});ids[r.code]=d.id;d.atlasCode=r.code;d.lineage=r.lineage;d.faith=r.faith;d.culture=r.culture;d.regentClass=r.class;d.regentLevel=r.level;d.seat=r.seat;d.corruption=r.code==="cairns"?4:0;d.caster={class:["Druid","Bard","Cleric","Wizard","Sorcerer"].includes(r.class)?r.class:"None",level:r.level,mod:3,pb:r.level>=9?4:3,skill:r.level>=9?7:6};}
for(let r of realms){let d=D.domain(w,ids[r.code]);N.setProfile(d,{mode:["mide","connacht","ulaid","cairns","march","roman","deep"].includes(r.code)?"Assisted":"Automatic",personality:r.personality,culture:r.culture,skill:r.level>=9?5:4,reserve:r.court===2?6:4,goal:r.goal,rival:ids[r.rival]||"",focus:r.seat});}
for(let p of w.provinces){let def=provinces[p.id];if(!def)throw Error("Missing atlas province "+p.id);p.owner=ids[def[0]];p.loyalty={};p.loyalty[p.owner]=["c3","l8","m7"].includes(p.id)?2:3;for(let row of holdings[p.id]||[]){for(let [i,t] of ["Law","Guild","Temple","Source"].entries())if(row[i+1]>0){w.holdings.push({id:D.id(w,"h"),owner:ids[row[0]],province:p.id,type:t,rank:row[i+1],suppressed:false});p.loyalty[ids[row[0]]]??=2;}}}
for(let [a,b,k] of crossings)w.edges.push({id:D.id(w,"e"),a,b,type:k==="sea"?"Sea":"Land",road:k==="road",difficult:k==="rough",closed:false});
for(let [p,o,t,r] of assets)w.assets.push({id:D.id(w,"a"),province:p,owner:ids[o],type:t,rank:r});
for(let [o,p,n,k] of units)for(let i=0;i<k;i++)D.unit(w,ids[o],p,n);
for(let [a,b,t,note] of diplomacy)w.agreements.push({id:D.id(w,"g"),a:ids[a],b:ids[b],type:t,gb:0,rp:0,active:true,note});
for(let [a,p,b,q,path] of trade){let x=D.holding(w,ids[a],p,"Guild"),y=D.holding(w,ids[b],q,"Guild");if(!x||!y||x.rank<2||y.rank<2||path.some((v,i)=>i&&!(D.edge(w,path[i-1],v)?.road||D.edge(w,path[i-1],v)?.type==="Sea")))continue;if([x,y].some(h=>w.routes.filter(r=>r.ends.includes(h.id)).length>=Math.floor(h.rank/2)))continue;let r={id:D.id(w,"r"),ends:[x.id,y.id],owners:[x.owner,y.owner],path,suspended:false};if(D.routeOpen(w,r))w.routes.push(r)}
for(let [o,a,b] of [["circle","m3","m1"],["grove","m2","m4"],["connacht","c2","c1"]]){let path=[a,b];if(D.edge(w,a,b)&&D.rank(w,ids[o],a,"Source")&&D.rank(w,ids[o],b,"Source"))w.leys.push({id:D.id(w,"l"),owner:ids[o],path});}
for(let d of w.domains.filter(d=>d.caster.class!=="None")){let spells=realmsFor(d,w);d.known=spells.slice(0,Math.min(3,d.caster.mod+d.caster.pb));d.ritualChannels={};for(let n of d.known){let r=globalRealms().find(r=>r[0]===n);let ch=["Temple","Source"].find(t=>D.spellAccess(w,d,d.seat,r,t));if(ch)d.ritualChannels[n]=ch}}
Heritage.install(w);Politics.install(w);if(typeof NPCProfiles!=="undefined")NPCProfiles.install(w);if(typeof ChapterOne!=="undefined")ChapterOne.installWorld(w,true);w.openingTitle="Year of the Empty Crown";D.report(w,"Imbolc: the High Crown lies vacant. The territories and their rival domains begin the chronicle.");if(!D.validate(w,atlas))throw Error("Atlas opening position violates ledger invariants.");return w}
function globalRealms(){return realmCatalog()} // realm catalog from outer inline script, passed via bridge below.
function realmsFor(d,w){let eligible=globalRealms().filter(r=>D.spellAccess(w,d,d.seat,r)).map(r=>r[0]);let special={connacht:["Sacred assembly","Mist over the marches","Silver into tribute"],circle:["Crown of the land","Raise the sacred wood","Omen of the land"],grove:["Call the Otherworld host","Bound earth","Unweave realm ritual"],church:["Consecrate the border","Sacred assembly","Mend the host"],cairns:["Ruin of Balor","Call the Otherworld host","Wall of thorns"],aran:["Winds of Manannán","Omen of the land","Mist over the marches"],iarmumu:["Raise the sacred wood","Wall of thorns","Omen of the land"],cashel:["Bless the harvest","Sacred assembly","Consecrate the border"],brega:["Bless the harvest","Sacred assembly","Omen of the land"]}[d.atlasCode]||[];return [...new Set([...special.filter(x=>eligible.includes(x)),...eligible])] }
function realmCatalog(){return atlasRitualCatalog}
function migrate(w,atlas){if(!w||!Array.isArray(w.provinces))return;for(let p of atlas)if(!w.provinces.some(q=>q.id===p.id))w.provinces.push({id:p.id,rank:p.pop,owner:"",occupier:"",loyalty:{}});if(w.atlasEdition&&!w.heritageEdition){let p=D.province(w,"f1");if(!domainByCode(w,"deep")&&p&&!p.owner){let r=realms.find(x=>x.code==="deep"),d=D.addDomain(w,{name:r.name,regent:r.regent,blood:r.blood,rp:r.blood,gb:r.gb,court:r.court,cha:3});Object.assign(d,{atlasCode:r.code,lineage:r.lineage,faith:r.faith,culture:r.culture,regentClass:r.class,regentLevel:r.level,seat:r.seat,corruption:0,caster:{class:"Sorcerer",level:12,mod:3,pb:4,skill:7}});N.setProfile(d,{mode:"Assisted",personality:"Warlord",culture:"Mixed",skill:5,reserve:6,goal:r.goal,rival:domainByCode(w,"conaill")?.id||"",focus:"f1"});p.owner=d.id;p.loyalty[d.id]=3;for(let [i,t] of ["Law","Guild","Temple","Source"].entries())w.holdings.push({id:D.id(w,"h"),owner:d.id,province:p.id,type:t,rank:holdings.f1[0][i+1],suppressed:false});for(let [a,b,k] of crossings.filter(x=>x.includes("f1")))if(!D.edge(w,a,b))w.edges.push({id:D.id(w,"e"),a,b,type:"Sea",road:false,difficult:false,closed:false});for(let [p,o,t,r] of assets.filter(a=>a[0]==="f1"))w.assets.push({id:D.id(w,"a"),province:p,owner:d.id,type:t,rank:r});for(let [a,b,t,note] of diplomacy.filter(x=>x[0]==="deep")){let other=domainByCode(w,b);if(other)w.agreements.push({id:D.id(w,"g"),a:d.id,b:other.id,type:t,gb:0,rp:0,active:true,note})}d.known=["Call the Otherworld host","Mist over the marches","Wall of thorns"];d.ritualChannels=Object.fromEntries(d.known.map(n=>[n,"Source"]));}Heritage.install(w)}Politics.install(w);Politics.sync(w);if(typeof NPCProfiles!=="undefined")NPCProfiles.install(w)}
function domainByCode(w,code){return w.domains.find(d=>d.atlasCode===code)}
return {realms,provinces,holdings,crossings,assets,units,diplomacy,trade,cursed,figures,contacts,references,create,migrate};
})();

