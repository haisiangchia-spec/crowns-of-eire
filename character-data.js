/* SRD 5.2.1 class tables and a curated SRD spell/gear catalogue. All underlying mechanics are linked in the sheet. */
const CharacterData=(()=>{
const skills={Acrobatics:"Dex","Animal Handling":"Wis",Arcana:"Int",Athletics:"Str",Deception:"Cha",History:"Int",Insight:"Wis",Intimidation:"Cha",Investigation:"Int",Medicine:"Wis",Nature:"Int",Perception:"Wis",Performance:"Cha",Persuasion:"Cha",Religion:"Int","Sleight of Hand":"Dex",Stealth:"Dex",Survival:"Wis"};
const A=["Str","Dex","Con","Int","Wis","Cha"];
const classRows={
// Hit die; primary order; saves; number of skills; eligible list; weapons; armour; cash; subclass; spell ability; progression.
Fighter:[10,"Str Dex Con","Str Con",2,"Acrobatics,Animal Handling,Athletics,History,Insight,Intimidation,Persuasion,Perception,Survival","Martial","Heavy Shield",155,"Champion","","none"],
Druid:[8,"Wis Con Dex","Int Wis",2,"Arcana,Animal Handling,Insight,Medicine,Nature,Perception,Religion,Survival","Simple","Light Shield",50,"Circle of the Land","Wis","full"],
Bard:[8,"Cha Dex Con","Dex Cha",3,"*","Simple","Light",90,"College of Lore","Cha","full"],
Barbarian:[12,"Str Con Dex","Str Con",2,"Animal Handling,Athletics,Intimidation,Nature,Perception,Survival","Martial","Medium Shield",75,"Path of the Berserker","","none"],
Ranger:[10,"Dex Wis Con","Str Dex",3,"Animal Handling,Athletics,Insight,Investigation,Nature,Perception,Stealth,Survival","Martial","Medium Shield",150,"Hunter","Wis","half"],
Rogue:[8,"Dex Con Cha","Dex Int",4,"Acrobatics,Athletics,Deception,Insight,Intimidation,Investigation,Perception,Persuasion,Sleight of Hand,Stealth","Finesse or Light","Light",100,"Thief","","none"],
Cleric:[8,"Wis Con Str","Wis Cha",2,"History,Insight,Medicine,Persuasion,Religion","Simple","Medium Shield",110,"Life Domain","Wis","full"],
Paladin:[10,"Str Cha Con","Wis Cha",2,"Athletics,Insight,Intimidation,Medicine,Persuasion,Religion","Martial","Heavy Shield",150,"Oath of Devotion","Cha","half"],
Wizard:[6,"Int Con Dex","Int Wis",2,"Arcana,History,Insight,Investigation,Medicine,Nature,Religion","Simple","None",55,"Evoker","Int","full"],
Sorcerer:[6,"Cha Con Dex","Con Cha",2,"Arcana,Deception,Insight,Intimidation,Persuasion,Religion","Simple","None",50,"Draconic Sorcery","Cha","full"],
Warlock:[8,"Cha Con Dex","Wis Cha",2,"Arcana,Deception,History,Intimidation,Investigation,Nature,Religion","Simple","Light",100,"Fiend Patron","Cha","pact"],
Monk:[8,"Dex Wis Con","Str Dex",2,"Acrobatics,Athletics,History,Insight,Religion,Stealth","Monk","None",50,"Warrior of the Open Hand","","none"]
};
const classes=Object.fromEntries(Object.entries(classRows).map(([k,r])=>[k,{die:r[0],prime:r[1].split(" "),saves:r[2].split(" "),n:r[3],skills:r[4]==="*"?Object.keys(skills):r[4].split(","),weapons:r[5],armor:r[6],gold:r[7],subclass:r[8],ability:r[9],magic:r[10]}]));
const full=["2","3","42","43","432","433","4331","4332","43331","43332","433321","433321","4333211","4333211","43332111","43332111","433321111","433331111","433332111","433332211"].map(s=>[...s].map(Number));
const half=["2","2","3","3","42","42","43","43","432","432","433","433","4331","4331","4332","4332","43331","43331","43332","43332"].map(s=>[...s].map(Number));
const prepared={full:[4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],half:[2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],Wizard:[4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,21,22,23,24,25],Warlock:[2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15]};
const XP=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
const feats=["Alert","Savage Attacker","Skilled","Magic Initiate (Druid)","Magic Initiate (Cleric)","Magic Initiate (Wizard)","Musician","Crafter","Healer","Lucky","Tough"];
const tools=["Alchemist’s Supplies","Calligrapher's Supplies","Carpenter's Tools","Cartographer's Tools","Cook’s Utensils","Disguise Kit","Forgery Kit","Herbalism Kit","Leatherworker's Tools","Mason's Tools","Navigator's Tools","Smith's Tools","Thieves’ Tools","Woodcarver’s Tools","Dice Set","Dragonchess Set","Harp","Lyre","Flute","Drum","Lute","Horn"];
// item: GP, damage, damage type, category, properties, mastery
const weapons={
"Spear":[1,"1d6","Piercing","Simple","Thrown 20/60, Versatile 1d8","Sap"],
"Javelin":[.5,"1d6","Piercing","Simple","Thrown 30/120","Slow"],
"Pike":[5,"1d10","Piercing","Martial","Heavy, Reach, Two-Handed","Push"],
"Longsword":[15,"1d8","Slashing","Martial","Versatile 1d10","Sap"],
"Shortsword":[10,"1d6","Piercing","Martial","Finesse, Light","Vex"],
"Dagger":[2,"1d4","Piercing","Simple","Finesse, Light, Thrown 20/60","Nick"],
"Battleaxe":[10,"1d8","Slashing","Martial","Versatile 1d10","Topple"],
"Greataxe":[30,"1d12","Slashing","Martial","Heavy, Two-Handed","Cleave"],
"Greatsword":[50,"2d6","Slashing","Martial","Heavy, Two-Handed","Graze"],
"Handaxe":[5,"1d6","Slashing","Simple","Light, Thrown 20/60","Vex"],
"Quarterstaff":[.2,"1d6","Bludgeoning","Simple","Versatile 1d8","Topple"],
"Greatclub":[.2,"1d8","Bludgeoning","Simple","Two-Handed","Push"],
"Mace":[5,"1d6","Bludgeoning","Simple","","Sap"],
"Sling":[.1,"1d4","Bludgeoning","Simple","Ranged, 30/120","Slow"],
"Longbow":[50,"1d8","Piercing","Martial","Ranged, Heavy, Two-Handed, 150/600","Slow"],
"Shortbow":[25,"1d6","Piercing","Simple","Ranged, Two-Handed, 80/320","Vex"],
"Light Crossbow":[25,"1d8","Piercing","Simple","Ranged, Loading, Two-Handed, 80/320","Slow"],
"Heavy Crossbow":[50,"1d10","Piercing","Martial","Ranged, Heavy, Loading, Two-Handed, 100/400","Push"],
"Lance":[10,"1d10","Piercing","Martial","Heavy, Reach, Two-Handed (unless mounted)","Topple"],
"Trident":[5,"1d8","Piercing","Martial","Thrown 20/60, Versatile 1d10","Topple"],
"Scimitar":[25,"1d6","Slashing","Martial","Finesse, Light","Nick"],
"Rapier":[25,"1d8","Piercing","Martial","Finesse","Vex"],
"Sickle":[1,"1d4","Slashing","Simple","Light","Nick"],
"Flail":[10,"1d8","Bludgeoning","Martial","","Sap"],
"Club":[.1,"1d4","Bludgeoning","Simple","Light","Slow"]
};
const armor={"Padded Armor":[5,11,"Light",99,0,true],"Leather Armor":[10,11,"Light",99,0,false],"Studded Leather Armor":[45,12,"Light",99,0,false],"Hide Armor":[10,12,"Medium",2,0,false],"Chain Shirt":[50,13,"Medium",2,0,false],"Scale Mail":[50,14,"Medium",2,0,true],"Breastplate":[400,14,"Medium",2,0,false],"Half Plate Armor":[750,15,"Medium",2,0,true],"Ring Mail":[30,14,"Heavy",0,0,true],"Chain Mail":[75,16,"Heavy",0,13,true],"Splint Armor":[200,17,"Heavy",0,15,true],"Plate Armor":[1500,18,"Heavy",0,15,true],"Shield":[10,2,"Shield",0,0,false]};
const gear={"Explorer’s Pack":10,"Dungeoneer’s Pack":12,"Priest’s Pack":33,"Scholar’s Pack":40,"Entertainer’s Pack":40,"Arcane Focus":10,"Druidic Focus":5,"Holy Symbol":5,"Component Pouch":25,"Spellbook":50,"Arrows (20)":1,"Bolts (20)":1,"Sling Bullets (20)":.04,"Quiver":1,"Rations (1 day)":.5,"Rope":1,"Torch":.01,"Bedroll":1,"Healer’s Kit":5,"Herbalism Kit":5,"Thieves’ Tools":25,"Harp":20,"Lyre":30,"Flute":2,"Drum":6,"Potion of Healing":50,"Clothes":.5};
const spellRows=[
[0,"Druidcraft","Druid"],[0,"Guidance","Cleric Druid"],[0,"Shillelagh","Druid"],[0,"Produce Flame","Druid"],[0,"Thorn Whip","Druid"],[0,"Resistance","Cleric Druid"],[0,"Sacred Flame","Cleric"],[0,"Thaumaturgy","Cleric"],[0,"Spare the Dying","Cleric Druid"],[0,"Light","Bard Cleric Sorcerer Wizard"],[0,"Mage Hand","Bard Sorcerer Warlock Wizard"],[0,"Minor Illusion","Bard Sorcerer Warlock Wizard"],[0,"Prestidigitation","Bard Sorcerer Warlock Wizard"],[0,"Vicious Mockery","Bard"],[0,"Message","Bard Druid Sorcerer Wizard"],[0,"Mending","Bard Cleric Druid Sorcerer Wizard"],[0,"Fire Bolt","Sorcerer Wizard"],[0,"Ray of Frost","Sorcerer Wizard"],[0,"Shocking Grasp","Sorcerer Wizard"],[0,"Eldritch Blast","Warlock"],[0,"Chill Touch","Sorcerer Warlock Wizard"],[0,"True Strike","Bard Sorcerer Warlock Wizard"],[0,"Poison Spray","Druid Sorcerer Warlock Wizard"],[0,"Acid Splash","Sorcerer Wizard"],[0,"Dancing Lights","Bard Sorcerer Wizard"],
[1,"Healing Word","Bard Cleric Druid"],[1,"Cure Wounds","Bard Cleric Druid Paladin Ranger"],[1,"Bless","Cleric Paladin"],[1,"Heroism","Bard Paladin"],[1,"Entangle","Druid Ranger"],[1,"Faerie Fire","Bard Druid"],[1,"Fog Cloud","Druid Ranger Sorcerer Wizard"],[1,"Goodberry","Druid Ranger"],[1,"Speak with Animals","Bard Druid Ranger Warlock"],[1,"Detect Magic","Bard Cleric Druid Paladin Ranger Sorcerer Wizard"],[1,"Longstrider","Bard Druid Ranger Wizard"],[1,"Magic Missile","Sorcerer Wizard"],[1,"Shield","Sorcerer Wizard"],[1,"Mage Armor","Sorcerer Wizard"],[1,"Burning Hands","Sorcerer Wizard"],[1,"Charm Person","Bard Druid Sorcerer Warlock Wizard"],[1,"Command","Bard Cleric Paladin"],[1,"Protection from Evil and Good","Cleric Druid Paladin Warlock Wizard"],[1,"Hex","Warlock"],[1,"Armor of Agathys","Warlock"],[1,"Hellish Rebuke","Warlock"],[1,"Sleep","Bard Sorcerer Wizard"],[1,"Disguise Self","Bard Sorcerer Wizard"],[1,"Thunderwave","Bard Druid Sorcerer Wizard"],[1,"Guiding Bolt","Cleric"],[1,"Sanctuary","Cleric"],[1,"Divine Smite","Paladin"],[1,"Hunter's Mark","Ranger"],[1,"Hail of Thorns","Ranger"],[1,"Create or Destroy Water","Cleric Druid"],[1,"Find Familiar","Wizard"],[1,"Comprehend Languages","Bard Sorcerer Warlock Wizard"],
[2,"Augury","Cleric Druid Wizard"],[2,"Barkskin","Druid Ranger"],[2,"Lesser Restoration","Bard Cleric Druid Paladin Ranger"],[2,"Moonbeam","Druid"],[2,"Pass without Trace","Druid Ranger"],[2,"Aid","Bard Cleric Druid Paladin Ranger"],[2,"Hold Person","Bard Cleric Druid Sorcerer Warlock Wizard"],[2,"Misty Step","Sorcerer Warlock Wizard"],[2,"Invisibility","Bard Sorcerer Warlock Wizard"],[2,"Shatter","Bard Sorcerer Warlock Wizard"],[2,"Scorching Ray","Sorcerer Wizard"],[2,"Mirror Image","Bard Sorcerer Warlock Wizard"],[2,"Web","Sorcerer Wizard"],[2,"Spiritual Weapon","Cleric"],[2,"Silence","Bard Cleric Ranger"],[2,"Find Steed","Paladin"],[2,"Zone of Truth","Bard Cleric Paladin"],[2,"Protection from Poison","Cleric Druid Paladin Ranger"],[2,"Darkness","Sorcerer Warlock Wizard"],[2,"Suggestion","Bard Sorcerer Warlock Wizard"],[2,"Animal Messenger","Bard Druid Ranger"],[2,"Enhance Ability","Bard Cleric Druid Ranger Sorcerer Wizard"],[2,"Flaming Sphere","Druid Wizard"],
[3,"Call Lightning","Druid"],[3,"Plant Growth","Bard Druid Ranger"],[3,"Remove Curse","Cleric Paladin Warlock Wizard"],[3,"Dispel Magic","Bard Cleric Druid Paladin Sorcerer Warlock Wizard"],[3,"Speak with Dead","Bard Cleric Wizard"],[3,"Counterspell","Sorcerer Warlock Wizard"],[3,"Fireball","Sorcerer Wizard"],[3,"Lightning Bolt","Sorcerer Wizard"],[3,"Haste","Sorcerer Wizard"],[3,"Fly","Sorcerer Warlock Wizard"],[3,"Revivify","Cleric Druid Paladin Ranger"],[3,"Spirit Guardians","Cleric"],[3,"Mass Healing Word","Bard Cleric"],[3,"Hypnotic Pattern","Bard Sorcerer Warlock Wizard"],[3,"Fear","Bard Sorcerer Warlock Wizard"],[3,"Daylight","Cleric Druid Paladin Ranger Sorcerer"],[3,"Protection from Energy","Cleric Druid Ranger Sorcerer Wizard"],[3,"Magic Circle","Cleric Paladin Warlock Wizard"],
[4,"Divination","Cleric Druid Wizard"],[4,"Freedom of Movement","Bard Cleric Druid Ranger"],[4,"Banishment","Cleric Paladin Sorcerer Warlock Wizard"],[4,"Dimension Door","Bard Sorcerer Warlock Wizard"],[4,"Polymorph","Bard Druid Sorcerer Wizard"],[4,"Wall of Fire","Druid Sorcerer Wizard"],[4,"Blight","Druid Sorcerer Warlock Wizard"],[4,"Death Ward","Cleric Paladin"],[4,"Greater Invisibility","Bard Sorcerer Wizard"],[4,"Stoneskin","Druid Ranger Sorcerer Wizard"],[4,"Locate Creature","Bard Cleric Druid Paladin Ranger Wizard"],
[5,"Geas","Bard Cleric Druid Paladin Wizard"],[5,"Commune with Nature","Druid Ranger"],[5,"Scrying","Bard Cleric Druid Warlock Wizard"],[5,"Raise Dead","Bard Cleric Paladin"],[5,"Greater Restoration","Bard Cleric Druid Ranger"],[5,"Mass Cure Wounds","Bard Cleric Druid"],[5,"Hold Monster","Bard Sorcerer Warlock Wizard"],[5,"Telekinesis","Sorcerer Wizard"],[5,"Cone of Cold","Druid Sorcerer Wizard"],[5,"Wall of Stone","Druid Sorcerer Wizard"],[5,"Dispel Evil and Good","Cleric Paladin"],[5,"Flame Strike","Cleric"],[5,"Insect Plague","Cleric Druid Sorcerer"],[5,"Dream","Bard Warlock Wizard"],[5,"Swift Quiver","Ranger"],
[6,"Heal","Cleric Druid"],[6,"Heroes' Feast","Bard Cleric Druid"],[6,"Harm","Cleric"],[6,"True Seeing","Bard Cleric Sorcerer Warlock Wizard"],[6,"Disintegrate","Sorcerer Wizard"],[6,"Chain Lightning","Sorcerer Wizard"],[6,"Sunbeam","Cleric Druid Sorcerer Wizard"],[6,"Eyebite","Bard Sorcerer Warlock Wizard"],[6,"Mass Suggestion","Bard Sorcerer Warlock Wizard"],[6,"Transport via Plants","Druid"],
[7,"Regenerate","Bard Cleric Druid"],[7,"Resurrection","Bard Cleric"],[7,"Plane Shift","Cleric Druid Sorcerer Warlock Wizard"],[7,"Teleport","Bard Sorcerer Wizard"],[7,"Fire Storm","Cleric Druid Sorcerer"],[7,"Finger of Death","Sorcerer Warlock Wizard"],[7,"Forcecage","Bard Warlock Wizard"],
[8,"Control Weather","Cleric Druid Wizard"],[8,"Earthquake","Cleric Druid Sorcerer"],[8,"Sunburst","Cleric Druid Sorcerer Wizard"],[8,"Dominate Monster","Bard Sorcerer Warlock Wizard"],[8,"Power Word Stun","Bard Sorcerer Warlock Wizard"],[8,"Mind Blank","Bard Wizard"],
[9,"Mass Heal","Cleric"],[9,"True Resurrection","Cleric Druid"],[9,"Shapechange","Druid Wizard"],[9,"Foresight","Bard Druid Warlock Wizard"],[9,"Power Word Kill","Bard Sorcerer Warlock Wizard"],[9,"Wish","Sorcerer Wizard"],[9,"Meteor Swarm","Sorcerer Wizard"],[9,"Prismatic Wall","Wizard"],[9,"True Polymorph","Bard Warlock Wizard"]
];
const spells=spellRows.map(([level,name,c])=>({level,name,classes:c.split(" ")}));
const features={
Fighter:{1:"Fighting Style; Second Wind; Weapon Mastery",2:"Action Surge; Tactical Mind",5:"Extra Attack; Tactical Shift",9:"Indomitable; Tactical Master",11:"Two Extra Attacks",13:"Studied Attacks",17:"Action Surge and Indomitable improvements",20:"Three Extra Attacks"},
Druid:{1:"Spellcasting; Druidic; Primal Order",2:"Wild Shape; Wild Companion",5:"Wild Resurgence",7:"Elemental Fury",15:"Improved Elemental Fury",18:"Beast Spells",20:"Archdruid"},
Bard:{1:"Bardic Inspiration; Spellcasting",2:"Expertise; Jack of All Trades",5:"Font of Inspiration",7:"Countercharm",9:"Expertise",10:"Magical Secrets",18:"Superior Inspiration",20:"Words of Creation"},
Barbarian:{1:"Rage; Unarmored Defense; Weapon Mastery",2:"Danger Sense; Reckless Attack",3:"Primal Knowledge",5:"Extra Attack; Fast Movement",7:"Feral Instinct; Instinctive Pounce",9:"Brutal Strike",11:"Relentless Rage",13:"Improved Brutal Strike",15:"Persistent Rage",17:"Improved Brutal Strike",18:"Indomitable Might",20:"Primal Champion"},
Ranger:{1:"Spellcasting; Favored Enemy; Weapon Mastery",2:"Deft Explorer; Fighting Style",5:"Extra Attack",6:"Roving",9:"Expertise",10:"Tireless",13:"Relentless Hunter",14:"Nature’s Veil",17:"Precise Hunter",18:"Feral Senses",20:"Foe Slayer"},
Rogue:{1:"Expertise; Sneak Attack; Thieves’ Cant; Weapon Mastery",2:"Cunning Action",3:"Steady Aim",5:"Cunning Strike; Uncanny Dodge",6:"Expertise",7:"Evasion; Reliable Talent",11:"Improved Cunning Strike",14:"Devious Strikes",15:"Slippery Mind",18:"Elusive",20:"Stroke of Luck"},
Cleric:{1:"Spellcasting; Divine Order",2:"Channel Divinity",5:"Sear Undead",7:"Blessed Strikes",10:"Divine Intervention",14:"Improved Blessed Strikes",20:"Greater Divine Intervention"},
Paladin:{1:"Lay on Hands; Spellcasting; Weapon Mastery",2:"Fighting Style; Paladin’s Smite",3:"Channel Divinity",5:"Extra Attack; Faithful Steed",6:"Aura of Protection",9:"Abjure Foes",10:"Aura of Courage",11:"Radiant Strikes",14:"Restoring Touch",18:"Aura Expansion"},
Wizard:{1:"Spellcasting; Ritual Adept; Arcane Recovery",2:"Scholar",5:"Memorize Spell",18:"Spell Mastery",20:"Signature Spells"},
Sorcerer:{1:"Spellcasting; Innate Sorcery",2:"Font of Magic; Metamagic",5:"Sorcerous Restoration",7:"Sorcery Incarnate",10:"Metamagic",17:"Metamagic",20:"Arcane Apotheosis"},
Warlock:{1:"Eldritch Invocations; Pact Magic",2:"Magical Cunning",9:"Contact Patron",11:"Mystic Arcanum (6)",13:"Mystic Arcanum (7)",15:"Mystic Arcanum (8)",17:"Mystic Arcanum (9)",20:"Eldritch Master"},
Monk:{1:"Martial Arts; Unarmored Defense",2:"Monk’s Focus; Unarmored Movement; Uncanny Metabolism",3:"Deflect Attacks",4:"Slow Fall",5:"Extra Attack; Stunning Strike",6:"Empowered Strikes",7:"Evasion",9:"Acrobatic Movement",10:"Heightened Focus; Self-Restoration",13:"Deflect Energy",14:"Disciplined Survivor",15:"Perfect Focus",18:"Superior Defense",20:"Body and Mind"}
};
return {A,skills,classes,full,half,prepared,XP,feats,tools,weapons,armor,gear,spells,features}
})();
