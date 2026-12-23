/* Seasonal Chronicle: manuscript, revelation, adjudication and idempotent world transitions.
   Player handouts contain only material actually revealed; the static app is not an access-control system. */
/* XP encounter audit: authored values use the D&D 2024 level/difficulty budgets.
   Fractions allocate part of a linked larger objective; multiple equivalents mark distinct major achievements.
   Nominal adventure level is fixed, never scaled to a hero's current level. */
const CampaignXP=(()=>{
const budgets=[null,[50,75,100],[100,150,200],[150,225,400],[250,375,500],[500,750,1100],[600,1000,1400],[750,1300,1700],[1000,1700,2100],[1300,2000,2600],[1600,2300,3100],[1900,2900,4100],[2200,3700,4700],[2600,4200,5400],[2900,4900,6200],[3300,5400,7800],[3800,6100,9800],[4500,7200,11700],[5000,8700,14200],[5500,10700,17200],[6400,13200,22000]];
const audit={
 "s101":[1,"0",1], // Ia1.i The Crown's oath
 "s101-voice":[1,"0",1], // Ia1.ii The Voice's oath
 "s101-flame":[1,"0",1], // Ia1.iii The Sacred Flame's oath
 "s101-objection":[1,"M",1], // Ia1.iv Eógan challenges the succession
 "s101-p2":[1,"0",1], // Ia1.v The moot's request
 "s101-ball":[1,"0",1], // Ia2.i The Crown takes the floor
 "s101-ball-voice":[1,"0",1], // Ia2.ii The Voice and the harpers
 "s101-ball-flame":[1,"0",1], // Ia2.iii The Sacred Flame tells a tale
 "s101-ball-fine":[1,"0",1], // Ia2.iv Fíne's invitation
 "s101-ball-fintan":[1,"0",1], // Ia2.v The lawkeeper's test
 "s101-ball-dervla":[1,"0",1], // Ia2.vi The Grain Road debt
 "s101-ball-fionn":[1,"0",1], // Ia2.vii A champion's question
 "s101-ball-donnchad":[1,"0",1], // Ia2.viii A senior pupil's counsel
 "s101-ball-coast":[1,"0",1], // Ia2.ix News from the sea
 "s101-ball-faith":[1,"L",1], // Ia2.x The old gods and the One God
 "s102":[1,"M",1], // Ia3.i The missing witness
 "s103":[1,"H",1], // Ia4.i Tadc’s decision
 "s103-combat":[1,"H",1], // Ia4.ii The frightened escorts attack
 "s103-token":[1,"L",1], // Ia4.iii The carrier’s payment token
 "s103-closure":[1,"L",1], // Ia4.iv The investiture of the three
 "s103-eithne":[1,"0",1], // Ia4.v Eithne’s private offer
 "s103-secret":[1,"0",1], // Ia4.vi The Old King's Secret
 "s104":[1,"personal",1], // Ib4.i The deed's future
 "s105-levy":[1,"0",1], // Ib1.i Day one · harvest muster and tribute roll
 "s105-fair-access":[1,"L",0.5], // Ib1.ii Day one · the Moot’s market charter
 "s105-fair-market":[1,"0",1], // Ib1.iii Days one–three · the foreign stalls
 "s105-fair-friends":[1,"0",1], // Ib1.iv Day two · Éilis and the merchant accounts
 "s105-fair-fraud":[1,"L",0.5], // Ib1.v Day two · the false hero’s torc
 "s105-fair-trade":[1,"L",1], // Ib1.vi Day three · roads of profit
 "s106-inquiry":[1,"L",0.5], // Ib1.vii Eithne’s discreet report
 "s105-games":[1,"sport",1], // Ib2.i The stone cast
 "s105-horse":[1,"sport",1], // Ib2.ii The race and the Boyne family
 "s105-spear":[1,"sport",1], // Ib2.iii The spear cast and running mark
 "s105-friends":[1,"0",1], // Ib2.iv The poets’ contest — Éilis and Suibne
 "s105-wrestle":[1,"sport",1], // Ib2.v The wrestling ring
 "s105-mark":[1,"L",0.25], // Ib3.i The disputed wrestling mark
 "s105-insult":[1,"0",1], // Ib3.ii The insult at the wrestling ring
 "s106-feud":[1,"H",1], // Ib3.iii Between the shield-lines
 "s106-sanctuary":[1,"L",0.25], // Ib3.iv The wounded and the sanctuary
 "s106-terms":[1,"L",0.25], // Ib3.v The price of an insult
 "s106-levy":[1,"L",0.25], // Ib3.vi Judgement of the unpaid levy
 "s106":[1,"H",1], // Ib3.vii The harvest judgement
 "s105":[1,"L",1], // Ib3.viii Suibne offers arbitration in Brega
 "s107":[2,"personal",1], // Ic3.i Settle the obligation
 "s108":[2,"L",0.5], // Ic1.i Compare the tallies
 "s109":[2,"M",1], // Ic2.i Defend the yard
 "s109-d1":[2,"L",0.5], // Ic2.ii Follow the trail
 "s109-d2":[2,"M",1], // Ic2.iii The back store
 "s109-d3":[2,"L",0.5], // Ic2.iv Trace the false warrant
 "s109-d4":[2,"H",1], // Ic2.v The sealbreaker's writing room
 "s109-d5":[2,"L",0.5], // Ic2.vi Expedition resolution
 "s110":[2,"L",0.5], // Id1.i Agree the relief effort
 "s111":[2,"personal",1], // Id3.i Answer the invitation
 "s112":[2,"L",1], // Id2.i Set the household's terms
 "s113":[3,"M",1], // Ie1.i Establish the toll claim
 "s114":[3,"personal",1], // Ie3.i Protect the source
 "s115":[3,"H",1], // Ie2.i The crossing narrows
 "s116":[3,"0",1], // If1.i Decide the mandate
 "s116-w1m":[3,"0",1], // If1.ii The toll-road watches · Commanded move 1
 "s116-w1b":[3,"H",0.5], // If1.iii The toll-road watches · Contact & assessment 1
 "s116-w2m":[3,"0",1], // If1.iv The hungry mile · Commanded move 2
 "s116-w2b":[3,"H",0.5], // If1.v The hungry mile · Contact & assessment 2
 "s116-w3m":[3,"0",1], // If1.vi The oath at the ford · Commanded move 3
 "s116-w3b":[3,"H",0.5], // If1.vii The oath at the ford · Contact & assessment 3
 "s116-w4m":[3,"0",1], // If1.viii The last watch · Commanded move 4
 "s116-w4b":[3,"H",0.5], // If1.ix The last watch · Contact & assessment 4
 "s117":[3,"personal",1], // If3.i Answer the offer of kinship
 "s118":[3,"H",1], // If2.i Set the road covenant
 "s119":[4,"L",1], // Ig1.i Hear the sanctuary's terms
 "s120":[4,"personal",1], // Ig3.i Answer the old acquaintance
 "s121":[4,"H",1], // Ig2.i The guardian holds its ground
 "s121-d1":[4,"L",0.5], // Ig2.ii Follow the trail
 "s121-d2":[4,"M",1], // Ig2.iii The burial corridor
 "s121-d3":[4,"L",0.5], // Ig2.iv The hollow's offering
 "s121-d4":[4,"H",1], // Ig2.v The green hollow
 "s121-d5":[4,"L",0.5], // Ig2.vi Expedition resolution
 "s122":[4,"personal",1], // Ih3.i Decide the right of hearing
 "s123":[4,"L",1], // Ih1.i Renew the household's vows
 "s124":[4,"H",2], // Ih2.i Ask for the mandate
 "s201":[5,"0",1], // IIa1.i A commission for the east
 "s202":[5,"M",1], // IIa2.i Hear the opposing claims
 "s203":[5,"H",2], // IIa3.i The ransom at the ford
 "s204":[5,"personal",1], // IIb3.i The offered bond
 "s205":[5,"H",2], // IIb1.i Put the charter to the rulers
 "s205-w1m":[5,"0",1], // IIb1.ii Signs on two banks · Commanded move 1
 "s205-w1b":[5,"H",0.5], // IIb1.iii Signs on two banks · Contact & assessment 1
 "s205-w2m":[5,"0",1], // IIb1.iv The ferry reckoning · Commanded move 2
 "s205-w2b":[5,"H",0.5], // IIb1.v The ferry reckoning · Contact & assessment 2
 "s205-w3m":[5,"0",1], // IIb1.vi The sanctuary road · Commanded move 3
 "s205-w3b":[5,"H",0.5], // IIb1.vii The sanctuary road · Contact & assessment 3
 "s205-w4m":[5,"0",1], // IIb1.viii The charter's keepers · Commanded move 4
 "s205-w4b":[5,"H",0.5], // IIb1.ix The charter's keepers · Contact & assessment 4
 "s206":[5,"L",1], // IIb2.i The sanctuary clause
 "s207":[6,"M",1], // IIc1.i The passage terms
 "s208":[6,"personal",1], // IIc3.i The two accounts
 "s209":[6,"H",1], // IIc2.i The burning account room
 "s209-d1":[6,"L",0.5], // IIc2.ii Follow the trail
 "s209-d2":[6,"M",1], // IIc2.iii The lower store
 "s209-d3":[6,"L",0.5], // IIc2.iv The countermark
 "s209-d4":[6,"H",1], // IIc2.v The concealed accounting room
 "s209-d5":[6,"L",0.5], // IIc2.vi Expedition resolution
 "s210":[6,"H",1], // IId1.i The proposed charter
 "s211":[6,"M",1], // IId2.i The disputed register
 "s212":[6,"H",1], // IId3.i A covenant of measures
 "s213":[7,"M",1], // IIe1.i The request for safeguards
 "s214":[7,"M",1], // IIe2.i The crowded well
 "s215":[7,"H",2], // IIe3.i The living briars
 "s216":[7,"personal",1], // IIf3.i A visitor asks for a promise
 "s217":[7,"M",1], // IIf1.i The public record
 "s218":[7,"H",1.5], // IIf2.i The second eastern pledge
 "s219":[8,"M",1], // IIg1.i The estuary bargain
 "s220":[8,"L",0.5], // IIg2.i The boundary claim
 "s220-p2":[8,"L",0.5], // IIg2.ii Protect both communities
 "s221":[8,"H",1], // IIg3.i The claim of the wreck
 "s221-d1":[8,"L",0.5], // IIg3.ii Follow the trail
 "s221-d2":[8,"M",1], // IIg3.iii The drowned passage
 "s221-d3":[8,"L",0.5], // IIg3.iv The family claim
 "s221-d4":[8,"H",1], // IIg3.v The storm-bound chamber
 "s221-d5":[8,"L",0.5], // IIg3.vi Expedition resolution
 "s222":[8,"personal",1], // IIh3.i The personal promise
 "s223":[8,"0",1], // IIh1.i The convoy mandate
 "s223-w1m":[8,"0",1], // IIh1.ii The harbour muster · Commanded move 1
 "s223-w1b":[8,"H",0.5], // IIh1.iii The harbour muster · Contact & assessment 1
 "s223-w2m":[8,"0",1], // IIh1.iv The uncertain tide · Commanded move 2
 "s223-w2b":[8,"H",0.5], // IIh1.v The uncertain tide · Contact & assessment 2
 "s223-w3m":[8,"0",1], // IIh1.vi Lanterns of the estuary · Commanded move 3
 "s223-w3b":[8,"H",0.5], // IIh1.vii Lanterns of the estuary · Contact & assessment 3
 "s223-w4m":[8,"0",1], // IIh1.viii The reckoning of hulls · Commanded move 4
 "s223-w4b":[8,"H",0.5], // IIh1.ix The reckoning of hulls · Contact & assessment 4
 "s224":[8,"H",1], // IIh2.i The record of consent
 "s224-p2":[8,"L",1], // IIh2.ii One realm's own assent
 "s301":[9,"M",1], // IIIa1.i The western commission
 "s302":[9,"L",1], // IIIa2.i The toll at Suck Ford
 "s303":[9,"H",1], // IIIa3.i The oath of the Hazel Ford Houses
 "s304":[9,"M",1], // IIIb1.i The names beneath the wax
 "s305":[9,"L",1], // IIIb2.i The blooded sanctuary
 "s306":[9,"H",2], // IIIb3.i The crown of Cruachan
 "s307":[10,"L",1], // IIIc1.i The battlefield of forgotten names
 "s308":[10,"L",1], // IIIc2.i The sealed healing well
 "s308-p2":[10,"H",1], // IIIc2.ii Within the sealed well
 "s309":[10,"M",1], // IIIc3.i The testimony of the cairn
 "s310":[10,"M",1], // IIId1.i The bog and the charter
 "s311":[10,"M",1], // IIId2.i The island mirror
 "s312":[10,"H",2], // IIId3.i The western seats
 "s312-p2":[10,"L",0.5], // IIId3.ii The oak moot's answer
 "s313":[11,"M",1], // IIIe1.i The federated crossing
 "s314":[11,"M",1], // IIIe2.i The unsent letter
 "s315":[11,"H",1], // IIIe3.i The federation answers
 "s316":[11,"0",1], // IIIf1.i The northern watch mandate
 "s316-w1m":[11,"0",1], // IIIf1.ii The northern warrants · Commanded move 1
 "s316-w1b":[11,"H",0.5], // IIIf1.iii The northern warrants · Contact & assessment 1
 "s316-w2m":[11,"0",1], // IIIf1.iv The ridge provisions · Commanded move 2
 "s316-w2b":[11,"H",0.5], // IIIf1.v The ridge provisions · Contact & assessment 2
 "s316-w3m":[11,"0",1], // IIIf1.vi The divided ford · Commanded move 3
 "s316-w3b":[11,"H",0.5], // IIIf1.vii The divided ford · Contact & assessment 3
 "s316-w4m":[11,"0",1], // IIIf1.viii The last reed · Commanded move 4
 "s316-w4b":[11,"H",0.5], // IIIf1.ix The last reed · Contact & assessment 4
 "s317":[11,"M",1], // IIIf2.i The price of the watch
 "s318":[11,"L",1], // IIIf3.i The road to Emain
 "s319":[12,"M",1], // IIIg1.i The ring of Ailech
 "s320":[12,"L",1], // IIIg2.i The safe harbours of the north
 "s321":[12,"H",1], // IIIg3.i The northern voices
 "s321-p2":[12,"L",0.5], // IIIg3.ii The white stag's answer
 "s321-p3":[12,"L",0.5], // IIIg3.iii The two shores' answer
 "s322":[12,"M",1], // IIIh1.i The accounting of the roads
 "s323":[12,"M",1], // IIIh2.i The vow against the Eye
 "s324":[12,"H",1], // IIIh3.i The mandate of many crowns
 "s401":[13,"M",0.5], // IVa1.i The southern commission
 "s402":[13,"M",0.5], // IVa2.i The Nore's two tolls
 "s403":[13,"H",1], // IVa3.i The Black Thorn's answer
 "s404":[13,"M",0.5], // IVb1.i The stone of precedence
 "s405":[13,"M",0.5], // IVb2.i The river crown's safeguards
 "s406":[13,"H",1], // IVb3.i Cashel's answer
 "s406-p2":[13,"L",0.5], // IVb3.ii Dál Cais's answer
 "s407":[14,"0",1], // IVc1.i The southern watch mandate
 "s407-w1m":[14,"0",1], // IVc1.ii The border warrants · Commanded move 1
 "s407-w1b":[14,"H",0.125], // IVc1.iii The border warrants · Contact & assessment 1
 "s407-w2m":[14,"0",1], // IVc1.iv The granary promise · Commanded move 2
 "s407-w2b":[14,"H",0.125], // IVc1.v The granary promise · Contact & assessment 2
 "s407-w3m":[14,"0",1], // IVc1.vi The charter at the Suir · Commanded move 3
 "s407-w3b":[14,"H",0.125], // IVc1.vii The charter at the Suir · Contact & assessment 3
 "s407-w4m":[14,"0",1], // IVc1.viii The autumn muster · Commanded move 4
 "s407-w4b":[14,"H",0.125], // IVc1.ix The autumn muster · Contact & assessment 4
 "s408":[14,"M",0.5], // IVc2.i The reckoning of the roads
 "s409":[14,"M",1], // IVc3.i The Reed Spear answer
 "s410":[14,"M",0.5], // IVd1.i The unmarked petition
 "s411":[14,"L",0.5], // IVd2.i The sealed threshold
 "s411-d1":[14,"L",0.25], // IVd2.ii Follow the trail
 "s411-d2":[14,"M",0.5], // IVd2.iii The root gallery
 "s411-d3":[14,"L",0.25], // IVd2.iv The names in the bronze
 "s411-d4":[14,"H",1], // IVd2.v The keeper without a name
 "s411-d5":[14,"L",0.25], // IVd2.vi Expedition resolution
 "s412":[14,"M",1], // IVd3.i The mountain wells' answer
 "s413":[15,"M",0.5], // IVe1.i The river-wolf charter
 "s414":[15,"M",0.5], // IVe2.i The Red Sail's witness
 "s415":[15,"H",1], // IVe3.i Luimnech's answer
 "s416":[15,"0",1], // IVf1.i The southern sea mandate
 "s416-w1m":[15,"0",1], // IVf1.ii The departure seals · Commanded move 1
 "s416-w1b":[15,"H",0.125], // IVf1.iii The departure seals · Contact & assessment 1
 "s416-w2m":[15,"0",1], // IVf1.iv The strait's account · Commanded move 2
 "s416-w2b":[15,"H",0.125], // IVf1.v The strait's account · Contact & assessment 2
 "s416-w3m":[15,"0",1], // IVf1.vi The disputed lantern · Commanded move 3
 "s416-w3b":[15,"H",0.125], // IVf1.vii The disputed lantern · Contact & assessment 3
 "s416-w4m":[15,"0",1], // IVf1.viii The last tide · Commanded move 4
 "s416-w4b":[15,"H",0.125], // IVf1.ix The last tide · Contact & assessment 4
 "s417":[15,"M",0.5], // IVf2.i The survivors' account
 "s418":[15,"H",1], // IVf3.i Port Láirge's answer
 "s418-p2":[15,"L",0.5], // IVf3.ii Corcaigh's answer
 "s419":[16,"M",0.25], // IVg1.i Goibniu's debt
 "s420":[16,"L",0.25], // IVg2.i The red vein threshold
 "s420-d1":[16,"L",0.25], // IVg2.ii Follow the trail
 "s420-d2":[16,"M",0.5], // IVg2.iii The copper gallery
 "s420-d3":[16,"L",0.25], // IVg2.iv The three anchors
 "s420-d4":[16,"H",1], // IVg2.v The furnace oath
 "s420-d5":[16,"L",0.25], // IVg2.vi Expedition resolution
 "s421":[16,"M",1], // IVg3.i The copper shore's answer
 "s422":[16,"M",0.25], // IVh1.i The witness of the outer sea
 "s423":[16,"M",0.25], // IVh2.i The covenant of the hearths
 "s424":[16,"H",0.75], // IVh3.i The mandate against the Eye
 "s501":[17,"M",0.25], // Va1.i The final commission
 "s502":[17,"L",0.5], // Va2.i The law of the common crown
 "s503":[17,"L",0.25], // Va3.i Mide's ratification
 "s503-p2":[17,"L",0.25], // Va3.ii Brega's ratification
 "s503-p3":[17,"L",0.25], // Va3.iii North Laigin's ratification
 "s503-p4":[17,"L",0.25], // Va3.iv Uí Chennselaig's ratification
 "s503-p5":[17,"L",0.25], // Va3.v Dubhlinn's ratification
 "s503-p6":[17,"L",0.25], // Va3.vi Drumanagh's ratification
 "s503-p7":[17,"L",0.25], // Va3.vii Bannow's ratification
 "s503-p8":[17,"L",0.25], // Va3.viii Loch Garman's ratification
 "s504":[17,"M",0.25], // Vb1.i The witness of the heirs
 "s505":[17,"M",0.25], // Vb2.i The northern roads of peace
 "s506":[17,"L",0.25], // Vb3.i Connacht's ratification
 "s506-p2":[17,"L",0.25], // Vb3.ii Uí Maine's ratification
 "s506-p3":[17,"L",0.25], // Vb3.iii Conmaicne's ratification
 "s506-p4":[17,"L",0.25], // Vb3.iv Árainn's ratification
 "s506-p5":[17,"L",0.25], // Vb3.v Ailech's ratification
 "s506-p6":[17,"L",0.25], // Vb3.vi Tír Conaill's ratification
 "s506-p7":[17,"L",0.25], // Vb3.vii Ulaid's ratification
 "s506-p8":[17,"L",0.25], // Vb3.viii Aírgialla's ratification
 "s506-p9":[17,"L",0.25], // Vb3.ix Dál Riata's ratification
 "s507":[18,"M",0.25], // Vc1.i The price of a common defence
 "s508":[18,"M",0.25], // Vc2.i The harbour without a master
 "s509":[18,"L",0.25], // Vc3.i Osraige's ratification
 "s509-p2":[18,"L",0.25], // Vc3.ii Cashel's ratification
 "s509-p3":[18,"L",0.25], // Vc3.iii Dál Cais's ratification
 "s509-p4":[18,"L",0.25], // Vc3.iv Déisi's ratification
 "s509-p5":[18,"L",0.25], // Vc3.v Iarmumu's ratification
 "s509-p6":[18,"L",0.25], // Vc3.vi Corcu Loígde's ratification
 "s509-p7":[18,"L",0.25], // Vc3.vii Luimnech's ratification
 "s509-p8":[18,"L",0.25], // Vc3.viii Port Láirge's ratification
 "s509-p9":[18,"L",0.25], // Vc3.ix Corcaigh's ratification
 "s510":[18,"M",0.25], // Vd1.i The broken tribute
 "s511":[18,"L",0.25], // Vd2.i The oath-vault threshold
 "s511-d1":[18,"L",0.25], // Vd2.ii Follow the trail
 "s511-d2":[18,"M",0.5], // Vd2.iii The tablets of tribute
 "s511-d3":[18,"L",0.25], // Vd2.iv The unspoken name
 "s511-d4":[18,"H",1], // Vd2.v The binder of the cairn
 "s511-d5":[18,"L",0.25], // Vd2.vi Expedition resolution
 "s512":[18,"L",0.25], // Vd3.i Uisneach's ratification
 "s512-p2":[18,"L",0.25], // Vd3.ii Cairn March's ratification
 "s513":[19,"M",0.5], // Ve1.i The unbound captain
 "s514":[19,"0",1], // Ve2.i The northwestern sea mandate
 "s514-w1m":[19,"0",1], // Ve2.ii The muster of hulls · Commanded move 1
 "s514-w1b":[19,"H",0.125], // Ve2.iii The muster of hulls · Contact & assessment 1
 "s514-w2m":[19,"0",1], // Ve2.iv The disputed tide · Commanded move 2
 "s514-w2b":[19,"H",0.125], // Ve2.v The disputed tide · Contact & assessment 2
 "s514-w3m":[19,"0",1], // Ve2.vi The unbound sail · Commanded move 3
 "s514-w3b":[19,"H",0.125], // Ve2.vii The unbound sail · Contact & assessment 3
 "s514-w4m":[19,"0",1], // Ve2.viii The last northern tide · Commanded move 4
 "s514-w4b":[19,"H",0.125], // Ve2.ix The last northern tide · Contact & assessment 4
 "s515":[19,"M",0.5], // Ve3.i The shoreward watch
 "s516":[19,"0",1], // Vf1.i The gate watch mandate
 "s516-w1m":[19,"0",1], // Vf1.ii The landing warrants · Commanded move 1
 "s516-w1b":[19,"H",0.125], // Vf1.iii The landing warrants · Contact & assessment 1
 "s516-w2m":[19,"0",1], // Vf1.iv The fortress provisions · Commanded move 2
 "s516-w2b":[19,"H",0.125], // Vf1.v The fortress provisions · Contact & assessment 2
 "s516-w3m":[19,"0",1], // Vf1.vi The gate of witnesses · Commanded move 3
 "s516-w3b":[19,"H",0.125], // Vf1.vii The gate of witnesses · Contact & assessment 3
 "s516-w4m":[19,"0",1], // Vf1.viii The last fortress watch · Commanded move 4
 "s516-w4b":[19,"H",0.125], // Vf1.ix The last fortress watch · Contact & assessment 4
 "s517":[19,"M",0.5], // Vf2.i The gates' account
 "s518":[19,"M",0.5], // Vf3.i The saltglass record
 "s519":[20,"0",1], // Vg1.i The oath we refuse
 "s519-w1m":[20,"0",1], // Vg1.ii The mortal muster · Commanded move 1
 "s519-w1b":[20,"H",0.25], // Vg1.iii The mortal muster · Contact & assessment 1
 "s520":[20,"0",1], // Vg2.i The entrance to the sealed sea-vault
 "s520-x1":[20,"M",0.5], // Vg2.vii Crossing the Silver Road
 "s520-d1":[20,"L",0.5], // Vg2.ii Follow the trail
 "s519-w2m":[20,"0",1], // Vg1.iv The guarded threshold · Commanded move 2
 "s519-w2b":[20,"H",0.25], // Vg1.v The guarded threshold · Contact & assessment 2
 "s520-d2":[20,"M",1], // Vg2.iii The watchers of the threshold
 "s519-w3m":[20,"0",1], // Vg1.vi The long twilight · Commanded move 3
 "s519-w3b":[20,"H",0.25], // Vg1.vii The long twilight · Contact & assessment 3
 "s520-d3":[20,"L",0.5], // Vg2.iv The three freely spoken oaths
 "s520-x2":[20,"M",0.5], // Vg2.viii The Anchor of Sovereignty
 "s520-x3":[20,"M",0.5], // Vg2.ix The Anchor of Remembrance
 "s520-x4":[20,"M",0.5], // Vg2.x The Anchor of Divine Flame
 "s520-d4":[20,"H",2], // Vg2.v The Eye of Balor
 "s520-xr":[20,"L",1], // Vg2.xi The last witness
 "s520-x5":[20,"M",0.5], // Vg2.xii The doors we must close
 "s520-d5":[20,"L",0.5], // Vg2.vi The fate of the Eye
 "s519-w4m":[20,"0",1], // Vg1.viii The closing of the gate · Commanded move 4
 "s519-w4b":[20,"H",0.25], // Vg1.ix The closing of the gate · Contact & assessment 4
 "s521":[20,"L",1], // Vg3.i What survived the gaze
 "s522":[20,"L",1], // Vh1.i The inheritance of the three offices
 "s523":[20,"L",1], // Vh2.i The last account of the crowns
 "s524":[20,"H",1], // Vh3.i The crown after the twilight
};
const roles=["Crown","Voice","Sacred Flame"],need=(x,msg)=>{if(!x)throw Error(msg)};
function enabled(c){return !!(c?.manuscript?.id==="crowns-of-eire"&&(c.xpVersion===1||c.manuscript.feudRevision))}
function migrate(c){if(c?.manuscript?.id!=="crowns-of-eire"||c.xpVersion===1)return false;c.xpVersion=1;c.xpAdvances??=[];return true}
function plan(c,s){
 if(!enabled(c)||!s)return null;
 let row=audit[s.id];
 // Historical retired beats are preserved without rewriting or retroactive XP.
 if(!row)return {tier:"0",level:1,units:0,per:0,mode:"none",note:"Legacy or unaudited beat; no automatic XP. GM may adjudicate a specific accomplishment."};
 let [level,tier,units]=row,mode=tier==="sport"?"sport":tier==="personal"?"personal":tier==="0"?"none":"party",per=mode==="party"?Math.floor(budgets[level]["LMH".indexOf(tier)]*units):mode==="personal"?budgets[level][0]:0;
 return {level,tier,units,per,mode,note:mode==="sport"?"Existing individual sport and training rewards (no double credit).":mode==="none"?"Preparation, routine roleplay, or part of an objective awarded elsewhere.":mode==="personal"?"Personal achievement; officeholder only.":({L:"Low",M:"Moderate",H:"High"}[tier]+" encounter"+(units!==1?" × "+units+" linked-objective share/equivalents":"")+" at planned level "+level+".")};
}
function grade(o){
 let k=o?.id||"";if(["decline","unavailable","refuse","adjourn","unresolved","fled","defeated","battle-lost","battle-clear-failed","move-contact","move-clear","move-bare"].includes(k))return 0;
 if(["open","relief","return","peaceful","captured","lethal-secured","all-slain","battle-won","battle-clear"].includes(k))return 1;
 if(["conditional","battle-limited","battle-clear-limited","charter-support","lethal"].includes(k))return .5;
 let g=o?.when==="any"?k:o?.when||k;
 return ["strong","success","graded-success","graded-major","Major success","Success"].includes(g)?1:["weak","graded-minor","Minor success","Minor Success"].includes(g)?.5:0;
}
function sportXP(s,o){return s.id==="s105-wrestle"?({strong:50,weak:30,failure:15}[o.id]||0):({strong:50,success:30,weak:15,failure:5,"major-failure":5}[o.id]||0)}
function forecast(c,s,o,r=c.scenes[s.id]){
 let p=plan(c,s);if(!p)return null;
 let f=grade(o),mode=p.mode,who=mode==="personal"?roles.indexOf(s.saga):null;
 if(mode==="sport")return {...p,pool:sportXP(s,o),who:s.ballBeat?.actor??0,mode};
 if(s.id==="s103-closure"&&o.id==="weak")f=1; // actual sacred rite completed
 if(s.id==="s106-feud"){
  if(o.id==="strong"){mode="personal";who=0}
  const combat=r?.feudCombat;
  if(combat&&combat.grade===o.id)f=combat.result==="won"?1:combat.result==="held"?.5:["strong","success"].includes(o.id)?.5:0;
  else f=["strong","success"].includes(o.id)?1:.5;
 }
 let pool=Math.floor(p.per*(mode==="party"?3:mode==="personal"?1:0)*f);
 return {...p,mode,who,pool,f};
}
function annotate(c,s){if(!enabled(c))return s;return {...s,xpPlan:plan(c,s),outcomes:s.outcomes.map(o=>({...o,xpMechanical:forecast(c,s,o)}))}}
function eligiblePCs(st){return st.characters.map((p,i)=>({p,i})).filter(({p})=>p.sheet?.runtime.status==="Active").map(({i})=>i)}
function allies(c,w,st,s){
 let root=s.parentId||s.id,ids=new Set([...(c.companions?.[root]||[]).map(x=>x.person)]);
 // Named people taking part may be substantial assistants; include those actually available.
 for(let n of s.npcs||[]){let p=w.people.find(q=>q.name===n||q.id===n);if(p)ids.add(p.id)}
 let inquiry=c.scenes["s105-levy"]?.inquiryPlan;if(s.id==="s106-inquiry"&&inquiry?.person)ids.add(inquiry.person);
 return w.people.filter(p=>ids.has(p.id)&&p.sheet&&Politics.active(p)&&!p.courtDeparted&&!st.characters.some(x=>x.officePerson===p.id)).sort((a,b)=>a.name.localeCompare(b.name));
}
function prepare(c,w,st,s,o,opt,actor,omit){
 let p=forecast(c,s,o);if(!p)return null;
 if(p.mode==="sport")return {...p,source:"sport",pcs:[p.who],npcs:[],reason:"Existing separate competition award."};
 let explicit=opt?.total!==undefined&&opt.total!=="",reason=String(opt?.reason||"").trim(),pool=omit?0:explicit?Number(opt.total):p.pool;
 need(Number.isInteger(pool)&&pool>=0&&pool<=10000000,"Enter a valid whole encounter XP pool.");need(!explicit||reason,"Record the reason for an XP adjustment (e.g. actual creature XP).");
 let actual=eligiblePCs(st),defaultPCs=p.mode==="personal"?actual.filter(i=>i===(p.who>=0?p.who:actor)):p.mode==="party"?actual:[];
 let pcs=opt?.pcs!==undefined?opt.pcs:defaultPCs,npcs=opt?.npcs||[];
 need(Array.isArray(pcs)&&pcs.every(i=>Number.isInteger(i)&&actual.includes(i))&&new Set(pcs).size===pcs.length,"Select available PC participants.");
 let allowed=allies(c,w,st,s).map(p=>p.id);
 need(Array.isArray(npcs)&&npcs.every(i=>allowed.includes(i))&&new Set(npcs).size===npcs.length,"Choose actually available NPC assistants.");
 if(p.mode==="personal")need(pcs.length<=1&&pcs.every(i=>i===(p.who>=0?p.who:actor))&&!npcs.length,"This is an exclusive personal encounter.");
 if(pool&&p.mode==="none"&&!explicit)pool=0;
 if(pool&&!pcs.length&&!npcs.length){need(!opt||!actual.length,"Select an actual XP participant or set the XP override to zero.");pool=0;} // no eligible participant = no XP, never invent a recipient
 return {...p,pool,pcs,npcs,source:explicit?"GM adjustment":"authored",reason:reason||(omit?"Consequences omitted.":p.note)};
}
function advance(c,w,st){
 if(!enabled(c))return [];
 let changes=[];c.xpAdvances??=[];
 for(let pc of st.characters){let sh=pc.sheet;if(!sh||sh.runtime.status!=="Active")continue;
  while(sh.build.level<20&&sh.runtime.xp>=CharacterData.XP[sh.build.level]){
   let old=sh.build.level,b=CharacterEngine.advanceDraft(sh);sh=CharacterEngine.initSheet(b,sh);pc.sheet=sh;pc.level=b.level;
   let change={name:b.name,person:pc.officePerson||"",level:b.level,tick:w.tick,xp:sh.runtime.xp};
   CharacterEngine.note(sh,w.tick,"XP threshold reached: level "+b.level+" ("+sh.runtime.xp+" XP). Review new build choices.");
   c.xpAdvances.push(change);changes.push(change);c.history.unshift({tick:w.tick,text:b.name+" advanced from level "+old+" to "+b.level+" by XP."});
  }
 }
 CampaignEngine.syncPartyToWorld(st,w);return changes;
}
function credit(c,w,st,record,p,reason){
 if(record.xpAward||!p)return;
 // Earlier scene effects and game rewards update persistent NPC records; use their latest sheets.
 CampaignEngine.syncPartyFromWorld(st,w);
 let recipients=[],pool=p.pool;
 if(p.source==="sport"){
  let g=record.gameReward,wrestle=record.wrestlingResult,actor=p.pcs[0],pc=st.characters[actor];
  if(pc?.sheet)recipients.push({name:pc.sheet.build.name,person:pc.officePerson||"",actor,xp:g?.xp??wrestle?.xp??0});
  for(let entry of record.competitors||[])recipients.push({name:entry.name,person:entry.person,xp:entry.xp||0});
  pool=recipients.reduce((sum,x)=>sum+x.xp,0);
 }else{
  let count=p.pcs.length+p.npcs.length,xp=count?Math.floor(pool/count):0;
  for(let actor of p.pcs){let pc=st.characters[actor],sh=pc.sheet;sh.runtime.xp+=xp;if(xp)CharacterEngine.note(sh,w.tick,reason+" · +"+xp+" XP");recipients.push({name:sh.build.name,person:pc.officePerson||"",actor,xp});}
  for(let id of p.npcs){let npc=Politics.person(w,id);npc.sheet.runtime.xp+=xp;if(xp)CharacterEngine.note(npc.sheet,w.tick,reason+" · +"+xp+" XP");recipients.push({name:npc.name,person:id,xp});}
 }
 record.xpAward={pool,source:p.source,reason:p.reason,recipients,tick:w.tick};
 let levels=advance(c,w,st);if(levels.length)record.xpAward.advances=levels;
}
function opportunityValue(c,st,r){if(!enabled(c)||!r?.offer)return null;let d=CampaignEngine.current(c),actor=st.characters.findIndex(p=>p.officePerson===r.actor);if(actor<0)return null;let level=d?.section.level||st.characters[actor].sheet.build.level, saga=!!r.offer.sagaId;
 if(!saga&&r.offer.kind!=="Adventure")return null;
 // Authored saga is minor personal achievement; repeatable domain actions are not XP sources.
 let value=budgets[level][saga?0:1],o=saga?r.saga.outcomes.find(o=>o.id===r.sagaOutcome):{id:r.outcome};
 let f=grade(o);return {pool:Math.floor(value*f),pcs:[actor],npcs:[],source:"authored",reason:saga?"Personal saga achievement.":"Completed personal expedition."};
}
function opportunity(c,w,st,r){if(r?.status!=="Complete"||r.xpAward||!enabled(c))return;let p=opportunityValue(c,st,r);if(p){credit(c,w,st,r,p,r.offer.title);r.hidden=(r.hidden||"")+" XP awarded: "+p.pool+" to the participating officeholder.";}}
function valid(c){if(!enabled(c))return true;let a=[...Object.values(c.scenes||{}),...(c.opportunities||[])];return a.every(r=>!r.xpAward||r.status==="Resolved"||r.status==="Complete")&&a.every(r=>{let x=r.xpAward;return !x||Number.isInteger(x.pool)&&x.pool>=0&&Array.isArray(x.recipients)&&x.recipients.every(q=>Number.isInteger(q.xp)&&q.xp>=0&&typeof q.name==="string")&&x.recipients.reduce((n,q)=>n+q.xp,0)<=x.pool})}
return {audit,budgets,enabled,migrate,plan,grade,forecast,annotate,eligiblePCs,allies,prepare,credit,advance,opportunityValue,opportunity,valid};
})();

