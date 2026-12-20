/* Original fictional families and political institutions for the opening chronicle.
   Successor, Law, Guild, Temple, Source; loyal interest and opposition with demand. */
const PoliticalData={
ailech:["Fergal of Grianán","Brehon Eochaid Rowan","Mór of the Foyle","Priestess Lassar","Draoi Colmán","Rowan Shield Kin","Recognise Áed's northern precedence","Free Foyle Pilots","Keep ferry and cattle tolls low"],
conaill:["Rónán White-Stag","Brehon Bríg of Fanad","Pilot Aifric","Keeper Nuala of Tory","Draoi Sénan","White Stag Kindred","Preserve independent coastal lordship","Tory Boat Assembly","Protect pilots and island safe conduct"],
ulaid:["Cormac Cond Longas","Sencha the Judge","Deirdre of the Bann Market","Macha's Keeper Leborcham","Cathbad","Red Branch Oath-Kin","Defend Emain and its champions","Bann Freeholders","Oppose tribute and the Connacht war"],
airgialla:["Orla Three-Oaths","Judge Dallán of the Lakes","Cairenn Ferrytoll","Keeper Bé Binn","Draoi Aongus of the Drumlin","Three Oath Houses","Maintain the federation's neutrality","Ford Moot","Resist hostage levies from northern kings"],
riata:["Aedan mac Erc","Brehon Fergus of the Glens","Pilot Eógan of the Glens","Keeper Fionnuala","Draoi Maolán","Two Shores Kindred","Protect the Alba crossings","Rathlin Pilots","Resist closed sea lanes and naval tolls"],
connacht:["Findabair of Cruachan","Brehon Uathach","Ailill mac Máta","Priestess Fedelm","Draoi Cethlenn of the Mound","Cruachan Royal Household","Secure the national assembly","Western Cattle Moot","Resist war levies and cursed tribute"],
maine:["Tadhg Hazel-Ford","Brehon Dúngaile","Mór of the Suck","Keeper Boand","Draoi Ailbhe","Hazel Ford Houses","Protect independent Shannon rights","Suck Ferrymen","Keep river access affordable"],
conmaicne:["Ríona Storm-Oak","Brehon Breasal","Nia of Killary","Keeper Muirgheal","Draoi Art of the Bog","Oak Moot","Protect clan self-government","Sacred Bog Keepers","Prevent intrusive roads and mining"],
aran:["Liadan Cliff-Gate","Judge Crítán","Pilot Ailís of Árainn","Keeper Bé Chuille","Draoi Senach","Cliff Gate Wardens","Protect the Otherworld gate","Island Boat Moot","Keep fishing and coast trade open"],
mide:["Niall of Temair","Brehon Fintan","Gráinne of Tailtiu","Keeper Étaín of Tara","Draoi Cuan","Five Roads Household","Seek recognition of Tara's authority","Tailtiu Free Moot","Protect the elective assembly against hereditary High Kingship"],
brega:["Suibne Boyne","Brehon Tómmán","Dervla of the Grain Road","Keeper Bairbre","Draoi Nuadu","Boyne Crown Kin","Preserve Brega's independent kingship","River Charter Guild","Retain trade concessions without foreign annexation"],
laigin:["Murchad of Ailinne","Brehon Eithne of Lifi","Cian of the Timber Road","Keeper Bríg of Ailinne","Draoi Ruarc","Ailinne Royal Guard","Preserve northern Laigin precedence","Liffey Toll Moot","Secure access to Dubhlinn without double tolls"],
chenn:["Aoife of the Slaney","Brehon Mael Brigte","Torcán Shipbroker","Keeper Aednat","Draoi Bran of the Slaney","Slaney Restoration Kin","Restore Leinster precedence","Free Slaney Landholders","Limit Marcher land concessions"],
osraige:["Cellach Black-Thorn","Brehon Síle of the Nore","Gilla of the Barrow","Keeper Brénainn of the Nore","Draoi Conall","Black Thorn Kindred","Preserve buffer kingdom independence","Nore Crossing Assembly","Prevent expensive border campaigns"],
cashel:["Donncha of Cashel","Brehon Fiachra","Mór of the Golden Fair","Priestess Gormlaith","Draoi Eógan","Golden Ram Houses","Defend Cashel's ritual precedence","Galtee Free Clans","Resist road and muster dues"],
dalcais:["Murchad of Cenn Corad","Brehon Cennétig","Orla of the Shannon","Keeper Gormfhlaith","Draoi Mathgamain","Shannon Oath Kin","Recognise Brian as equal king","Estuary Boat Moot","Retain access to the estuary market"],
iarmumu:["Eoghan Mountain-Well","Brehon Bécán","Muirghein Copper-Market","Keeper Aednat of the Wells","Aedán of Locha Léin","Mountain Well Wardens","Protect sanctuary autonomy","Lake Herdsmen","Oppose intrusive Cashel levies"],
loigde:["Rónán Copper-Shore","Brehon Cormac of Beara","Mór Copperhand","Keeper Bé Finn","Draoi Iollan","Copper Shore Council","Secure the metal trade","Western Fishers","Defend communal fishing grounds"],
deisi:["Erc Reed-Spear","Brehon Lugaid of the Suir","Catríona Ferrymist","Keeper Bríg of the Reeds","Draoi Maol Íosa","Reed Spear Houses","Keep river ferries independent","Blackwater Freeholders","Prevent charter encroachment"],
norseD:["Sven Silver-Hand","Law-speaker Áslaug","Ketill Mintmaster","Godspeaker Rúna","Seer Ragnhild","Silver Sail Oath-Band","Defend an open harbour by sea power","Gaelic Ford Guild","Lower mint and ford tolls"],
norseL:["Svanhild River-Wolf","Law-speaker Torsten","Máire River-Merchant","Godspeaker Yrsa","Seer Eydís","River-Wolf Ship Kin","Keep estuary fleets independent","Shannon Craft Moot","Prevent toll wars with Brian"],
norseW:["Eirik Red-Sail","Law-speaker Asta","Hrafn of the Suir","Godspeaker Signe","Seer Thyra","Red Sail Captains","Maintain harbour autonomy","Imperial Merchant Quarter","Secure chartered worship and trade"],
norseC:["Ingrid of the Lee","Law-speaker Dúbhán","Bodil Marsh-Merchant","Keeper Sæunn","Seer Eithne of the Lee","Lee Free Captains","Maintain shared harbour rule","Grove Market Moot","Protect land shrines and cheap market access"],
roman:["Tribune Marcus Vibius","Centurion Marcia Aquila","Factor Julia Crispina","Deacon Decimus","Archivist Livia","Charter Veterans","Extend Roman civic protection and land grants","Treaty Traders","Preserve Brega's consent and avoid expensive expansion"],
march:["Sir Robert de la Roche","Bailiff Agnès de Bray","Factor Martin of Bannow","Brother Odo","Sister Alix","Sea Gate Household","Obtain an inheritable Marcher charter","Bannow Settler Moot","Keep peace with Gaelic neighbours and retain rents"],
wex:["Rurik of the Slaney","Law-speaker Niamh","Hildr Salt-Merchant","Godspeaker Signý","Seer Mael Muire","Slaney Swan Captains","Preserve the independent port","Fish Quay Guild","Seek neutral passage and low tolls"],
circle:["Draoi Eithne of the Fire","Brehon Eochaid of Uisneach","Keeper Colcu of the Fair","Fili Ailill of the Flame","Draoi Scáthach of the Stone","Sacred Fire College","Preserve the neutral sanctuary","Assembly Pilgrims","Keep the sacred assembly open to all courts"],
grove:["Draoi Aengus White-Mound","Judge Fiach of the Boyne","Mór Mound-Fair","Keeper Cliodhna","Draoi Niall of Knowth","White Mound College","Close corrupted mound passages","Boyne Pilgrim Moot","Maintain river access and ritual safeguards"],
church:["Archdeacon Helena","Brother Cassian","Sister Lucia the Almoner","Canon Máel Pátraic","Brother Ciarán of the Wells","Mission Synod","Establish protected houses of worship","Gaelic Convert Fellowship","Avoid forced conversions and protect local customs"],
cymry:["Rhys ap Owain","Gwenllian ferch Madog","Iorwerth Bowyer","Keeper Angharad","Seer Gwalchmai","Yew Bow Compact","Secure independent bow contracts","Dyfed Merchant Fellowship","Preserve Irish Sea trade and civilian safety"],
picts:["Brude of the Deer Stone","Judge Talorc","Eithne of the Channel","Keeper Uurad","Stone-reader Nectan","Sign-Stone Scouts","Protect frontier kin and scouting rights","Channel Kin Moot","Resist tolls and foreign garrisons"],
cairns:["Fiach Hollow-Eye","Brehon Dubán of the Cairn","Nár the Tribute-Taker","Keeper Morc of the Broken Well","Draoi Súan Black-Hazel","Hollow Oath Host","Draw on the forbidden well and secure tribute","Broken Well Survivors","End extortion and free hostages"],
deep:["Goll of the Sea Steps","Judge Tethra of the Deep","Sea-captain Tuirbe","Keeper Bress of the Vault","Seer Cichol","Tide Host","Demand tribute for the offshore fortress","Unbound Oar Brotherhood","Resist Balor's overlordship and forced tribute"]
};
// Explicit fictional cross-realm relationships, not reconstructions of historical pedigrees.
const PoliticalTies=[
["ailech","regent","conaill","regent","Cousins","Their grandparents swore a western coastal inheritance compact.",1],
["airgialla","heir","ailech","heir","Foster-siblings","Raised at the same winter court; their elders distrust the bond.",1],
["riata","heir","picts","heir","Foster-siblings","A cross-channel upbringing binds both households.",1],
["connacht","regent","connacht","guild","Consorts","Co-rulers by marriage; Medb holds the current Standard action.",1],
["ulaid","heir","connacht","guild","Guest-oath","Cormac's exiled kin retain hospitality at Cruachan.",1],
["mide","heir","brega","heir","Cousins and rival claimants","Both claim descent from a shared Five Roads ancestor.",-1],
["laigin","regent","chenn","regent","Rival cousins","A disputed ancestral kingship divides the two houses.",-1],
["chenn","heir","march","heir","Betrothed","A prospective marriage would support contested land claims; it is not yet a grant.",1],
["cashel","regent","iarmumu","regent","Cousins","Western branches dispute the old Cashel succession.",-1],
["cashel","temple","dalcais","temple","Kinship","The two keepers are sisters despite the royal rivalry.",1],
["loigde","heir","norseC","heir","Betrothed","A coastal marriage promises mutual harbour access.",1],
["deisi","heir","cymry","guild","Foster-kin","A Dyfed fosterage recalls older cross-channel links.",1],
["norseD","heir","norseL","heir","Cousins","Their mothers belong to the same Nordheim ship-house.",1],
["norseW","guild","wex","guild","Trade rivals","Competing salt and ship-timber accounts have led to litigation.",-1],
["roman","law","church","law","Patron and former ward","The centurion sponsored Cassian's entry into the mission.",1],
["circle","heir","grove","heir","Initiation companions","Both were initiated at the same Bealtaine fire.",1],
["cairns","source","grove","source","Estranged apprentices","Súan was cast out for opening a prohibited mound passage.",-1],
["deep","regent","deep","heir","Sworn rivals","Goll will challenge Indech if the Tide Host falters.",-1]
];
// Named consorts or co-parents. These are unblooded unless an existing named figure supplies the record.
const PoliticalConsorts={
ailech:"Muirenn of the Foyle",conaill:"Eochaid of Fanad",ulaid:"Mugain of Emain",airgialla:"Dairine of the Three Fords",riata:"Eithne of Kintyre",connacht:"Ailill mac Máta",maine:"Donn of the Reed Ford",conmaicne:"Ailbhe of Killary",mide:"Róis of Tailtiu",brega:"Sadb of the Boyne",laigin:"Eithne of Dún Ailinne",chenn:"Mór of the Barrow",osraige:"Land of the Nore",cashel:"Máire of the Galtees",dalcais:"Bébinn of Cenn Corad",iarmumu:"Cairbre of the Lakes",loigde:"Muirchertach of Beara",deisi:"Conall of the Suir",norseD:"Ingeborg of the Mint",norseL:"Ulf the River Pilot",norseW:"Sigrun Red-Sail",norseC:"Diarmait of the Lee",march:"Hugues de la Roche",wex:"Einar Salt-Wind"
};