const CampaignEngine=(()=>{
const D=DomainEngine,E=CharacterEngine,C=CharacterData;
const fail=m=>{throw Error(m)},need=(ok,m)=>{if(!ok)fail(m)},integer=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,copy=D.copy,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const strs=x=>Array.isArray(x)&&x.every(y=>typeof y==="string"), nonempty=x=>typeof x==="string"&&x.trim().length>0, id=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(x);
// Narrative state belongs only to the Chronicle. Local, personal and political effects
// remain authoritative in the existing site, character and domain ledgers.
const trackDefs={
 corruption:{label:"Otherworld corruption",initial:1,stages:["Dormant","First signs","Seduction","Distortion","Revelation","Convergence"],description:"One measure of Balor’s corruption, growing supernatural power and the erosion of the boundary between worlds."},
 continuity:{label:"Cultural continuity",initial:4,stages:["Severed","Fragmented","Fragile","Contested","Resilient","Renewed"],description:"The survival of Gaelic language, customary law, traditions and collective memory. Independent of supernatural corruption and religious conversion."}
};
function trackValue(c,key){need(Object.hasOwn(trackDefs,key),"Unknown Chronicle variable.");return c.tracks?.[key]??trackDefs[key].initial}
function shiftTrack(c,w,key,delta,note){need(Object.hasOwn(trackDefs,key)&&integer(delta,-5,5)&&delta!==0&&nonempty(note),"Record a valid Chronicle shift and its reason.");let before=trackValue(c,key);c.tracks??=Object.fromEntries(Object.keys(trackDefs).map(k=>[k,trackValue(c,k)]));let after=clamp(before+delta,0,5);c.tracks[key]=after;c.history.unshift({tick:w.tick,text:trackDefs[key].label+" · "+before+" → "+after+" · "+note});c.history=c.history.slice(0,1200);return after}
const effects=["track","flag","rs","crisis","site","loyalty","faction","relation","accord","union","treasury","relic","npcStatus","npcLevel","courtOffer","courtLoyalty","pcGold","pcCorruption","pcItem","pcBloodline","pcHP","pcLocation","pcStatus","npcNote","balor","strategic"];
const statuses=["Open","Threatened","Secured","Cleansed","Occupied","Ruined"];
const domainCodes=()=>AtlasWorld.realms.map(r=>r.code);
const byCode=(w,c)=>w.domains.find(d=>d.atlasCode===c)||D.domain(w,c)||({$crown:"Crown",$voice:"Voice",$flame:"Sacred Flame"}[c]?w.domains.find(d=>d.playerOffice===({$crown:"Crown",$voice:"Voice",$flame:"Sacred Flame"}[c]))||w.domains.find(d=>d.atlasCode==="mide"):null);
const person=(w,name)=>w.people?.find(p=>p.id===name||p.name===name);
const sceneSteps=ss=>{let steps=ss.flatMap(s=>[s,...(s.followups||[]).map((f,i)=>({...f,parentId:s.id,parentTitle:s.title,beatNumber:i+2}))]);return typeof CampaignRevision!=="undefined"?CampaignRevision.ordered(ss,steps):steps};
const sceneRows=m=>m.books.flatMap((book,bi)=>book.sections.flatMap((section,si)=>section.chapters.map((chapter,ci)=>({book,bi,section,si,chapter:{...chapter,scenes:sceneSteps(chapter.scenes)},ci,last:ci===section.chapters.length-1}))));
// Public reference codes are derived from the manuscript, never from save-state or release order.
const romanNumber=n=>[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]].map(([v,r])=>{let count=Math.floor(n/v);n%=v;return r.repeat(count)}).join("");
function referenceIndex(m){
 const chapters=Object.create(null),scenes=Object.create(null),beats=Object.create(null);
 const letter=n=>{let out="";for(;n>0;n=Math.floor((n-1)/26))out=String.fromCharCode(97+(n-1)%26)+out;return out};
 m.books.forEach((book,bi)=>{let ci=0;book.sections.forEach(section=>section.chapters.forEach(ch=>{
  let b=romanNumber(bi+1),c=letter(++ci),code=b+c;
  chapters[ch.id]={book:b,chapter:c,code};
  // Optional and retired roots follow the main scenes, so revealing them cannot renumber the story.
  let optional=s=>!!(s.saga||m.tailtiuRevision&&s.id==="s104");
  [...ch.scenes.filter(s=>!optional(s)),...ch.scenes.filter(optional)].forEach((s,i)=>{
   let ref=code+(i+1);scenes[s.id]=ref;
   [s,...(s.followups||[])].forEach((beat,j)=>beats[beat.id]=ref+"."+romanNumber(j+1).toLowerCase());
  });
 }))});
 return {chapters,scenes,beats};
}
const knownSite=id=>!id||!!Gazetteer.get(id), condOK=c=>c&&(c.track?Object.hasOwn(trackDefs,c.track)&&["eq","gte","lte"].includes(c.op)&&integer(c.value,0,5):id(c.flag)&&["string","number","boolean"].includes(typeof c.equals));
function validateEffect(e){need(e&&effects.includes(e.type),"Unknown campaign consequence.");let domain=n=>need(nonempty(n),"Missing domain reference.");
switch(e.type){
case "strategic":need(id(e.scene)&&["met","limited","not-secured","supported","unsupported"].includes(e.result),"Invalid strategic result.");break;
case "crisis":domain(e.owner);need(["Assassination","Bloodtheft","Rebellion","Charter dispute","Succession"].includes(e.crisis)&&nonempty(e.reason),"Invalid political crisis.");break;
case "rs":domain(e.from);domain(e.to);need(e.from!==e.to&&integer(e.delta,-5,5)&&e.delta!==0,"Invalid relationship score shift.");break;
case "track":need(Object.hasOwn(trackDefs,e.track)&&integer(e.delta,-5,5)&&e.delta!==0,"Invalid Chronicle shift.");break;
case "flag":need(id(e.flag)&&["boolean","number","string"].includes(typeof e.value),"Invalid flag.");break;
case "site":need(Gazetteer.get(e.site)&&statuses.includes(e.status)&&(!e.award||["loyalty","crossing","holding"].includes(e.award)||e.award.startsWith("faction:")),"Invalid locality consequence.");if(e.status==="Occupied")domain(e.controller);break;
case "loyalty":need(atlas.some(p=>p.id===e.province)&&integer(e.delta,-4,4),"Invalid loyalty change.");if(e.domain)domain(e.domain);break;
case "faction":domain(e.domain);need(nonempty(e.faction)&&integer(e.loyalty,-4,4)&&integer(e.pressure,-4,4),"Invalid faction change.");break;
case "relation":domain(e.a);domain(e.b);need(e.a!==e.b&&["Neutral","Alliance","War"].includes(e.relation),"Invalid relationship.");break;
case "accord":need(strs(e.domains)&&e.domains.length&&["pledged","ratified","contested","withdrawn"].includes(e.status),"Invalid compact consent.");break;
case "union":need(strs(e.required)&&e.required.length&&new Set(e.required).size===e.required.length,"Specify compact members.");break;
case "treasury":domain(e.domain);need(integer(e.gb,-100,100)&&integer(e.rp,-60,60),"Invalid domain reward.");break;
case "relic":need(Heritage.rdef(e.key)&&["Held","Sealed","Lost","Destroyed"].includes(e.status)&&atlas.some(p=>p.id===e.province),"Invalid relic custody.");if(e.owner)domain(e.owner);need(typeof e.custodian==="string"&&typeof e.attuned==="boolean","Record custodian and attunement.");break;
case "npcStatus":need(nonempty(e.person)&&["Active","Missing","Imprisoned","Dead","Defected"].includes(e.status),"Invalid NPC status.");break;
case "npcLevel":need(nonempty(e.person),"Missing NPC.");break;
case "courtOffer":need(nonempty(e.name)&&nonempty(e.key)&&nonempty(e.scene)&&["Crown","Voice","Sacred Flame"].includes(e.role)&&Politics.domainSkills.includes(e.skill)&&integer(e.quality,3,6)&&nonempty(e.description),"Invalid court offer.");break;
case "courtLoyalty":need(nonempty(e.person)&&integer(e.delta,-4,4),"Invalid personal loyalty shift.");break;
case "pcGold":need(integer(e.amount,-10000,10000)&&["party","actor"].includes(e.target),"Invalid personal gold consequence.");break;
case "pcCorruption":need(integer(e.amount,-4,4)&&["party","actor"].includes(e.target),"Invalid curse consequence.");break;
case "pcItem":need(nonempty(e.name)&&integer(e.qty,1,99)&&["party","actor"].includes(e.target),"Invalid personal item award.");break;
case "pcBloodline":need(integer(e.delta,-20,20)&&["party","actor"].includes(e.target)&&(!e.lineage||bloodGifts.some(x=>x[0]===e.lineage))&&(!e.gifts||strs(e.gifts)),"Invalid bloodline change.");break;
case "pcHP":need(integer(e.amount,-999,999)&&["party","actor"].includes(e.target),"Invalid HP adjustment.");break;
case "pcLocation":need(atlas.some(p=>p.id===e.province)&&["party","actor"].includes(e.target),"Invalid hero destination.");break;
case "pcStatus":need(["Active","Missing","Imprisoned","Dead","Defected"].includes(e.status)&&["party","actor"].includes(e.target),"Invalid hero status.");break;
case "npcNote":need(nonempty(e.person)&&nonempty(e.text),"Invalid NPC note.");break;
case "balor":need(["defeated","sealed","escaped"].includes(e.status),"Invalid Balor outcome.");break;
}return true}
function validMap(m){return m&&strs(m.rows)&&m.rows.length>=4&&m.rows.length<=30&&m.rows[0].length>=4&&m.rows[0].length<=30&&m.rows.every(r=>r.length===m.rows[0].length&&/^[.#~=+twosr]+$/.test(r))&&nonempty(m.caption)}
function validCard(k){return k&&id(k.id)&&nonempty(k.title)&&nonempty(k.text)&&typeof k.gm==="string"&&(!k.map||validMap(k.map))}
function validateManuscript(m){need(m&&id(m.id)&&nonempty(m.title)&&typeof m.summary==="string"&&Array.isArray(m.books)&&m.books.length>0,"Manuscript requires an ID, title, summary and books.");let used=new Set();function checkId(x){need(id(x)&&!used.has(x),"Duplicate or invalid manuscript ID: "+x);used.add(x)}
let expected=1;for(let b of m.books){checkId(b.id);need(nonempty(b.title)&&typeof b.summary==="string"&&Array.isArray(b.sections)&&b.sections.length,"Book requires title, summary and sections.");for(let sec of b.sections){checkId(sec.id);need(nonempty(sec.title)&&typeof sec.summary==="string"&&integer(sec.level,1,20)&&sec.level===expected&&integer(sec.awardLevel,sec.level,Math.min(20,sec.level+1))&&Array.isArray(sec.chapters)&&sec.chapters.length,"Sections must follow the level trajectory without skips.");expected=sec.awardLevel;
for(let ch of sec.chapters){checkId(ch.id);need(nonempty(ch.title)&&typeof ch.summary==="string"&&Array.isArray(ch.scenes)&&ch.scenes.length,"Each seasonal chapter needs scenes.");for(let s of sceneSteps(ch.scenes)){checkId(s.id);need(!s.followups||Array.isArray(s.followups)&&s.followups.every(f=>f&&!f.followups),"Invalid nested progressions.");need(!s.progression||nonempty(s.progression.title)&&nonempty(s.progression.readAloud)&&nonempty(s.progression.action),"Invalid progression text.");need(nonempty(s.title)&&knownSite(s.site)&&strs(s.npcs||[])&&nonempty(s.readAloud)&&typeof s.description==="string"&&nonempty(s.gm)&&Array.isArray(s.dialogue)&&s.dialogue.every(d=>nonempty(d.speaker)&&nonempty(d.text)),"Scene needs player text, GM notes and dialogue.");need(!s.cards||Array.isArray(s.cards)&&s.cards.every(validCard)&&new Set(s.cards.map(k=>k.id)).size===s.cards.length,"Invalid scene cards.");need(!s.requires||Array.isArray(s.requires)&&s.requires.every(condOK),"Invalid scene condition.");let c=s.challenge;need(c&&["check","battle","choice"].includes(c.kind)&&nonempty(c.text),"Scene requires a specified challenge.");if(c.kind==="check"){need(["skill","ability","save"].includes(c.check)&&integer(c.dc,1,35),"Invalid check.");need(c.check==="skill"?Object.hasOwn(C.skills,c.skill):C.A.includes(c.skill),"Unknown ability or skill.");if(c.ability)need(C.A.includes(c.ability)&&c.check==="skill","Invalid alternate ability.");if(c.sequence)need(integer(c.sequence.successes,2,6)&&integer(c.sequence.failures,1,6)&&strs(c.sequence.tasks)&&c.sequence.tasks.length>=c.sequence.successes&&new Set(c.sequence.tasks).size===c.sequence.tasks.length,"Invalid extended check.");}if(c.kind==="battle")need(["personal","realm"].includes(c.scale)&&Array.isArray(c.enemies)&&c.enemies.length&&c.enemies.every(x=>nonempty(x.name)&&integer(x.count,1,999)),"Battle requires enemy roster and scale.");
need(Array.isArray(s.outcomes)&&s.outcomes.length>=2,"Scene needs at least two outcomes.");let outIds=new Set();for(let o of s.outcomes){need(id(o.id)&&!outIds.has(o.id)&&nonempty(o.label)&&nonempty(o.player)&&typeof o.gm==="string"&&["success","strong","weak","failure","major-failure","any"].includes(o.when)&&(!o.manual||strs(o.manual))&&Array.isArray(o.effects),"Invalid scene outcome.");outIds.add(o.id);o.effects.forEach(validateEffect)}if(c.kind==="check")need(["success","failure"].every(k=>s.outcomes.some(o=>o.when===k||o.when==="any"||(k==="success"&&["strong","weak"].includes(o.when)))),"Check scene needs success and failure paths.");
}}}}return true}
function create(m){validateManuscript(m);return {version:1,...(m.id==="crowns-of-eire"&&m.feudRevision?{xpVersion:1,xpAdvances:[]}:{}),calendarV2:typeof CampaignCalendar!=="undefined"&&m.id==="crowns-of-eire",activityRelease:true,releaseVersion:2,manuscript:copy(m),index:-1,chapters:{},scenes:{},awards:{},flags:{},tracks:Object.fromEntries(Object.entries(trackDefs).map(([k,v])=>[k,v.initial])),accords:{},history:[],pending:null,finished:false,settings:{assisted:true,review:false,rest:true}}}
function current(c){return sceneRows(c.manuscript)[c.index]||null}
function append(c,w,text){c.history.unshift({tick:w.tick,text:String(text)});c.history=c.history.slice(0,1200);D.report(w,"Chronicle · "+text)}
function validate(c,w){try{if(!c||c.version!==1||!CampaignXP.valid(c))return false;if(typeof ChapterOne!=="undefined"&&!ChapterOne.validate(c,w))return false;if(typeof DomainOpportunities!=="undefined"&&!DomainOpportunities.validate(c,w))return false;validateManuscript(c.manuscript);if(c.flagHistory)need(Array.isArray(c.flagHistory)&&c.flagHistory.every(h=>h&&id(h.key)&&(h.value===null||["string","number","boolean"].includes(typeof h.value))&&integer(h.tick,0,1e9)&&typeof h.reason==="string"),"Invalid narrative history.");if(c.tracks)need(Object.keys(c.tracks).length===Object.keys(trackDefs).length&&Object.keys(trackDefs).every(k=>integer(c.tracks[k],0,5)),"Bad Chronicle variables.");let rows=sceneRows(c.manuscript);if(!integer(c.index,-1,rows.length-1)||!c.chapters||!c.scenes||!c.awards||!c.flags||!c.accords||!Array.isArray(c.history)||typeof c.finished!=="boolean"||!c.settings||!["assisted","review","rest"].every(k=>typeof c.settings[k]==="boolean"))return false;for(let i=0;i<=c.index;i++){let x=c.chapters[rows[i].chapter.id];need(x&&(i===c.index||x.status==="Complete"),"Missing prior chapter.");}
for(let [key,r] of Object.entries(c.chapters)){let ix=rows.findIndex(x=>x.chapter.id===key);need(ix>=0&&ix<=c.index&&integer(r.start,0,1e9)&&integer(r.end,r.start+12,1e9)&&r.end%12===0&&r.start%12===0&&["Open","Complete"].includes(r.status),"Bad chapter state.");}
for(let [key,r] of Object.entries(c.scenes)){let row=rows.find(x=>x.chapter.scenes.some(s=>s.id===key)),s=row?.chapter.scenes.find(x=>x.id===key);need(s&&c.chapters[row.chapter.id]&&["Revealed","Resolved","Skipped","Pending"].includes(r.status),"Bad scene state.");if(r.narrativeFlags)need(typeof r.narrativeFlags==="object"&&!Array.isArray(r.narrativeFlags)&&Object.values(r.narrativeFlags).every(v=>["string","number","boolean"].includes(typeof v)),"Invalid frozen narrative state.");if(r.cards)need(strs(r.cards)&&new Set(r.cards).size===r.cards.length&&r.cards.every(k=>s.cards?.some(x=>x.id===k)),"Invalid card release state.");if(r.status==="Resolved")need(story(c,s).outcomes.some(o=>o.id===r.outcome)&&typeof r.note==="string","Bad outcome state.");if(r.roll)need(integer(r.roll.actor,0,2)&&integer(r.roll.die,1,20)&&Number.isInteger(r.roll.total)&&typeof r.roll.passed==="boolean","Bad roll state.");if(r.rolls)need(Array.isArray(r.rolls)&&r.rolls.length<=12&&r.rolls.every(q=>integer(q.actor,0,2)&&integer(q.die,1,20)&&Number.isInteger(q.total)&&typeof q.passed==="boolean"),"Bad extended roll state.")}
for(let [k,x] of Object.entries(c.awards))need(rows.some(r=>r.section.id===k&&r.section.awardLevel===x.level)&&integer(x.tick,0,1e9),"Bad milestone.");
if(c.pending)need(integer(c.pending.next,0,rows.length)&&integer(c.pending.target,0,1e9)&&(c.pending.next===c.index+1||c.sceneSeason&&c.pending.next===c.index)&&!c.finished&&Array.isArray(c.pending.reports)&&strs(c.pending.reports),"Bad pending transition.");
if(c.sceneSeason){let turns=[...(c.seasonArchive||[]),...(c.seasonTurn&&!c.seasonTurn.closed?[c.seasonTurn]:[])];need(turns.every(t=>integer(t.start,0,w.tick)&&t.events?.length===3&&new Set(t.events.map(e=>e.owner)).size===3&&t.events.every(e=>D.domain(w,e.owner)?.playerOffice&&["Open","settled","compromise","failed","ignore"].includes(e.status)&&integer(e.severity,1,3))),"Invalid seasonal petitions.");need(new Set(turns.map(t=>t.scene)).size===turns.length,"Duplicate seasonal turn.");if(c.calendarV2){let t=c.seasonTurn;if(t?.kind)need(["story","development"].includes(t.kind)&&integer(t.currentMonth,0,2)&&Number.isInteger(t.start)&&t.start%12===0&&t.start<=w.tick&&(!t.closed?t.start===w.season*12:true),"Invalid chapter calendar turn.");need(new Set(turns.map(t=>t.start)).size===turns.length,"Duplicate calendar season.");}}if(c.finished)need(c.index===rows.length-1&&!c.pending&&c.chapters[rows.at(-1).chapter.id]?.status==="Complete","Bad ending.");
return true}catch{return false}}
function optionalSaga(c,s){return !!(c.calendarV2&&s.saga&&c.manuscript.id==="crowns-of-eire")}
function eligible(c,s){if(optionalSaga(c,s))return false;if(typeof ChapterOne!=="undefined"&&!ChapterOne.eligible(c,s))return false;if(typeof CampaignRevision!=="undefined"&&!CampaignRevision.eligible(c,s))return false;if(typeof CampaignDungeon!=="undefined"&&!CampaignDungeon.eligible(c,s))return false;return (s.requires||[]).every(x=>{if(!x.track)return c.flags[x.flag]===x.equals;let v=trackValue(c,x.track);return x.op==="gte"?v>=x.value:x.op==="lte"?v<=x.value:v===x.value})}
function nextScene(c){let r=current(c);if(!r)return null;for(let s of r.chapter.scenes){let st=c.scenes[s.id];if(st?.status==="Revealed")return s;if((!st||st.status==="Pending")&&eligible(c,s))return s}return null}
function reveal(c,w,st=null){let r=current(c);need(r&&!c.pending&&!c.finished,"No open chapter.");need(!r.chapter.scenes.some(s=>c.scenes[s.id]?.status==="Revealed"),"Resolve the revealed scene first.");for(let s of r.chapter.scenes){if(c.scenes[s.id]&&c.scenes[s.id].status!=="Pending")continue;if(!eligible(c,s)){if(!optionalSaga(c,s))c.scenes[s.id]={status:"Skipped"};continue}if(c.calendarV2){if(w.tick<c.chapters[r.chapter.id].start+CampaignCalendar.releaseOffset(s))return null;}else if(c.sceneSeason&&!s.parentId){need(!c.seasonTurn||c.seasonTurn.closed,"Finish the previous scene season before revealing another scene.");SeasonalCampaign.open(c,w,st,s)}c.scenes[s.id]={...c.scenes[s.id],status:"Revealed",tick:w.tick};if(c.sceneSeason){let ctx=SeasonalCampaign.snapshot(w,s,c);if(ctx&&birthrightBeats[s.id]){let place=Gazetteer.get(s.site),heroes=SeasonalCampaign.domains(w),effects=w.effects.filter(e=>e.level>0&&e.province===place?.province&&(e.until===null||e.until>w.tick)),friendly=effects.find(e=>heroes.some(d=>e.owner===d.id||D.allied(w,d.id,e.owner))),hostile=effects.find(e=>heroes.some(d=>D.atWar(w,d.id,e.owner)));if(friendly||hostile){let e=hostile||friendly;ctx.mods.push({value:hostile?-1:1,label:e.name+" · active realm ritual"});ctx.text+=" An active realm ritual, "+e.name+", affects this locality.";}}c.scenes[s.id].realmContext=ctx;c.scenes[s.id].unavailableCast=(s.npcs||[]).filter(n=>{let p=person(w,n);return p&&(!Politics.active(p)||p.courtDeparted);});}if(typeof ChapterOne!=="undefined")ChapterOne.prepareHarvest(c,w,s,c.scenes[s.id]);if(typeof CampaignFinale!=="undefined")CampaignFinale.prepare(c,w,s);append(c,w,"Revealed "+s.title);return s}return null}
function migrateActivityRelease(c){if(c.activityRelease)return false;for(let row of sceneRows(c.manuscript))for(let s of row.chapter.scenes){let r=c.scenes[s.id];if(!r||r.status==="Skipped")continue;if(!s.saga){r.published=true;if(r.status==="Resolved")r.resultPublished=true}}c.activityRelease=true;return true}
function activityScene(c,sceneId){let row=sceneRows(c.manuscript).find(x=>x.chapter.scenes.some(s=>s.id===sceneId)),s=row?.chapter.scenes.find(x=>x.id===sceneId),r=c.scenes[sceneId];return {row,s,r}}
function migrateIndependentRelease(c){if(c.releaseVersion===2)return false;for(let r of Object.values(c.scenes))if(r.challengePublished)r.responsePublished=true;c.releaseVersion=2;return true}
function canUnlock(c,id){let {row,s,r}=activityScene(c,id);if(c.pending||!row||!s||!c.chapters[row.chapter.id]||optionalSaga(c,s)&&!["Resolved","Revealed"].includes(r?.status))return false;if((s.warBeat||s.dungeonBeat)&&!["Revealed","Resolved"].includes(r?.status))return false;if(c.calendarV2&&CampaignCalendar.sceneMonth(s)>0&&(!r||r.status==="Pending")&&!(c.seasonTurn?.scene===row.chapter.id&&c.seasonTurn?.currentMonth>=CampaignCalendar.sceneMonth(s)))return false;if(r)return ["Revealed","Resolved","Pending"].includes(r.status);if(c.manuscript.chapterOneRevision>=2&&(["s101-voice","s101-flame","s101-objection","s101-p2","s101-ball"].includes(id)||s.ballBeat)&&nextScene(c)?.id!==id)return false;if(c.manuscript.chapterOneRevision>=4&&["s103-closure","s103-secret"].includes(id)&&nextScene(c)?.id!==id)return false;if(s.witnessRevision&&s.parentId&&nextScene(c)?.id!==id)return false;if((s.tailtiu||s.id==="s105-insult")&&nextScene(c)?.id!==id)return false;if(c.finished||current(c)?.chapter.id!==row.chapter.id||!eligible(c,s))return false;let active=nextScene(c);if(c.calendarV2){if(CampaignCalendar.sceneMonth(s)>0&&!(c.seasonTurn?.scene===row.chapter.id&&c.seasonTurn?.currentMonth>=CampaignCalendar.sceneMonth(s)))return false;}else if(c.sceneSeason&&!s.parentId&&c.seasonTurn&&!c.seasonTurn.closed&&c.seasonTurn.scene!==id)return false;return active?.id===id||!!s.parentId&&(active?.parentId||active?.id)===s.parentId}
// Presentation changes are independent of the stored manuscript, so older campaign saves
// keep exactly the same IDs, release history and adjudicated consequences.
function baseStory(c,s){if(s.chapterOneRevision)return {...s,discoveries:(s.cards||[]).filter(k=>!k.map),inlineMaps:(s.cards||[]).filter(k=>k.map),beatNotes:[]};if(c.manuscript.id!=="crowns-of-eire"||typeof CampaignNarrative==="undefined"||!CampaignNarrative[s.id])return {...s,discoveries:s.cards||[],inlineMaps:[],beatNotes:[]};let n=CampaignNarrative[s.id],discoveries=(s.cards||[]).filter(k=>(CampaignDiscoveries[s.id]||[]).includes(k.id)),inlineMaps=(s.cards||[]).filter(k=>k.map&&!discoveries.includes(k)),beatNotes=(s.cards||[]).filter(k=>!discoveries.includes(k)&&s.id!=="s101").map(k=>k.gm);let npcs=s.id==="s108"?(s.npcs||[]).filter(t=>t!=="Gráinne of Tailtiu").concat("Guild steward"):s.id==="s121"?["Grove attendant"]:s.id==="s120"?(s.npcs||[]).filter(t=>t!=="Donnchad the Hollow"):s.id==="s114"?["Dervla of the Grain Road"]:s.id==="s115"?["Border wardens"]:s.npcs;return {...s,npcs,description:n.opening,gm:s.gm+(n.gmExtra?" "+n.gmExtra:""),progression:{...s.progression,readAloud:s.parentId?s.readAloud+" "+(s.progression?.readAloud||""):s.progression?.readAloud||"",description:(s.parentId?n.opening+" ":"")+n.beat},discoveries,inlineMaps,beatNotes,integrated:true}}
function flagLabel(key){return typeof CampaignFlagLabels!=="undefined"&&CampaignFlagLabels[key]||key.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/^./,t=>t.toUpperCase())}
function flagValue(value){return value===undefined?"Not established":value===true?"Yes":value===false?"No":typeof CampaignFlagValues!=="undefined"&&CampaignFlagValues[value]||String(value)}
function branchRules(c){if(c.manuscript.id!=="crowns-of-eire"||typeof CampaignBranches==="undefined")return [];if(!c.manuscript.tailtiuRevision)return CampaignBranches;return CampaignBranches.filter(r=>!(r[0]==="s106"&&["deedPublic","suibneTrust"].includes(r[1]))).map(r=>r[0]==="s106"&&r[1]==="witnessSafe"?["s105",r[1],r[2],r[3],r[4],r[5],r[6]]:r);}
function legacyNarrative(r){return !!(r&&(r.published||r.challengePublished||r.responsePublished||r.resultPublished||r.cards?.length||r.roll||r.status==="Resolved"))}
function narrativeFlags(c,s){let r=c.scenes[s.id];return r?.narrativeFlags||(legacyNarrative(r)?{}:c.flags)}
function lockNarrative(c,s,r){if(!r.narrativeFlags)r.narrativeFlags=copy(legacyNarrative(r)?{}:c.flags)}
// Authored political repercussions, keyed to outcomes' actual flags rather than generic grades.
const politicalReactions={
 s105:["brega","$crown","suibneTrust",[[true,2],[false,0]]],
 s117:["brega","$crown","suibneBond",[["kin",2],["truce",1],["rival",-2]]],
 s118:["brega","$crown","borderSettled",[[true,1],[false,-2]]],
 s119:["circle","$flame","fireCovenant",[[true,2],[false,0]]],
 s202:["brega","$crown","boyneHearing",[["accepted",2],["contested",-2]]],
 s204:["brega","$crown","boyneKin",[["bonded",2]]],
 s203:["brega","$voice","grainEscort",[["secured",1],["failed",-1]]],
 s206:["grove","$flame","boyneSanctuary",[["protected",2],["limited",1],["refused",-1]]],
 s209:["norseD","$voice","silverReceipts",[["secured",1],["failed",-1]]],
 s210:["roman","$voice","imperialTrade",[["mixed",2],["narrow",1],["refused",-2]]],
 s212:["norseD","$voice","silverCovenant",[["pledged",1],["trial",1],["separate",-1]]],
 s213:["laigin","$crown","laiginTerms",[["accepted",2],["conditional",0],["refused",-2]]],
 s214:["church","$flame","wellPeace",[["shared",2],["temporary",0],["divided",-2]]],
 s217:["church","$flame","namesCharter",[["dual",1],["contested",-1]]],
 s219:["chenn","$crown","slaneyTerms",[["accepted",2],["conditional",0],["refused",-2]]],
 s220:["march","$crown","marcherReview",[["mixed",2],["standstill",1],["separate",-1]]],
 s223:["wex","$crown","seaMandate",[["protect",2],["mediate",1],["escalate",-1]]]
};
function reactionEffects(s,o){let r=politicalReactions[s.id],flag=r&&o.effects.find(e=>e.type==="flag"&&e.flag===r[2]);if(!flag)return [];let delta=r[3].find(x=>x[0]===flag.value)?.[1]||0;if(s.id==="s105"&&flag.value===false&&["failure","graded-major-failure","major-failure"].includes(o.id))delta=-2;if(s.id==="s119"&&flag.value===false&&o.id==="failure")delta=-2;return delta?[{type:"rs",from:r[0],to:r[1],delta}]:[]}
// Existing scene beats have political follow-through, not additional compulsory months.
const birthrightBeats={
 s103:{note:"The witness affair is also a threat to the legitimate blooded succession. If the escort escapes, a credible report of danger to the household opens a later protection undertaking.",when:"failure",crisis:"Assassination",owner:"$crown",province:"m1",reason:"The failed witness rescue exposed a threat to the ruling household."},
 s105:{note:"The rival claim can mobilise dissatisfied oath-houses. If negotiations fail, the GM can resolve the resulting organised resistance via the rebellion opportunity or normal loyalty actions.",when:"failure",crisis:"Rebellion",owner:"$crown",province:"m6",reason:"The rival's public challenge has organised dissent around Tailtiu."},
 s113:{note:"The illicit tolls are an attempted theft of charter authority, not a change of legal ownership. Expose the claim or recover a contested guild charter later.",when:"failure",crisis:"Charter dispute",owner:"$voice",province:"m6",reason:"Unresolved double levies undermine the Tailtiu guild charter."},
 s114:{note:"Witness protection is a genuine espionage and assassination-prevention objective; refusal of safe terms may expose the merchant to retaliation.",when:"failure",crisis:"Assassination",owner:"brega",person:"Dervla of the Grain Road",province:"m4",reason:"A commercial witness has sought protection from retaliation."},
 s119:{note:"A blooded ritualist may propose protection through an actually researched and cast realm ritual. The college retains its charter; describe any existing Veil or Sacred Assembly rather than granting free magic."},
 s120:{note:"Donnchad's research notes mention deliberate usurpation of divine blood as a forbidden practice. A rumour of a bloodtheft plot can be investigated later; no death or theft is presumed.",when:"any",crisis:"Bloodtheft",owner:"$flame",province:"m3",reason:"The correspondence reveals a credible threat that a blooded scion may be targeted for usurpation."},
 s121:{note:"Use actually active sacred realm magic in the province as support. An Otherworld guardian is not automatically a blooded scion."},
 s202:{note:"Inspect current dynastic records and warrants. A court in contested succession requires recognition of its actual delegate, not automatic continuity."},
 s203:{note:"The convoy protects both carriers and legal evidence; loss of the charter leaves a future recovery undertaking.",when:"failure",crisis:"Charter dispute",owner:"$voice",province:"m6",reason:"Lost grain records endanger the guild's recognised charter."},
 s206:{note:"Show how Source and Temple access, investment and cast realm rituals protect independent sanctuaries; casting uses the normal action economy."},
 s209:{note:"The warehouse attack may conceal a threat to a blooded commercial patron. If the evacuation fails, a protection investigation becomes available.",when:"failure",crisis:"Assassination",owner:"norseD",province:"l1",reason:"A fire and lost receipts leave the port court vulnerable to a credible plot."},
 s215:{note:"Distinguish corrupted creatures from bloodtheft. A hostile ritual effect can be countered through the ordinary Unweave Realm Ritual action."},
 s216:{note:"The reflection hints that stolen divine blood and realm-scale magic can distort the Otherworld. Treat the evidence as tentative; do not assume the visitor is a perpetrator.",when:"any",crisis:"Bloodtheft",owner:"circle",province:"m3",reason:"The hazel reflection raises a credible warning of an attempt upon a blooded sacred custodian."},
 s220:{note:"Disputed land grants threaten practical control of existing charters; a subsequent hearing or holding contest is needed for a legal change.",when:"failure",crisis:"Charter dispute",owner:"$crown",province:"m6",reason:"Separate jurisdictions invite opportunistic rival claims against Mide's charter."},
 s222:{note:"Refer to current living kin, marriages and heirs. Any succession, marriage or inheritance remains separate from consent to political union."},
 s224:{note:"A compact must be signed by actual recognised regents; disputed succession or rebellion may delay a court's pledge."}
};
function birthrightStory(s,out){if(s.id==="s103"&&s.chapterOneRevision)return out;let b=birthrightBeats[s.id];if(!b)return out;return {...out,gm:out.gm+" "+b.note,beatNotes:[...(out.beatNotes||[]),b.note],outcomes:out.outcomes.map(o=>({...o,effects:[...o.effects,...(b.crisis&&(b.when==="any"||o.id===b.when)?[{type:"crisis",crisis:b.crisis,owner:b.owner,province:b.province,person:b.person,reason:b.reason}]:[])]}))}}
function relationshipStory(c,s,out){if(c.manuscript.id!=="crowns-of-eire")return out;return birthrightStory(s,{...out,outcomes:out.outcomes.map(o=>({...o,effects:[...o.effects,...reactionEffects(s,o)]}))})}
function syncCampaignRS(c,w){if(c.rsMigrated||c.manuscript.id!=="crowns-of-eire")return;c.rsMigrated=true;let crown=byCode(w,"$crown");for(let [code,a] of Object.entries(c.accords||{})){let d=byCode(w,code);if(!a.rsRecorded&&d&&crown&&d!==crown){DomainNPC.shiftRS(w,d.id,crown.id,a.status==="ratified"?2:a.status==="pledged"?1:a.status==="withdrawn"?-2:-1,"Previously confirmed compact · "+a.status);a.rsRecorded=true}}for(let row of sceneRows(c.manuscript))for(let s of row.chapter.scenes){let r=c.scenes[s.id];if(r?.status!=="Resolved"||r.omitEffects||r.rsRecorded)continue;let o=story(c,s).outcomes.find(o=>o.id===r.outcome);if(!o)continue;for(let e of o.effects.filter(e=>e.type==="rs"))DomainNPC.shiftRS(w,requireDomain(w,e.from).id,requireDomain(w,e.to).id,e.delta,"Previously confirmed · "+s.title);r.rsRecorded=true}}
function story(c,s){let out=baseDynamicStory(c,s);if(c.calendarV2&&s.id==="s105"){out={...out,description:out.description?.replace(/summer gathering/,"harvest gathering")};}if(c.calendarV2&&s.id==="s224"){out={...out,description:out.description?.replace(/Two more years have passed\./,"Years of eastern diplomacy and development have led to this assembly." )};if(out.progression)out.progression={...out.progression,description:out.progression.description?.replace(/Two more years have passed\./,"Years of eastern diplomacy and development have led to this assembly.")};}if(typeof StrategicCampaign!=="undefined")out=StrategicCampaign.decorate(c,s,out);if(typeof CampaignWar!=="undefined")out=CampaignWar.decorate(c,s,out);let result=gradedStory(relationshipStory(c,s,typeof CampaignDungeon!=="undefined"?CampaignDungeon.decorate(c,s,out):out));let absent=c.scenes[s.id]?.unavailableCast||[];if(absent.length){let names=absent.join(", "),mentions=t=>absent.some(name=>String(t||"").includes(name)),neutral="The people actually present put their testimony before the company. Any absent court or witness must answer through a verified representative or surviving record.";result={...result,npcs:(result.npcs||[]).filter(n=>!absent.includes(n)),readAloud:mentions(result.readAloud)?neutral:result.readAloud,description:result.description+" Confirm actual attendance; absent witnesses cannot make personal promises.",progression:result.progression?{...result.progression,readAloud:mentions(result.progression.readAloud)?neutral:result.progression.readAloud}:result.progression,beatNotes:[...(result.beatNotes||[]),"Unavailable cast at release: "+names+". Use an authorised representative or verified record; do not assign dialogue or commitments to an absent person. Original suggested dialogue remains GM reference."]};}if(typeof CampaignFinale!=="undefined")result=CampaignFinale.decorate(c,s,result);result=typeof CampaignRevision!=="undefined"?CampaignRevision.decorate(c,s,result):result;return CampaignXP.annotate(c,typeof ChapterOne!=="undefined"?ChapterOne.decorate(c,s,result):result)}
function baseDynamicStory(c,s){let out=baseStory(c,s);if(c.manuscript.id==="crowns-of-eire"&&typeof CourtPersonnel!=="undefined")out=CourtPersonnel.decorate(s,out);let ctx=c.scenes[s.id]?.realmContext;if(ctx){out={...out,description:[out.description,ctx.text].filter(Boolean).join(" "),beatNotes:[...(out.beatNotes||[]),...(ctx.war?["Secure actual safe conduct or substitute an authorised representative; no treaty is presumed."]:[])]};out.narrativeModifiers=ctx.mods;out.narrativeModifier=Math.max(-3,Math.min(3,ctx.mods.reduce((n,m)=>n+m.value,0)));let base=out.outcomes.find(o=>o.id==="weak");if(base&&s.challenge.kind==="check"&&ctx.mods.some(m=>m.value>0)){let label=ctx.courtSupport?"Call on a loyal court specialist":ctx.trade?"Call on established trade contacts":ctx.source?"Consult the charter’s sacred keepers":"Call on loyal local witnesses";out.outcomes=[...out.outcomes,{...copy(base),id:"charter-support",label,responseLabel:label+" — Minor Success",gm:"Requires the recorded satisfactory check with actual assistance. "+base.gm}];}}let flags=narrativeFlags(c,s),rules=branchRules(c).filter(([target,key,value])=>target===s.id&&flags[key]===value);if(!rules.length)return out;let openingFlags=new Set(["s103:witnessTrail","s104:witnessSafe","s106:witnessSafe","s108:fairGuarantee","s114:borderCase","s116:crossingOpen","s119:borderSettled","s123:justice","s124:fosterOath"]),isOpening=x=>!s.parentId&&openingFlags.has(s.id+":"+x[1]),publicRule=x=>{if(!/^saga/.test(x[1]))return true;let source=(c.flagHistory||[]).find(h=>h.key===x[1]&&h.value===x[2]);return !!source&&(c.opportunities||[]).some(r=>r.offer?.sagaId===source.scene&&r.shared);},openingTexts=rules.filter(x=>isOpening(x)&&publicRule(x)).map(x=>x[3]).filter(Boolean),texts=rules.filter(x=>!isOpening(x)&&publicRule(x)).map(x=>x[3]).filter(Boolean),gm=rules.flatMap(x=>publicRule(x)?[x[4]]:[x[4],x[3]+" (Private saga context: do not disclose without assent.)"]).filter(Boolean),modifiers=[...(out.narrativeModifiers||[]),...rules.filter(x=>x[5]).map(x=>({flag:x[1],label:flagLabel(x[1]),value:x[5]}))],outcomes=out.outcomes.slice();
for(let [,key,value,,,delta,option] of rules){if(!option)continue;let [id,label,player,base]=option,original=outcomes.find(x=>x.id===base);if(original&&!outcomes.some(x=>x.id===id))outcomes.push({...copy(original),id,label,responseLabel:label,player,when:"any",gm:"Conditional approach · "+flagLabel(key)+". Confirm the stated result was actually achieved. "+original.gm});}
let mod=Math.max(-3,Math.min(3,modifiers.reduce((a,x)=>a+x.value,0)));return {...out,progression:out.progression?{...out.progression,description:[out.progression.description,...texts].filter(Boolean).join(" ")}:out.progression,description:[out.description,...openingTexts,...(out.progression?[]:texts)].filter(Boolean).join(" "),beatNotes:[...(out.beatNotes||[]),...gm],outcomes,narrativeModifiers:modifiers,narrativeModifier:out.challenge.kind==="check"?mod:0,branchFlags:rules.map(x=>x[1])}}
function narrativeLedger(c){let rows=sceneRows(c.manuscript),all=rows.flatMap(r=>r.chapter.scenes),items=new Map();for(let s of all)for(let o of s.outcomes)for(let e of o.effects||[])if(e.type==="flag"){let x=items.get(e.flag)||{key:e.flag,label:flagLabel(e.flag),values:[],sources:[],targets:[]};if(!x.values.some(v=>v===e.value))x.values.push(e.value);if(!x.sources.some(v=>v.id===s.id))x.sources.push({id:s.id,title:s.title});items.set(e.flag,x)}
for(let key of Object.keys(c.flags))if(!items.has(key))items.set(key,{key,label:flagLabel(key),values:[c.flags[key]],sources:[],targets:[]});
for(let x of items.values()){let value=c.flags[x.key],entries=(c.flagHistory||[]).filter(e=>e.key===x.key),source=entries[0];if(!source&&value!==undefined){let prior=all.filter(s=>{let r=c.scenes[s.id];return r?.status==="Resolved"&&!r.omitEffects&&story(c,s).outcomes.find(o=>o.id===r.outcome)?.effects.some(e=>e.type==="flag"&&e.flag===x.key&&e.value===value)}).at(-1);if(prior)source={scene:prior.id,tick:c.scenes[prior.id].tick,reason:"Recorded outcome (older save)"}}x.value=value;x.status=value!==undefined?flagValue(value):x.sources.some(s=>c.scenes[s.id]?.status==="Resolved")?"Not established":"Awaiting scene";x.source=source;x.history=entries;x.targets=branchRules(c).filter(r=>r[1]===x.key).map(r=>({id:r[0],title:all.find(s=>s.id===r[0])?.title||r[0],value:r[2],text:r[3],gm:r[4],modifier:r[5]||0,option:r[6]?.[1]||"",active:value===r[2],frozen:!!(c.scenes[r[0]]?.narrativeFlags||legacyNarrative(c.scenes[r[0]])),applied:c.scenes[r[0]]?.narrativeFlags?.[x.key]===r[2]}));x.future=typeof CampaignFlagFuture!=="undefined"&&CampaignFlagFuture[x.key]||"";if(x.values.some(v=>typeof v==="boolean"))x.values=[true,false];}return [...items.values()]}
function overrideFlag(c,w,key,value,reason){let x=narrativeLedger(c).find(f=>f.key===key);need(x&&nonempty(reason)&&!c.pending,"Select a flag and record a reason; finish seasonal transitions first.");need(value===undefined||x.values.some(v=>v===value),"Invalid narrative value.");c.flagHistory??=[];if(value===true&&["deedPublic","deedPrivate","deedSuppressed"].includes(key))for(let k of ["deedPublic","deedPrivate","deedSuppressed"].filter(k=>k!==key&&c.flags[k]===true)){c.flags[k]=false;c.flagHistory.unshift({key:k,value:false,tick:w.tick,scene:null,reason:"Superseded by "+flagLabel(key)+" · "+reason,override:true})}if(value===undefined)delete c.flags[key];else c.flags[key]=value;c.flagHistory.unshift({key,value:value===undefined?null:value,tick:w.tick,scene:null,reason:String(reason),override:true});append(c,w,"GM narrative ruling · "+flagLabel(key)+" → "+flagValue(value)+" · "+reason);return true}
function unlockActivity(c,w,sceneId,kind,cardId=""){migrateActivityRelease(c);migrateIndependentRelease(c);let {row,s,r}=activityScene(c,sceneId);need(canUnlock(c,sceneId),"Activity is not yet available.");if(!r){let active=nextScene(c);if(active?.id===sceneId&&!row.chapter.scenes.some(x=>c.scenes[x.id]?.status==="Revealed")){reveal(c,w);r=c.scenes[sceneId]}else r=c.scenes[sceneId]={status:"Pending",tick:w.tick}}
lockNarrative(c,s,r);
if(kind==="intro"){need(!r.published,"Introduction already unlocked.");r.published=true}
else if(kind==="challenge"){need(!r.challengePublished,"Beat already unlocked.");r.challengePublished=true;if(typeof CampaignWar!=="undefined"&&s.warBeat)CampaignWar.brief(c,w,s,r)}
else if(kind==="response"){need(!r.responsePublished,"Response already unlocked.");r.responsePublished=true;if(r.status==="Resolved")r.resultPublished=true}
else if(kind==="result"){need(r.status==="Resolved"&&!r.resultPublished,"Resolve the response before unlocking its result.");r.resultPublished=true;r.responsePublished=true}
else{need(kind==="card"&&story(c,s).discoveries.some(x=>x.id===cardId),"Only independent discoveries can be released separately.");r.cards??=[];need(!r.cards.includes(cardId),"Card already released.");r.cards.push(cardId)}
c.history.unshift({tick:w.tick,text:"Unlocked "+s.title+" · "+(kind==="card"?s.cards.find(x=>x.id===cardId).title:kind)});return true}
function publishScene(c,w,sceneId){return unlockActivity(c,w,sceneId,"intro")}
function publishResult(c,w,sceneId){return unlockActivity(c,w,sceneId,"result")}
function releaseCard(c,w,sceneId,cardId){return unlockActivity(c,w,sceneId,"card",cardId)}
function publicChallenge(s){let x=s.challenge;if(s.warBeat)return {title:"Player response",text:s.progression.action,instructions:"Military results are calculated from actual movement, supply and contact. No outcome is selected manually."};if(x.kind==="check"){let specific={s101:"One spokesperson presents the compact to the assembly.","s101-objection":"Answer Eógan and present the actual oaths to the assembly.",s105:"Negotiate the rival's conditions.",s106:"State the precedents and witness agreements supporting the proposed settlement.",s113:"Compare the charters and witness accounts.",s118:"Negotiate the terms of the road covenant."};return {title:s.progression?"Player response":"Skill / ability challenge",text:s.progression?s.progression.action:"Attempt the indicated check.",skill:s.ballBeat?s.ballBeat.skills.join(" / "):x.skill,checkType:x.opposed?"Opposed check":x.check==="skill"?"Skill test":x.check==="save"?"Saving throw":"Ability check",instructions:s.tailtiu?x.text:specific[s.id]||x.text,...(x.sequence?{sequence:{successes:x.sequence.successes,failures:x.sequence.failures,tasks:x.sequence.tasks.slice()}}:{})}}return x.kind==="battle"?{title:s.progression?"Player response":x.scale==="realm"?"Realm battle":"Personal encounter",text:s.progression?s.progression.action:"Resolve the encounter at the table using the released information."}:{title:s.progression?"Player response":"Roleplay / decision",text:s.progression?s.progression.action:"Discuss the situation and decide on an approach."}}
function gradedStory(s){if(s.challenge.kind!=="check")return s;let outcomes=s.outcomes.slice(),positive=outcomes.find(o=>o.when==="strong")||outcomes.find(o=>o.when==="success"),minor=outcomes.find(o=>o.when==="weak")||positive,negative=outcomes.find(o=>o.when==="failure");if(!positive||!negative)return s;
 let add=(id,when,base,player,gm,manual=[])=>{if(!outcomes.some(o=>o.when===when))outcomes.push({...copy(base),id,when,label:D.gradeLabel(when),responseLabel:D.gradeLabel(when),player:base.player+(player?" "+player:""),gm:base.gm+(gm?" "+gm:""),manual:[...(base.manual||[]),...manual]})};
 add("graded-success","success",positive,"","The objective is achieved as written; no additional major-success advantage.");
 add("graded-minor","weak",minor,"","The objective is achieved with limited leverage.");
 add("graded-major","strong",positive,"","The objective is achieved with exceptional leverage; adjudicate a fitting additional benefit.",["Record one appropriate extra benefit (information, leverage or aid) if supported by the scene."]);
 add("graded-major-failure","major-failure",negative,"The setback is particularly serious.","Apply the written failure consequences once, then adjudicate a further scene-appropriate complication; do not invent deaths or compulsory costs.",["Record the additional complication and its actual consequences (e.g. lost leverage, exposed contacts, delay or new threat)."]);
 return {...s,outcomes:outcomes.map(o=>o.when==="strong"&&o.id!=="graded-major"?{...o,gm:o.gm+" Exceptional success may earn additional scene-appropriate leverage.",manual:[...(o.manual||[]),"Record additional leverage, evidence or assistance earned on this exceptional result, if supported by the scene."]}:o)}}
function outcomeName(o){return o?.responseLabel||(["strong","success","weak","failure","major-failure"].includes(o?.id)?D.gradeLabel(o.id):o?.label)}
function grade(roll,dc){if(!roll)return "";if(roll.opposition){let m=roll.total-roll.opposition.total;return m>=10?"strong":m>0?"success":m===0?"weak":m<=-10?"major-failure":"failure";}return D.marginGrade(roll.total-dc)}
function checkProgress(r,c){let seq=c.sequence;if(!seq||r?.roll&&!r.rolls){let g=grade(r?.roll,c.dc);return {successes:r?.roll?.passed?1:0,failures:r?.roll&&!r.roll.passed?1:0,done:!!g,grade:g,rolls:r?.roll?[r.roll]:[]}}let rolls=r?.rolls||[],successes=rolls.filter(q=>q.passed).length,failures=rolls.length-successes,done=successes>=seq.successes||failures>=seq.failures,mean=rolls.length?rolls.reduce((a,q)=>a+q.total-c.dc,0)/rolls.length:0;return {successes,failures,done,grade:done?(successes>=seq.successes?(failures?"weak":D.marginGrade(Math.max(0,mean))):mean<=-10?"major-failure":"failure"):"",rolls}}
function matching(o,r,c){let g=checkProgress(r,c).grade;return o.when==="any"||o.when===g}

function open(c,w,idx,st,rng){let row=sceneRows(c.manuscript)[idx];need(w.tick%12===0&&row&&!c.chapters[row.chapter.id],"Chapter requires a fresh season.");c.index=idx;c.chapters[row.chapter.id]={start:w.tick,end:w.tick+12,status:"Open"};c.pending=null;if(c.sceneSeason&&typeof CampaignCalendar!=="undefined"&&CampaignCalendar.supported(c)){c.calendarV2=true;SeasonalCampaign.open(c,w,st,CampaignCalendar.storyTurn(row),rng);prepareUnlockedMonth(c,w,rng);}append(c,w,"Opened "+row.chapter.title+" · "+seasonNames[w.season%4]);reveal(c,w,st)}
function party(s){return s.characters.map((x,i)=>({i,c:x,s:x.sheet})).filter(x=>x.s)}
function syncPartyToWorld(st,w){for(let pc of st.characters){if(!pc.officePerson||!pc.sheet)continue;let p=Politics.person(w,pc.officePerson);need(p&&p.name===pc.sheet.build.name,"Linked player office no longer matches the hero.");E.applyNPC(w,p,copy(pc.sheet))}}
function syncPartyFromWorld(st,w){for(let pc of st.characters){if(!pc.officePerson)continue;let p=Politics.person(w,pc.officePerson);if(!p?.sheet)continue;pc.sheet=copy(p.sheet);let b=pc.sheet.build;Object.assign(pc,{name:b.name,level:b.level,blood:b.blood,lineage:b.lineage,corruption:b.corruption,class:b.class,faith:b.faith,culture:b.culture,species:b.species})}}
function installMide(c,w,st){need(c.manuscript.id==="crowns-of-eire"&&c.index<0&&!c.pending,"Set up the three offices before starting Book I.");requireParty(st);need(st.characters.every(x=>x.sheet.build.level===1&&x.sheet.build.blood>0&&!x.officePerson),"Create three blooded level-one heroes first.");let d=requireDomain(w,"mide"),targets=[Politics.person(w,d.heirPerson),Politics.person(w,d.offices.Guild||d.offices.guild),Politics.person(w,d.offices.Source||d.offices.source)];need(targets.every(Boolean)&&new Set(targets.map(p=>p.id)).size===3,"The starting Mide offices are not available.");let names=st.characters.map(x=>x.sheet.build.name);need(new Set(names).size===3&&names.every((n,i)=>!w.people.some(p=>p.name===n&&p.id!==targets[i].id)),"Choose distinct names not used by other people.");targets.forEach((p,i)=>{let pc=st.characters[i],old=p.name;p.name=pc.sheet.build.name;pc.officePerson=p.id;for(let u of w.units)if(u.commander===old)u.commander=p.name;for(let r of w.relics||[])if(r.custodian===old)r.custodian=p.name;p.dossier=undefined;pc.sheet.runtime.location=p.home||d.seat;E.applyNPC(w,p,copy(pc.sheet));});Politics.succeed(w,d.id,targets[0].id);d.npc.mode="Manual";if(typeof SeasonalCampaign!=="undefined"){SeasonalCampaign.install(w,st);c.sceneSeason=true;}if(typeof ChapterOne!=="undefined")ChapterOne.installed(c,w,st);syncPartyFromWorld(st,w);append(c,w,"The three blooded PCs assumed the Crown, Guild and Source offices of Mide.")}
function requireParty(s){need(s.characters.length===3&&s.characters.every(x=>x.sheet&&E.validateSheet(x.sheet)),"Complete the three character sheets before beginning the campaign.")}
function roll(c,w,st,sceneId,actor,mode="Normal",external=null,rng=()=>1+Math.floor(Math.random()*20),opts={}){let row=current(c),s=row?.chapter.scenes.find(x=>x.id===sceneId),r=c.scenes[sceneId];need(!c.pending&&s&&r?.status==="Revealed"&&s.challenge.kind==="check"&&!checkProgress(r,s.challenge).done,"No unresolved check available.");need(integer(actor,0,2)&&["Normal","Advantage","Disadvantage"].includes(mode),"Select a hero and roll mode.");if(s.id==="s105-fair-trade")need(r.commercePlan,"Record the merchant and commercial prospects before rolling.");if(s.id==="s105-fair-access")need(r.fairAllocation,"Record the Voice’s actual fairground allocation before rolling.");if(s.id==="s105-fair-friends")need(r.fairHelp,"Record the Voice’s actual assistance with Éilis’s stall before rolling.");lockNarrative(c,s,r);s=story(c,s);let sheet=st.characters[actor]?.sheet;need(sheet&&sheet.runtime.status==="Active"&&sheet.runtime.hp>0,"Hero must be active and conscious.");let ch=s.challenge;need(ch.kind==="check","No skill check available for this encounter.");if(s.ballBeat){need(actor===s.ballBeat.actor,"Use the designated hero for this ball beat.");let skill=opts.skill||ch.skill;need(s.ballBeat.skills.includes(skill),"Choose a permitted skill for the described approach.");ch={...ch,skill};if(s.ballBeat.kind==="faith"){need(["tradition","church","pluralism","restraint"].includes(opts.position),"State the religious position before rolling.");r.ballPosition=opts.position;}if(s.id==="s101-ball-donnchad"){need(["probe","encourage","reject"].includes(opts.position),"State your approach to Donnchad.");r.ballPosition=opts.position;}}let d=E.derived(sheet.build),conditions=(sheet.runtime.conditions||[]).map(x=>String(x).toLowerCase()),adv=Array.isArray(opts.advantages)?opts.advantages.slice():[],dis=Array.isArray(opts.disadvantages)?opts.disadvantages.slice():[];need(strs(adv)&&strs(dis),"Invalid modifier sources.");if(mode==="Advantage")adv.push("GM roll mode");if(mode==="Disadvantage")dis.push("GM roll mode");if(conditions.includes("poisoned")&&ch.check!=="save")dis.push("Poisoned");mode=adv.length&&dis.length?"Normal":adv.length?"Advantage":dis.length?"Disadvantage":"Normal";let base=ch.check==="save"?d.saves[ch.skill]:ch.check==="ability"?d.m[ch.skill]:d.skill[ch.skill];if(ch.ability)base+=d.m[ch.ability]-d.m[C.skills[ch.skill]];let exhaustion=-2*(sheet.runtime.exhaustion||0),extra=opts.adjustment??0;need(integer(extra,-20,20)&&(!extra||nonempty(opts.reason)),"Record the reason for any flat adjustment.");let sources=s.narrativeModifiers||[];if(s.ballBeat&&r.realmContext){let ctx=r.realmContext,labels=["Active local trade contacts","Established local source charter","Local loyalty to Crown","Active war with territorial ruler"];sources=sources.filter(m=>!labels.includes(m.label));if(ctx.trade&&["Persuasion","Investigation"].includes(ch.skill))sources.push({label:labels[0],value:1});if(ctx.source&&["Arcana","Religion","Nature"].includes(ch.skill))sources.push({label:labels[1],value:1});if(ctx.law&&["Persuasion","Insight"].includes(ch.skill))sources.push({label:labels[2],value:1});if(ctx.war&&["Persuasion","Deception"].includes(ch.skill))sources.push({label:labels[3],value:-2});}let socialSources=c.manuscript.id==="crowns-of-eire"?Reputation.sceneMods(w,s,r,Politics.person(w,st.characters[actor]?.officePerson),ch.skill):[],social=Math.max(-3,Math.min(3,socialSources.reduce((a,b)=>a+b.value,0)));let narrative=s.ballBeat?Math.max(-3,Math.min(3,sources.reduce((a,b)=>a+b.value,0))):s.narrativeModifier||0,mod=base+exhaustion+extra+narrative+social;
let task="";if(ch.sequence){let used=(r.rolls||[]).filter(q=>q.passed).map(q=>q.task);task=opts.task||ch.sequence.tasks.find(t=>!used.includes(t));need(ch.sequence.tasks.includes(task)&&!used.includes(task),"Choose an unfinished contribution.");}
let dice=external!==null?external:[rng(),...(mode==="Normal"?[]:[rng()])];need(Array.isArray(dice)&&dice.length===(mode==="Normal"?1:2)&&dice.every(x=>integer(x,1,20)),"Enter one d20 or two dice for the effective roll mode.");let die=mode==="Advantage"?Math.max(...dice):mode==="Disadvantage"?Math.min(...dice):dice[0];let opposition=null;if(ch.opposed){let rival=person(w,ch.opposed.name),contact=Reputation.contact(w,s,r);need(Politics.active(rival)&&!rival.courtDeparted&&rival.sheet&&Politics.active(contact)&&!contact.courtDeparted,"Both participants in the rivalry must be present.");let rd=E.derived(rival.sheet.build),raw=opts.opponentDie==null||opts.opponentDie===""?rng():Number(opts.opponentDie);need(integer(raw,1,20),"Enter a valid opposing d20.");let relationship=Reputation.band(DomainNPC.personalRS(w,contact.id,rival.id)),exhaustion=-2*(rival.sheet.runtime.exhaustion||0),base=rd.skill[ch.opposed.skill],mod=base+relationship+exhaustion;opposition={name:rival.name,skill:ch.opposed.skill,die:raw,mod,base,relationship,exhaustion,total:raw+mod};}r.roll={actor,mode,dice,die,mod,base,...(s.ballBeat?{skill:ch.skill}:{}),exhaustion,adjustment:extra,...(social?{socialAdjustment:social,socialSources}:{}),...(narrative?{narrativeAdjustment:narrative,narrativeSources:sources}:{}),reason:String(opts.reason||""),advantages:adv,disadvantages:dis,task,total:die+mod,...(opposition?{opposition}:{}),passed:die+mod>=(opposition?.total??ch.dc)};if(ch.sequence){r.rolls??=[];r.rolls.push(copy(r.roll))}append(c,w,s.title+": "+sheet.build.name+" rolled "+r.roll.total+(opposition?" vs "+opposition.name+" "+opposition.total:" vs DC "+ch.dc));return r.roll}
function requireDomain(w,code){let d=byCode(w,code);need(d,"Unknown realm "+code);return d}
function requirePerson(w,name){let p=person(w,name);need(p,"Unknown person "+name);return p}
function setAccord(c,w,code,status,note){let d=requireDomain(w,code);need(d.atlasCode!=="deep","The Fomorian expedition is not an Éire crown member.");if(status==="ratified"&&w.politicsEdition)need(Politics.active(Politics.person(w,d.regentPerson)),"The realm needs a recognised living regent before ratification.");let before=c.accords[code]?.status;c.accords[code]={status,tick:w.tick,note,rsRecorded:true,regent:d.regentPerson||""};if(before!==status){let crown=byCode(w,"$crown");let delta=status==="ratified"?2:status==="pledged"?1:status==="withdrawn"?-2:-1;if(crown&&crown!==d)DomainNPC.shiftRS(w,d.id,crown.id,delta,note||"Compact "+status);}if(w.highCrown&&status!=="ratified")w.highCrown.members=w.highCrown.members.filter(x=>x!==d.id);if(w.highCrown&&status==="ratified"&&!w.highCrown.members.includes(d.id)){need(w.highCrown.members.every(x=>!D.atWar(w,x,d.id)),"Settle active wars before admitting the realm.");w.highCrown.members.push(d.id)}}
function apply(c,w,st,e,actor,note){validateEffect(e);let target=()=>e.target==="party"?party(st):party(st).filter(x=>x.i===actor);switch(e.type){
case "strategic":if(typeof StrategicCampaign!=="undefined")StrategicCampaign.apply(c,w,e);break;
case "crisis":{let d=requireDomain(w,e.owner),target=e.person?person(w,e.person):null;if(!target&&["Assassination","Bloodtheft"].includes(e.crisis))target=Politics.person(w,d.regentPerson);if(target&&!Politics.active(target))break;let province=e.province||target?.home||d.seat||"",h=e.crisis==="Charter dispute"?w.holdings.find(h=>h.owner===d.id&&h.province===province&&h.rank>0):null;Politics.createCrisis(w,{type:e.crisis,owner:d.id,person:target?.id||"",province,holding:h?.id||"",source:note,reason:e.reason,publicText:e.publicText||e.reason,due:3});break}
case "rs":DomainNPC.shiftRS(w,requireDomain(w,e.from).id,requireDomain(w,e.to).id,e.delta,note);break;
case "track":shiftTrack(c,w,e.track,e.delta,note);break;
case "flag":c.flags[e.flag]=e.value;break;
case "site":{let s=Gazetteer.get(e.site),award=e.award||"";if(award&&!Gazetteer.available(w,s).some(x=>x[0]===award))award="";Gazetteer.record(w,e.site,{status:e.status,controller:e.controller?requireDomain(w,e.controller).id:"",award,note,consent:true});break}
case "loyalty":{let p=D.province(w,e.province),d=e.domain?requireDomain(w,e.domain):D.domain(w,p.owner);need(d,"No legal ruler.");p.loyalty[d.id]=clamp((p.loyalty[d.id]??2)+e.delta,0,4);break}
case "faction":{let d=requireDomain(w,e.domain),f=w.factions.find(x=>x.domain===d.id&&(x.id===e.faction||x.name===e.faction));need(f,"Unknown faction "+e.faction);Politics.adjustFaction(w,f.id,clamp(f.loyalty+e.loyalty,0,4),clamp(f.pressure+e.pressure,0,4));break}
case "relation":D.setRelation(w,requireDomain(w,e.a).id,requireDomain(w,e.b).id,e.relation);break;
case "accord":for(let code of e.domains)setAccord(c,w,code,e.status,note);break;
case "union":{if(typeof CampaignFinale!=="undefined"&&c.manuscript.id==="crowns-of-eire"&&c.manuscript.books.length===5){let q=CampaignFinale.council(c,w);need(q.full&&q.rows.length===e.required.length&&q.rows.every(r=>e.required.includes(r.code)),"Final crown requires current sovereign consent and settled territory.");}let members=e.required.map(code=>requireDomain(w,code));need(e.required.every(code=>c.accords[code]?.status==="ratified"),"Not all required realms have ratified the compact.");need(members.every(a=>members.every(b=>!D.atWar(w,a.id,b.id))),"Resolve wars between signatories before unification.");need(!members.some(d=>d.atlasCode==="deep"),"Fomorian Sea March is not a required Éire member.");let crown=requireDomain(w,e.anchor||"mide");need(members.some(d=>d.id===crown.id),"Council seat must be a member.");w.highCrown={anchor:crown.id,members:members.map(d=>d.id),required:members.map(d=>d.id),tick:w.tick};c.flags.unified=true;break}
case "treasury":{let d=requireDomain(w,e.domain);need(d.gb+e.gb>=0&&d.rp+e.rp>=0,"Insufficient domain funds.");d.gb+=e.gb;d.rp=clamp(d.rp+e.rp,0,3*d.blood);break}
case "relic":{let def=Heritage.rdef(e.key),r=(w.relics||[]).find(x=>x.key===e.key),recipient=st.characters[actor];if(e.custodian==="$actor"||e.owner==="$actor")need(recipient?.sheet&&recipient.sheet.runtime.status==="Active","Select a living, active recipient.");if(!r&&def?.discoveryOnly)r=Heritage.discover(w,e.key,e.province);need(r,"Relic not in world.");if(def.discoveryOnly&&r.status!=="Sealed"&&r.custodian!=="Unrecovered")need(false,"This unique expedition relic has already been recovered; resolve its actual custody in the Atlas.");let owner=e.owner==="$actor"?w.people.find(p=>p.id===recipient.officePerson)?.domain||requireDomain(w,"mide").id:e.owner?requireDomain(w,e.owner).id:"";Heritage.transfer(w,r.id,{owner,province:e.province,custodian:e.custodian==="$actor"?recipient.sheet.build.name:e.custodian,status:e.status,attuned:e.attuned,unit:"",consent:true});break}
case "courtOffer":case "courtLoyalty":if(typeof CourtPersonnel!=="undefined")CourtPersonnel.apply(w,e,note);break;
case "npcStatus":Politics.setStatus(w,requirePerson(w,e.person).id,e.status);break;
case "npcLevel":{let p=requirePerson(w,e.person);need(p.sheet&&p.sheet.build.level<20&&p.status==="Active","NPC cannot advance.");let s=E.initSheet(E.advanceDraft(p.sheet),p.sheet);E.note(s,w.tick,note);E.applyNPC(w,p,s);break}
case "pcGold":case "pcCorruption":case "pcItem":case "pcBloodline":case "pcHP":case "pcLocation":case "pcStatus":{let list=target();need(list.length,"Select a recipient.");for(let x of list){let b=x.s.build,r=x.s.runtime;if(e.type==="pcGold"){need(r.gp+e.amount>=0,"Insufficient personal gold.");r.gp=Math.round((r.gp+e.amount)*100)/100;}if(e.type==="pcCorruption"){b.corruption=clamp(b.corruption+e.amount,0,4);x.c.corruption=b.corruption;}if(e.type==="pcItem"){let it=r.items.find(i=>i.name===e.name&&i.bonus===0);if(it){need(it.qty+e.qty<=999,"Item quantity exceeds ledger limit.");it.qty+=e.qty}else r.items.push({name:e.name,qty:e.qty,bonus:0})}if(e.type==="pcBloodline"){let next=E.copy(b);next.blood=clamp(b.blood+e.delta,0,20);if(next.blood===0){next.lineage="";next.gifts=[]}else{next.lineage=e.lineage||b.lineage;if(e.gifts)next.gifts=[...e.gifts]}E.verifyBuild(next,{npc:true});x.c.sheet=E.initSheet(next,x.s);x.c.blood=next.blood;x.c.lineage=next.lineage;x.s=x.c.sheet;}
if(e.type==="pcHP"){need(r.status!=="Dead","Cannot change a deceased hero’s HP.");let amount=e.amount;if(amount<0){let used=Math.min(r.temp,-amount);r.temp-=used;amount+=used;}r.hp=clamp(r.hp+amount,0,E.derived(b).hp);}
if(e.type==="pcLocation")r.location=e.province;
if(e.type==="pcStatus"){need(r.status!=="Dead"||e.status==="Dead","Restoration of a deceased hero requires a separate GM ruling.");r.status=e.status;if(e.status==="Dead"){r.hp=0;for(let relic of w.relics.filter(a=>a.custodian===b.name&&a.attuned)){relic.attuned=false;relic.unit="";relic.history.push({tick:w.tick,text:"Bearer deceased."})}}}E.note(x.s,w.tick,note);}break}
case "npcNote":{let p=requirePerson(w,e.person);if(p.sheet){p.sheet.runtime.notes=[p.sheet.runtime.notes,e.text].filter(Boolean).join("\\n");E.note(p.sheet,w.tick,note)}else if(p.monsterState){p.monsterState.notes=[p.monsterState.notes,e.text].filter(Boolean).join("\\n");p.monsterState.history.unshift({tick:w.tick,text:note})}else p.objective=e.text;break}
case "balor":{let p=requirePerson(w,"Balor of the Evil Eye");if(e.status==="defeated")Politics.setStatus(w,p.id,"Dead");else if(e.status==="sealed"&&p.status!=="Dead")Politics.setStatus(w,p.id,"Imprisoned");c.flags.balor=p.status==="Dead"?"defeated":e.status;break}
}return true}
function applySagaEffects(c,w,st,s,out,actor){let reason="Personal saga · "+s.title+" — "+outcomeName(out);for(let e of out.effects){if(e.type==="npcNote"&&!Politics.active(person(w,e.person)))continue;apply(c,w,st,e,actor,reason);if(e.type==="flag"){c.flagHistory??=[];c.flagHistory.unshift({key:e.flag,value:e.value,tick:w.tick,scene:s.id,outcome:out.id,reason})}}syncPartyToWorld(st,w);return true}
function resolve(c,w,st,sceneId,outcomeId,{actor=null,note="",override=false,confirmed=false,omitEffects=false,publish=undefined,combatRecord=null,ballPosition=null,xp=null}={}){let row=current(c),s=row?.chapter.scenes.find(x=>x.id===sceneId),r=c.scenes[sceneId];need(confirmed&&!c.pending&&s&&r?.status==="Revealed","Confirm the revealed scene outcome.");if(s.warBeat)need(r.warData?.outcome===outcomeId&&!omitEffects,"Execute and resolve the military beat through the Domain Engine.");if(s.dungeonBeat?.step===5)need(!omitEffects,"Choose the actual expedition outcome; its recovery consequences cannot be omitted.");if(s.chapterOneRevision)need(!omitEffects,"Record the actual opening chapter outcome.");if(s.feudRevision&&s.id==="s106-feud")need(r.feudCombat?.grade===outcomeId,"Record the required combat corresponding to the containment outcome before resolving.");if(s.otherworldBeat)need(!omitEffects,"Otherworld choices must record their actual consequence.");if(s.id==="s524"&&c.manuscript.id==="crowns-of-eire")need(!omitEffects,"The final constitutional settlement must match the actual outcome; select an available ending.");lockNarrative(c,s,r);if(typeof CampaignFinale!=="undefined")CampaignFinale.prepare(c,w,s);s=story(c,s);let o=s.outcomes.find(o=>o.id===outcomeId);need(o,"Select an available outcome for this narrative state.");if(r.roll&&(!s.challenge.sequence||actor===null))actor=r.roll.actor;if(s.tailtiu?.rivalry){let rival=person(w,"Suibne Boyne"),friend=person(w,s.tailtiu.guest),present=Politics.active(rival)&&!rival.courtDeparted&&Politics.active(friend)&&!friend.courtDeparted;need(outcomeId==="unavailable"?!present||r.unavailableCast?.some(n=>n===rival?.name||n===friend?.name):present,"Record an unavailable encounter if either NPC is absent.");need(outcomeId==="decline"?!r.roll:outcomeId==="unavailable"||!!r.roll?.opposition||override&&nonempty(note),"Record the opposed roll or a GM’s tabletop adjudication if the Voice participates.");}if(Number.isInteger(s.oathActor))actor=s.oathActor;if(s.tailtiu?.wrestling){actor=0;let crown=Politics.person(w,st.characters[0]?.officePerson),rival=w.people.find(p=>p.name==="Suibne Boyne");need(outcomeId==="decline"||Politics.active(crown)&&crown.sheet?.runtime.hp>0&&Politics.active(rival)&&!rival.courtDeparted&&rival.sheet?.runtime.hp>0,"Both contestants must be available and able to wrestle.");}if(s.ballBeat){actor=s.ballBeat.actor;if(!r.roll&&ballPosition){let options=s.ballBeat.kind==="faith"?["tradition","church","pluralism","restraint"]:["probe","encourage","reject"];need(options.includes(ballPosition),"Invalid approach.");r.ballPosition=ballPosition;}}let mismatch=s.challenge.kind==="check"&&o.when!=="any"&&(!r.roll||!matching(o,r,s.challenge));need(!mismatch||override&&nonempty(note),"Check results must match the roll, or record a GM ruling.");need(!omitEffects||override&&nonempty(note),"Record a reason to omit the linked consequences.");if(actor!==null)need(integer(actor,0,2),"Invalid participant.");let xpPlan=CampaignXP.prepare(c,w,st,s,o,xp,actor,omitEffects);if(typeof CampaignDungeon!=="undefined"&&combatRecord)CampaignDungeon.recordCombat(st,w,s,combatRecord);let text=s.title+" — "+outcomeName(o);let applied=[];if(!omitEffects)for(let effect of o.effects){apply(c,w,st,effect,actor,text);if(effect.type==="relic"&&Heritage.rdef(effect.key)?.discoveryOnly){let def=Heritage.rdef(effect.key),relic=w.relics.find(x=>x.key===effect.key);r.relicAwards??=[];r.relicAwards.push({name:def.name,custodian:relic.custodian,personal:def.personal,strategic:def.strategic});}if(effect.type==="flag"){c.flagHistory??=[];c.flagHistory.unshift({key:effect.flag,value:effect.value,tick:w.tick,scene:s.id,outcome:o.id,reason:text})}applied.push(effect.type)}syncPartyToWorld(st,w);r.status="Resolved";if(typeof ChapterOne!=="undefined"&&c.companions?.[s.parentId||s.id])r.companionSnapshot=ChapterOne.roster(c,w,s.parentId||s.id).map(a=>Politics.person(w,a.person)?.name).filter(Boolean);r.rsRecorded=true;r.outcome=o.id;r.actor=actor;r.note=String(note);r.effects=applied;r.tick=w.tick;r.override=!!override;r.omitEffects=!!omitEffects;r.manual=(o.manual||[]).map(text=>({text,done:false}));if(typeof CampaignFinale!=="undefined"&&!omitEffects)CampaignFinale.complete(c,w,s,r);if(typeof CampaignRevision!=="undefined"&&!omitEffects)CampaignRevision.completed(c,w,s,r);if(typeof ChapterOne!=="undefined"&&!omitEffects)ChapterOne.completed(c,w,s,r,st);if(!omitEffects)Reputation.sceneComplete(c,w,st,s,r,o);CampaignXP.credit(c,w,st,r,xpPlan,text);if(publish===true){r.responsePublished=true;r.resultPublished=true}else if(publish===false)r.resultPublished=false;else if(r.responsePublished)r.resultPublished=true;append(c,w,text+(note?" · "+note:""));if(nextScene(c)&&(c.calendarV2?w.tick>=c.chapters[row.chapter.id].start+CampaignCalendar.sceneMonth(nextScene(c))*4:!c.sceneSeason||nextScene(c).parentId))reveal(c,w,st);return r}
function manualDone(c,w,sceneId,i,note){let r=c.scenes[sceneId];need(r?.status==="Resolved"&&r.manual?.[i]&&!r.manual[i].done&&nonempty(note),"Record how the manual consequence was adjudicated.");r.manual[i].done=true;r.manual[i].note=note;c.history.unshift({tick:w.tick,text:"Manual consequence · "+note});return true}
function finishChapter(c,w,st){let row=current(c);need(row&&c.chapters[row.chapter.id].status==="Open"&&!c.pending&&!row.chapter.scenes.some(s=>c.scenes[s.id]?.status==="Revealed"),"Resolve the active scene.");need(!nextScene(c),"Reveal and resolve remaining eligible scenes.");for(let s of row.chapter.scenes)if(!c.scenes[s.id]||c.scenes[s.id].status==="Pending")c.scenes[s.id]={status:"Skipped"};c.chapters[row.chapter.id].status="Complete";append(c,w,"Completed "+row.chapter.title)}
function advancePCs(c,w,st,row){if(CampaignXP.enabled(c)){CampaignXP.advance(c,w,st);return;}if(!row.last||c.awards[row.section.id])return;let goal=row.section.awardLevel,list=[];for(let pc of st.characters){let s=pc.sheet;if(!s||s.runtime.status!=="Active")continue;if(s.build.level<goal&&s.build.level<20){let next=E.advanceDraft(s),n=E.initSheet(next,s);pc.sheet=n;pc.level=n.build.level;E.note(n,w.tick,"Campaign milestone: "+row.section.title);list.push(n.build.name+" → "+n.build.level);}}
c.awards[row.section.id]={level:goal,tick:w.tick,heroes:list};append(c,w,"Milestone "+row.section.title+(list.length?" · "+list.join(", "):" · no level increase"))}
function startTransition(c,w,st){requireParty(st);if(typeof CampaignCalendar!=="undefined"&&CampaignCalendar.supported(c)&&c.index<0&&!c.pending)c.calendarV2=true;if(c.manuscript.id==="crowns-of-eire")need(st.characters.every(x=>x.officePerson&&x.sheet.build.blood>0),"Install the three blooded Mide officeholders first.");need(!c.finished&&!c.pending,"A transition is already in progress or campaign finished.");let rows=sceneRows(c.manuscript),row=current(c);if(row){if(c.sceneSeason){need(!row.chapter.scenes.some(s=>c.scenes[s.id]?.status==="Revealed"),"Resolve all beats in the current scene first.");if(nextScene(c)){need(!nextScene(c).parentId,"Resolve all beats first.");}else need(c.chapters[row.chapter.id]?.status==="Complete","Complete the current chapter first.");}else need(c.chapters[row.chapter.id]?.status==="Complete","Complete the current chapter first.");}
let same=!!(c.sceneSeason&&row&&nextScene(c)),goal=c.calendarV2?CampaignCalendar.goal(c,w,row,rows[c.index+1],same?nextScene(c):null):c.sceneSeason&&c.seasonTurn&&!c.seasonTurn.closed?c.seasonTurn.start+12:row?Math.max(c.chapters[row.chapter.id].end,Math.ceil(w.tick/12)*12):Math.ceil(w.tick/12)*12;c.pending={next:same?c.index:c.index+1,target:goal,from:w.tick,reviewedMonth:null,reason:"",reports:[]};return c.pending}
function npcPolicy(c,w){
 if(!c.settings.assisted||c.settings.review)return null;
 let row=current(c),ops=(row?.chapter.scenes||[]).filter(s=>s.warBeat&&c.seasonTurn?.kind==="story"&&w.month===0).map(s=>CampaignWar.ops[s.warBeat.operation]).filter(Boolean),area=new Set(ops.flatMap(op=>op.area));
 let pledged=new Set((c.strategicSupport||[]).filter(p=>p.until>w.season).map(p=>p.unit));
 return {protected:q=>{let u=D.get(w.units,q.unit);if(u&&pledged.has(u.id))return true;if(["Occupy province","Move troops","Espionage","Contest holding"].includes(q.kind)&&(area.has(q.province)||q.path?.some(p=>area.has(p))))return true;return q.kind==="Diplomacy"&&q.choice==="Peace"&&ops.some(op=>[q.owner,q.other].some(id=>D.domain(w,id)?.atlasCode===op.rival));}};
}
// An unlocked month exposes NPC orders before the GM or players take their next action.
// DomainNPC.prepare is idempotent for the month; orders resolve through the normal monthly ledger.
function protectedNPC(c,p){
 // A distant authored appearance is not plot immunity. Only an already revealed,
 // unresolved compulsory scene merits a GM mortality review rather than an automatic death.
 return sceneRows(c.manuscript).some(row=>row.chapter.scenes.some(s=>!optionalSaga(c,s)&&c.scenes[s.id]?.status==="Revealed"&&(s.npcs||[]).includes(p.name)));
}
// Store player-facing summaries rather than exposing AI scores, private motives or covert orders.
function monthlyDispatch(c,w){let m=DomainNPC.month(w),rows=(c.monthDispatches??=[]),r=rows.find(x=>x.month===m);if(!r){r={month:m,tick:w.tick,items:[]};rows.push(r)}let items=[];
 for(let p of DomainNPC.plans(w).filter(p=>p.month===m&&p.action&&((p.openingResolved&&p.status==="Resolved")||(p.reserved&&p.status==="Pending")))){let q=p.action,d=D.domain(w,p.owner),target=q.other?D.domain(w,q.other):null,province=D.province(w,q.province),place=province?atlas.find(a=>a.id===province.id)?.name||province.id:"";if(q.covert||["Espionage","Adventure / personal mission","Research realm ritual","Agitate"].includes(q.kind))continue;let action=q.kind+(q.type?" · "+q.type:q.choice?" · "+q.choice:"");if(q.kind==="Move troops"){action="Military orders issued";place="";}if(q.kind==="Declare war")action="War declared";if(p.reserved&&p.status==="Pending")action="Offers negotiations: "+(q.choice||q.kind);items.push({id:p.id,court:d.name,text:action+(place?" at "+place:"")+(target?" with "+target.name:""),direct:DomainNPC.playerDirected(w,d,q),kind:p.reserved?"Offer":"Development"});}
 for(let z of Politics.crises(w).filter(z=>Politics.openCrisis(z)&&(["Rebellion","Charter dispute","Succession"].includes(z.type)||z.published))){let d=D.domain(w,z.owner);items.push({id:z.id,court:d.name,text:z.publicText||z.type,direct:!!d.playerOffice,kind:"Crisis"});}
 for(let p of w.people||[])if(p.birthTick===w.tick)items.push({id:"birth-"+p.id,court:D.domain(w,p.domain)?.name||"Court",text:p.name+" has joined the dynasty.",direct:false,kind:"Dynasty"});
 for(let p of w.people||[])if(p.status==="Dead"&&p.deathTick===w.tick)items.push({id:"death-"+p.id,court:D.domain(w,p.domain)?.name||"Court",text:p.name+" has died.",direct:!!D.domain(w,p.domain)?.playerOffice,kind:"Dynasty"});
 for(let d of w.domains)if(d.successionTick===w.tick)items.push({id:"succession-"+d.id,court:d.name,text:d.regent+" has been recognised as regent.",direct:!!d.playerOffice,kind:"Dynasty"});
 // Preserve an immutable published item; later approved offers update their own row.
 for(let item of r.items.filter(i=>i.kind==="Offer"&&!items.some(x=>x.id===i.id))){let p=DomainNPC.plans(w).find(x=>x.id===item.id);if(p&&["Rejected","Deferred by campaign","Blocked","Cancelled"].includes(p.status)){item.kind="Offer closed";item.text+=" · No agreement recorded.";}}
 for(let item of items){let i=r.items.findIndex(x=>x.id===item.id);if(i<0)r.items.push(item);else r.items[i]=item}return r;
}
function prepareUnlockedMonth(c,w,rng){if(w.week===0){syncCampaignRS(c,w);Politics.monthCrises(w,rng,p=>protectedNPC(c,p));DomainNPC.passiveIntel(w,rng);DomainNPC.prepare(w,npcPolicy(c,w),rng);if(!c.settings.review)DomainNPC.executeOpening(w,rng);DomainNPC.passiveIntel(w,rng);monthlyDispatch(c,w)}}

function prepare(w,c,p=c.pending,rng=()=>1+Math.floor(Math.random()*20)){let month=w.season*3+w.month;prepareUnlockedMonth(c,w,rng);if(c.settings.assisted){for(let n of DomainNPC.plans(w).filter(n=>n.month===month&&n.status==="Pending"&&!n.review&&!D.domain(w,n.owner)?.playerOffice)){try{DomainNPC.approve(w,n.id,true)}catch(e){n.status="Blocked";n.reason=e.message}}}
let pending=DomainNPC.plans(w).filter(n=>n.month===month&&n.status==="Pending");if(pending.length&&c.settings.review){p.reason="review";return false}for(let n of pending)n.status="Deferred by campaign";DomainNPC.executeOpening(w,rng);DomainNPC.passiveIntel(w,rng);monthlyDispatch(c,w);p.reviewedMonth=month;return true}
function npcBattles(c,w,rng,filter=()=>true){DomainNPC.autoBattles(w,rng,b=>filter(b)&&!b.units.some(id=>(c.strategicSupport||[]).some(p=>p.unit===id&&p.until>w.season)),c.settings.assisted&&!c.settings.review)}
function prepareWarMonth(c,w,rng){return prepare(w,c,{},rng)}
function capture(p,w,prior){let keys=new Set(prior.map(r=>r.tick+"|"+r.text));for(let r of w.reports.filter(r=>!keys.has(r.tick+"|"+r.text)).reverse()){let line="Week "+r.tick+" · "+r.text;if(!p.reports.includes(line))p.reports.push(line)}p.reports=p.reports.slice(-180)}
function resume(c,w,st,{budget=12,rng=()=>1+Math.floor(Math.random()*20)}={}){if(c.calendarV2)return resumeCalendar(c,w,st,{budget,rng});let p=c.pending;need(p&&!c.finished,"No pending transition.");if(w.tick>p.target)p.target=Math.ceil(w.tick/12)*12;p.reason="";let count=0;if(typeof DomainOpportunities!=="undefined"&&DomainOpportunities.records(c).some(DomainOpportunities.pending)){p.reason="opportunity";return {paused:p.reason,steps:0}}
while(w.tick<p.target&&count<budget){let prior=w.reports.slice();npcBattles(c,w,rng);if(w.battles.some(b=>!b.done)){p.reason="battle";capture(p,w,prior);syncPartyFromWorld(st,w);return {paused:p.reason,steps:count}}
 if(w.week===0&&p.reviewedMonth!==w.season*3+w.month&&!prepare(w,c,p,rng)){capture(p,w,prior);syncPartyFromWorld(st,w);return {paused:"review",steps:count}};
 if(w.week<4){D.warMove(w,rng);count++;npcBattles(c,w,rng);if(w.battles.some(b=>!b.done)){p.reason="battle";capture(p,w,prior);syncPartyFromWorld(st,w);return {paused:p.reason,steps:count}}}
 if(w.week===4){let prev=w.season;if(typeof DomainOpportunities!=="undefined")DomainOpportunities.review(c,w);if(c.sceneSeason&&w.month===2)SeasonalCampaign.close(c,w,st);D.monthEnd(w,rng);if(w.season!==prev){if(c.sceneSeason&&typeof StrategicCampaign!=="undefined")StrategicCampaign.review(c,w);for(let x of party(st))E.resetSeason(x.s);}p.reviewedMonth=null;if(c.sceneSeason&&w.tick<p.target){p.reason="orders";capture(p,w,prior);syncPartyFromWorld(st,w);return {paused:"orders",steps:count}}}capture(p,w,prior)
}
if(w.tick<p.target){p.reason="continue";syncPartyFromWorld(st,w);return {paused:p.reason,steps:count}}
// When the fourth weekly move hits the target, close the month and collect at the boundary.
if(w.week===4){let prior=w.reports.slice();if(w.battles.some(b=>!b.done)){p.reason="battle";syncPartyFromWorld(st,w);return {paused:p.reason,steps:count}}let prev=w.season;if(typeof DomainOpportunities!=="undefined")DomainOpportunities.review(c,w);if(c.sceneSeason&&w.month===2)SeasonalCampaign.close(c,w,st);D.monthEnd(w,rng);if(w.season!==prev){if(c.sceneSeason&&typeof StrategicCampaign!=="undefined")StrategicCampaign.review(c,w);for(let x of party(st))E.resetSeason(x.s);}capture(p,w,prior)}
syncPartyFromWorld(st,w);let row=current(c),next=p.next,rows=sceneRows(c.manuscript);if(row){if(next!==c.index)advancePCs(c,w,st,row);if(c.settings.rest)for(let x of party(st))if(x.s.runtime.status==="Active"&&x.s.runtime.hp>0)E.rest(x.s,"Long",0,0,w.tick);}
syncPartyToWorld(st,w);let notes=p.reports.length?p.reports:w.reports.filter(r=>r.tick>=p.from).slice(0,30).reverse().map(r=>r.text);if(row){let rec=c.chapters[row.chapter.id];rec.realmSummary=[...(rec.realmSummary||[]),...notes].slice(-360);if(c.sceneSeason)rec.end=Math.max(rec.end,w.tick);}c.pending=null;if(c.sceneSeason&&next===c.index){reveal(c,w,st);return {opened:row.chapter.id,steps:count}}
if(next===rows.length){c.finished=true;append(c,w,c.manuscript.partial?"Published book complete; awaiting next book.":"Campaign chronicle closed.");return {finished:true,steps:count}}
open(c,w,next,st,rng);return {opened:rows[next].chapter.id,steps:count}}
// Calendar turns use the same domain month-end engine; this path only controls when it runs.
function resumeCalendar(c,w,st,{budget=12,rng=()=>1+Math.floor(Math.random()*20)}={}){
 let p=c.pending;need(p&&!c.finished,"No pending transition.");let row=current(c),steps=0;
 const pause=(reason)=>{p.reason=reason;syncPartyFromWorld(st,w);return {paused:reason,steps}};
 const monthKey=()=>w.season*3+w.month;
 if(typeof DomainOpportunities!=="undefined"&&DomainOpportunities.records(c).some(DomainOpportunities.pending))return pause("opportunity");
 if(p.reason==="orders"&&w.week===0)p.ordersMonth=monthKey();
 p.reason="";
 // Initial calendar starts on a seasonal boundary. Later development seasons are opened as each boundary is reached.
 while(w.tick<p.target||w.week===4){
  let prior=w.reports.slice();
  npcBattles(c,w,rng);if(w.battles.some(b=>!b.done)){capture(p,w,prior);return pause("battle")}
  if(w.week===4){
   let prev=w.season;
   if(typeof DomainOpportunities!=="undefined")DomainOpportunities.review(c,w);
   if(w.month===2)SeasonalCampaign.close(c,w,st);
   D.monthEnd(w,rng);
   if(c.seasonTurn&&!c.seasonTurn.closed)c.seasonTurn.currentMonth=w.month;
   if(w.season!==prev){
    if(row&&p.next!==c.index&&w.tick===c.chapters[row.chapter.id].end){syncPartyFromWorld(st,w);advancePCs(c,w,st,row);syncPartyToWorld(st,w);}
    if(typeof StrategicCampaign!=="undefined")StrategicCampaign.review(c,w);
    // Annual ageing uses elapsed year boundaries, including development seasons. Death/succession remain adjudicated.
    if(w.season%4===0)Politics.annual(w,rng,p=>protectedNPC(c,p));
    for(let person of w.people||[])if(person.sheet)E.resetSeason(person.sheet);if(c.settings.rest){for(let pc of st.characters){let person=Politics.person(w,pc.officePerson);if(person?.sheet?.runtime.status==="Active"&&person.sheet.runtime.hp>0)E.rest(person.sheet,"Long",0,0,w.tick);}}
    if(w.tick<p.target&&row)SeasonalCampaign.open(c,w,st,CampaignCalendar.developmentFor(c,w,row),rng);
   }
   p.reviewedMonth=null;capture(p,w,prior);continue;
  }
  if(w.week===0&&CampaignCalendar.freeMonth(c,w)&&p.ordersMonth!==monthKey()){if(p.reviewedMonth!==monthKey()){if(c.settings.review&&!prepare(w,c,p,rng)){capture(p,w,prior);return pause("review")}prepareUnlockedMonth(c,w,rng)}capture(p,w,prior);return pause("orders")}
  if(steps>=budget){capture(p,w,prior);return pause("continue")}
  if(w.week===0&&p.reviewedMonth!==monthKey()&&!prepare(w,c,p,rng)){capture(p,w,prior);return pause("review")}
  D.warMove(w,rng);steps++;npcBattles(c,w,rng);capture(p,w,prior);if(w.battles.some(b=>!b.done))return pause("battle");
 }
 syncPartyFromWorld(st,w);
 let next=p.next,rows=sceneRows(c.manuscript);
 if(row&&next!==c.index)advancePCs(c,w,st,row);
 syncPartyToWorld(st,w);
 if(row){let rec=c.chapters[row.chapter.id];rec.realmSummary=[...(rec.realmSummary||[]),...p.reports].slice(-360);}
 c.pending=null;
 if(row&&next===c.index){if(w.tick<c.chapters[row.chapter.id].end)prepareUnlockedMonth(c,w,rng);reveal(c,w,st);return {opened:row.chapter.id,steps}}
 if(next===rows.length){c.finished=true;append(c,w,c.manuscript.partial?"Published book complete; awaiting next book.":"Campaign chronicle closed.");return {finished:true,steps}}
 open(c,w,next,st,rng);return {opened:rows[next].chapter.id,steps}
}
function reconcile(c,w,code,status,note){need(nonempty(note),"Record negotiated consent or refusal.");setAccord(c,w,code,status,note);append(c,w,code+": "+status+" · "+note)}
function progressSnapshot(c){return {variables:Object.entries(trackDefs).map(([key,d])=>({label:d.label,value:trackValue(c,key),max:5,stage:d.stages[trackValue(c,key)]})),milestones:[...Object.values(c.awards).map(a=>({level:a.level,heroes:a.heroes.slice()})),...(c.xpAdvances||[]).map(a=>({level:a.level,heroes:[a.name],xp:a.xp}))],xpBased:CampaignXP.enabled(c)}}
function playerExport(c,w){let refs=referenceIndex(c.manuscript),chapters=[];for(let row of sceneRows(c.manuscript)){if(!c.chapters[row.chapter.id])continue;let scenes=[];for(let raw of row.chapter.scenes){let s=story(c,raw),r=c.scenes[s.id];if(!r||r.status==="Skipped")continue;let intro=r.published||!c.activityRelease&&!s.saga,result=r.resultPublished||!c.activityRelease&&!s.saga&&r.status==="Resolved";if(!intro&&!result&&!r.cards?.length&&!r.challengePublished&&!r.responsePublished)continue;if(s.parentId&&s.integrated&&r.challengePublished)intro=false;let item={title:s.title,sceneRef:refs.scenes[s.parentId||s.id],beatRef:refs.beats[s.id],parentId:s.parentId||s.id,parentTitle:s.parentTitle||s.title,beatNumber:s.beatNumber||1,...(s.parallelOrder?{parallelOrder:s.parallelOrder,parallelFront:s.parallelFront}:{}),tick:r.tick,description:intro?s.description:"",readAloud:intro?s.readAloud:"",site:intro&&s.site?Gazetteer.get(s.site)?.name:"",npcs:intro?(s.npcs||[]).map(n=>typeof ChapterOne!=="undefined"?ChapterOne.publicName(s,n):n):[],illustration:intro&&(s.id==="s101"||s.id==="s201")?"assets/eire-stones.webp":undefined};if(s.tailtiu?.market&&(intro||r.challengePublished||r.responsePublished||result)&&typeof ChapterOne!=="undefined")item.fairMarket=ChapterOne.fairMarketItems(c,w).map(({region,seller,label,price,remaining,detail})=>({region,seller,label,price,remaining,detail}));item.cards=(s.cards||[]).filter(k=>r.cards?.includes(k.id)&&(s.discoveries.includes(k)||(!r.challengePublished&&!(s.id==="s101"&&k.id==="petition"&&c.scenes["s101-p2"]?.challengePublished))||s.id==="s101"&&k.id==="petition"&&!c.scenes["s101-p2"]?.challengePublished)).map(k=>({title:k.title,text:k.text,...(k.map?{map:copy(k.map)}:{}),inline:!s.discoveries.includes(k)}));if(r.challengePublished){item.progression=s.progression?{title:s.progression.title,readAloud:s.progression.readAloud,description:s.progression.description||"",maps:s.inlineMaps.map(k=>({text:k.text,map:copy(k.map)})),...(s.warBeat&&r.warBrief?{military:copy(r.warBrief)}:{})}:null;}if(r.responsePublished||c.releaseVersion!==2&&r.challengePublished)item.cards.push({...publicChallenge(s),response:true,options:s.warBeat?[]:s.challenge.kind==="choice"?s.outcomes.map(o=>o.responseLabel||o.label):s.challenge.kind==="check"?s.outcomes.filter(o=>o.when==="any").map(o=>o.responseLabel||o.label):s.outcomes.filter(o=>!raw.outcomes.some(b=>b.id===o.id)).map(o=>o.responseLabel||o.label)});if(r.status==="Resolved"&&result){let o=s.outcomes.find(o=>o.id===r.outcome);item.outcome=(o?.player||"")+(r.relicAwards?.length?" "+r.relicAwards.map(a=>a.name+" · Custodian: "+a.custodian+". "+a.personal+" "+a.strategic).join(" "):"")+(r.effects?.includes("courtOffer")&&!r.omitEffects&&o?.effects?.some(e=>e.type==="courtOffer")?" "+o.effects.filter(e=>e.type==="courtOffer").map(e=>e.name+" may be approached about voluntary court service.").join(" "):"");item.outcomeLabel=o?outcomeName(o):"";if(s.ballBeat&&r.ballResult){item.ballResult={...r.ballResult,name:Politics.person(w,w.domains.find(d=>d.playerOffice===["Crown","Voice","Sacred Flame"][s.ballBeat.actor])?.regentPerson)?.name||"Hero"};}if(s.id==="s101-ball"&&r.ball&&!s.ballBeat){item.ball=Object.entries(r.ball.performance||{}).map(([actor,v])=>({name:Politics.person(w,w.domains.find(d=>d.playerOffice===["Crown","Voice","Sacred Flame"][Number(actor)])?.regentPerson)?.name||"Hero",skill:v.skill,grade:D.gradeLabel(v.grade)}));}if(r.companionSnapshot?.length)item.companions=r.companionSnapshot.slice();}scenes.push(item)}chapters.push({id:row.chapter.id,chapterRef:refs.chapters[row.chapter.id].code,book:row.book.title,chapter:row.chapter.title,level:row.section.level,season:c.chapters[row.chapter.id].start/12,scenes})}return {title:c.manuscript.title,chapters,monthlyDispatches:copy(c.monthDispatches||[]),sharedIntelligence:DomainNPC.intelRows(w).filter(r=>r.shared&&r.known&&D.domain(w,r.observer)?.playerOffice).map(r=>({tick:r.tick,text:r.text,grade:r.grade})),progress:progressSnapshot(c),opportunities:typeof DomainOpportunities!=="undefined"?DomainOpportunities.publicRows(c):[],seasonEvents:[...(c.seasonArchive||[]),...(c.seasonTurn&&!c.seasonTurn.closed?[c.seasonTurn]:[])].map(t=>({start:t.start,kind:t.kind,title:t.title,description:t.description,events:t.events.map(e=>({title:e.title,holder:D.domain(w,e.owner)?.regent||"",text:e.text,status:e.status,note:e.note}))}))}}
return {romanNumber,referenceIndex,optionalSaga,applySagaEffects,monthlyDispatch,flagLabel,flagValue,narrativeLedger,overrideFlag,migrateActivityRelease,migrateIndependentRelease,canUnlock,story,unlockActivity,publicChallenge,progressSnapshot,outcomeName,grade,checkProgress,matching,releaseCard,manualDone,publishScene,publishResult,installMide,syncPartyFromWorld,syncPartyToWorld,trackDefs,trackValue,shiftTrack,effects,validateEffect,validateManuscript,validate,create,sceneSteps,sceneRows,current,nextScene,reveal,roll,resolve,finishChapter,startTransition,resume,prepareWarMonth,npcBattles,reconcile,playerExport,byCode,requireParty};
})();

