# Crowns of Éire

Original mythic Irish campaign companion for the 2024 fifth-edition rules, with a domain subsystem inspired by Birthright's domain framework.

## Running the app

Open `index.html` directly in a browser. No dependencies or build step. For GitHub Pages, select **Settings → Pages → Deploy from a branch → main → / (root)** and save.

## Foundation v0.1

- Draft rules compendium, bloodlines and domain rules
- 21-territory schematic atlas
- Single-domain test desk
- Three character concept slots
- Local chronicle with JSON import/export

Data is stored locally in your browser. Export backups. Do not put confidential DM notes into the public repository or published HTML.

## Roadmap

Character creation and setting options; pantheon and bloodlines; comprehensive multi-domain engine; strategic warfare and realm magic; expanded atlas; three-hero campaign and DM tools.

See the app's Sources and design boundary section for rules and mythological references.


### Personal sagas (Books I–II)
Each of the three player offices has six optional, ordered personal undertakings, three per book. Open the selected office in Domain Desk → Opportunities → Personal saga during a discretionary month. Each undertaking commits one Standard action and requires the regent personally. A resolved outcome (including refusal or failure) opens the next stage when its story window begins; abandonment spends the action but permits a later retry. The campaign calendar never requires a saga stage. Previously resolved saga scenes count toward the chain. The GM releases the private briefing, resolves the decision or five-grade check, and records actual relationship and narrative effects. Share only a completed result with the party, with the officeholder’s agreement. No automatic marriage, blood transfer, title or retroactive public scene change.

### Chronicle calendar UI
The calendar displays one year at a time. Select any month to inspect its records; only the current month offers progression controls. Future months are locked previews for the GM, with future titles hidden in Player preview. The GM / Player preview switch preserves the calendar or book selection. Current month dispatches, intelligence, activities, events and action status are consolidated here; historical months show existing journal records, not reconstructed historical balances. GM settings contains transition policy and manuscript administration; session records and backup remain in a closed accordion.

### Compulsory military operations
Books I–II contain three four-week operations (12 war moves, each followed by an actual contact assessment). Each week has unique read-aloud text, commander dialogue, a live-context brief and one voluntary PC-led intervention. The Crown, Voice or Sacred Flame can attempt the indicated skill with normal five-grade resolution, exhaustion and applicable personal RS. Enter the actual approach and optionally a separate player-facing account; only the published result is included in the player export. Success or Major Success may support one real participating player formation on its next attack, and confirmed NPC interactions alter personal RS. No extra Standard action, extra war move, automatic realm spell, invented army or guaranteed battle. The operational requirement is three ready land formations or two ready fleets, aligned to the named-deployment commitments; the initial strategic gates separately assess reserves, supplies and treasury. Only the fourth contact assessment closes the operation, with actual loyalty/security, guarantees and confirmed partner RS consequences. Released legacy beats retain their existing text and records.

## v0.25.0 — Book III: The Oaths Beyond the Shannon

The calendar now spans ten campaign years (Books I–II: six years; Book III: four). Book III adds eight chapters, levels 9–13, eight development seasons and 40 discretionary months per office. The campaign extends to 120 months, 96 discretionary months per office, and four compulsory military operations (16 weekly moves in total). The northern watch uses the normal strategic engine. The western healing well has a staged encounter with a map, guardian and ward objective; no scripted victory or relic award.

Nine new optional personal saga undertakings extend the three office-specific chains. Separate consent from nine western/northern courts creates compact records, not ownership, treaties or vassalage. Actual NPC mortality, succession, intelligence, relationships and political crises remain authoritative. The next book begins after the common assembly, not with automatic High Kingship.

The existing calendar and prior manuscript are preserved when appending the new book to a saved campaign. The GM should still export a backup before upgrading. Run `node book-three-test.cjs` and `node book-three-saga-test.cjs` to exercise the complete calendar, saved-book transition and optional saga chains.

## v0.26.0 — Book IV: The Broken Crown and the Southern Sea

Book IV adds five game years (years 11–15), eight chapters, levels 13–17, 12 development seasons and 52 discretionary months per office. Across the four books there are 180 calendar months, 148 discretionary months per office, 32 chapters, 36 ordered optional personal saga stages and 172 compulsory beats on the full-objective path (retreat can skip later dungeon chambers).

The southern courts of Osraige, Cashel, Dál Cais, Déisi, Iarmumu, Corcu Loígde, Luimnech, Port Láirge and Corcaigh vote independently. A consultation pledge does not transfer ownership, require conversion, create ships, or ratify High Kingship. Earlier recorded outcomes affect the new scenes; actual living rulers and their holdings, current readiness, relationships and intelligence remain authoritative. Failed inquiries can establish normal succession, charter, bloodtheft, assassination or rebellion crises without inventing perpetrators or deaths.

Two four-move operations share the existing war engine, plus eight individually authored contacts and office-specific optional interventions. The southern protection assessments now require forces actually staged in the theatre and lawful coverage of protected objectives. Two linked adventures, the Yew Vault and Red Vein, use the existing dungeon recovery engine, four maps, individual guardian profiles, actual resource records, and peaceful or opposed resolution. Their settlement awards only actually recovered evidence, not automatic loot, blood or holding transfers. Five-grade dungeon outcomes flow correctly into later encounters.

Unshared saga branches may inform GM adjudication but do not disclose private details in public scene text. NPCs are no longer protected from automated mortality merely by an appearance in a distant future scene; currently revealed compulsory encounters can receive the existing mortality review. Book III saves append Book IV without replacing their customised manuscript or history.

Run `node book-four-test.cjs` for the full calendar and migration, `EIRE_FAIL=1 node book-four-test.cjs` for major-failure/withdrawal outcomes, and `node book-four-saga-test.cjs` for all 36 saga stages. These deterministic regressions do not replace GM decisions or an actual tabletop encounter. Book V remains unpublished.

## v0.27.0 — Book V: The Twilight of the Gods

The concluding five years (years 16–20) add eight chapters, level 20 before the final confrontation, 52 discretionary months per office, and nine ordered optional saga stages. The finished campaign covers 240 months, 200 discretionary months per office, 40 chapters, 45 saga stages and 246 compulsory beats on the complete-objective route. Eight military operations provide 32 weekly moves across the five books.

Current living courts consider the common compact independently. The final High Crown requires ratification by every actual territorial sovereign, no unresolved internal wars, no disputed occupation and no vacant court. A voluntary council or independent realms may remain even after a successful confrontation. The Eye's destruction, containment or survival follows actual adventure outcomes and relic custody, independently of the constitution. No forced annexation, invented troops, automatic loot or victory follows from merely reaching the final chapter.

Two four-week operations use actual maritime and expeditionary readiness. Two linked adventures (Cairn Vault and Sealed Sea-Vault) have four maps, staged trials and ward encounters, an original mythic Balor profile, nonlethal sealing and withdrawal paths. The Chronicle records the final political and supernatural outcomes separately. Old saves append the final book without replacing custom manuscript or prior history; export a backup before upgrades.

Run `node book-five-test.cjs`, `EIRE_FAIL=1 node book-five-test.cjs`, `EIRE_FULL=1 EIRE_SEAL=1 node book-five-test.cjs` and `node book-five-saga-test.cjs` for deterministic calendar/migration, withdrawal, unanimous ratification and sealing, and all 45 optional stages. These test fixtures do not guarantee tabletop balance or replace the GM's adjudication.

## v0.28.0 — Cross-book campaign audit

The released manuscript remains five books, 40 chapters, 240 playable calendar months, 200 discretionary domain months per office, 246 potential compulsory beats, 32 military moves and 45 optional personal stages. A complete deterministic simulation checks the original calendar, actual ledger invariants, milestone awards, legacy migration, the three separate final routes and all discretionary windows. The structural audit checks the five grades for every compulsory skill beat and the order of scheduled hearings.

Corrections:
- The post-watch, post-land-watch and post-fortress hearings (s318, s409, s518) belong to the same late month as their prerequisites. The final constitutional assembly (s524) now resolves after the last playable month has closed, including annual ageing; it remains in the final month's Chronicle and does not create a 241st month.
- Ratification records identify the actual signatory. A successor must reconfirm rather than inherit the previous monarch's consent for the final High Crown. Legacy signatures without a recorded signatory require reconfirmation if the recorded succession occurred after the signature. A discretionary compact embassy can renew prior terms in Book V; new sovereigns may be approached after the scheduled councils. No consent, peace or ownership is granted on a die roll alone.
- Final authority resolves nested parent realms and refuses unification while there is an unratified/vacant sovereign or contested occupation. The final relic gate is checked against actual custody; the threat outcome remains separate. The Chronicle displays current reconfirmation status and keeps a historical ending rather than retroactively editing the result.
- Active intelligence uses the acting officer's personal RS; party-shared information does not grant unrelated NPC courts knowledge. A known threat can be addressed through a private discretionary counterintelligence opportunity. NPC counterintelligence may be generated from a confirmed threat under normal consent rules. Explicitly approved war declarations appear in realm dispatches; expired or denied public offers are marked closed.
- The available cast is recorded when a scene opens. Unavailable named contacts are omitted from the active roster; a neutral testimony prompt replaces read-aloud lines directly naming them, and GM guidance retains the original reference. Repeating an NPC's existing status no longer resets a death date. GM adjudication is still necessary for specific commitments and substitute speakers.
- Earlier war/dungeon regression fixtures now use the real six-year calendar and twelve weekly moves, rather than obsolete chapter/scene-season counts. The generic engine fixture chooses the actual five-grade result and checks current GM/player controls.

Run `node cross-book-audit-test.cjs`, `EIRE_AUDIT=1 node book-five-test.cjs`, `EIRE_FULL=1 EIRE_SEAL=1 node book-five-test.cjs`, `EIRE_FAIL=1 node book-five-test.cjs`, `node book-five-saga-test.cjs`, and `LIVING_MONTHS=3 node living-world-test.cjs`. The deterministic opportunity audit counts available entries (including target/location variants), not unique adventure plots. Autonomous NPC operation, mortality and privacy have separate targeted tests; the full twenty-year fixture uses manual NPC policy and deterministic table outcomes, not a simulated twenty-year autonomous campaign or a substitute for human playtesting.

## v0.29.0 — The divided Eye and the last crossing

The early books foreshadow the silver bough, damaged crossings, the broken divine Eye and the three independent witness traditions. Earlier parent-scene hooks expand political, personal and sacred stakes without rewriting resolved campaign history. Book V adds distinct narration and GM guidance for its parent scenes, individual court ratifications, military contacts and vault stages.

The final expedition uses the last watch of Dún Balair: four real weekly war moves interleaved with personal Otherworld scenes, in the original reserved month. The other two Book V operations remain intact. Only the first week permits direct personal intervention by the PCs on the mortal front; commanders carry the rest. Actual military protection affects the sentinel encounter and final reinforcements. The completed Otherworld objective may help a real allied formation during the last contact.

Three five-grade anchor checks govern the permanent suppression of Balor's legendary actions; a single conditional repair may follow the boss. Full closing requires the three anchors and the encounter objective; the Eye outcome still depends on actual relic custody. A limited ward and withdrawal remain valid endings. The linked crossings may close without exterminating the Aes Sí or changing ordinary holding rights. The Otherworld travel restrictions are GM-facing table rules; corruption, anchor status and applicable military consequences are tracked by the engine.

The calendar remains 20 years / 240 months and 200 discretionary months per office. Nine operations use 36 war moves. The revised manuscript has 260 potential compulsory beats (259 on the complete-objective path, excluding the conditional repair), plus the existing optional scene beats. Already-released beats are preserved; an already-open final battle retains its original sequence to avoid retroactive actions.


## v0.30.0 — The Empty Seat
Chapter I now has seven potential beats, six when Tadc agrees to support the Crown. The inauguration, independent Moot representative, bardic ball, witness investigation, conditional confrontation and Máel's private warning retain the existing monthly calendar. The ball records individual honour, popularity, personal relationships and religious consequences. The family register distinguishes fosterage from biological parentage; the Crown's biological history and the Silver Thread intelligence reports are GM-only until revealed/shared. Eógan, Tadc, the escorts, the Nine Mills guild and new followers have persistent world records; Róis has a level-five Assassin build. The companion roster enforces two companions per hero (six NPCs total), consent, availability and eligible expeditions, with one legendary companion on earlier major expeditions and up to six in the final expedition. Legendary recruitment requires personal RS +3 or more; paid domain officers remain separate from adventure hirelings. The additional legendary candidates are seeded for later narrative development, not granted automatically. Unstarted campaigns receive the updated opening; started campaigns preserve their recorded Chapter I and genealogy rather than retroactively rewriting events. No change to the campaign's 20-year calendar.

## v0.31.0 — Three oaths and individual chapter pages
The opening chapter now has ten potential beats (nine if Tadc supports the Crown). Crown, Voice and Sacred Flame declare their own promises separately, each with a sworn, qualified or reserved choice. Eógan's objection and Máel's public intervention form a fourth beat, retaining the existing common-compact recognition check and consequences. All Chapter I player-facing narration now explains local institutions, the political stakes, NPC roles and the decision at hand, without revealing secret parentage or corruption before its time. All five books use chapter selectors with previous/next navigation and a dedicated single-chapter workspace; player preview exposes unlocked chapters only. The established calendar is unchanged. Saves that have opened Chapter I preserve their original recorded story.

## v0.32.0 — The Ball of the Three Crowns
The ball is a standalone Chapter I scene with ten independent beats: one performance for each hero, then Fíne, Fintan, Dervla, Fionn, Donnchad, Severina's coastal news, and the theological debate. Each has its own read-aloud, lead office, choice of appropriate D&D skills and five-grade outcome, using the normal scene-roll interface. Declining is a valid no-test choice. Performances adjust honour or popularity; conversations adjust specific NPC relationships, and the theological dispute affects both NPC and domain relations. Fintan can be appointed only after trust and consent, and Fionn can introduce a potential ordinary follower but is not recruited as a legendary companion. Outcomes are released independently. Unplayed balls in edition-two saves upgrade without changing earlier adjudications; a ball with released or recorded activity retains the old format. Monthly timing is unchanged.

## v0.33.0 — GM adjudication and mechanical consequence notes
Every revised Chapter I beat has GM-only primary or optional skill-test DCs, bespoke sources of advantage/disadvantage, suggested signed flat modifiers (GM-confirmed, no double counting), possible complications, and an outcome-by-outcome mechanical consequence ledger. The primary test DC remains the same as the live roll engine; optional tests accompany decisions or tactical encounters and do not force outcomes. Three sworn oaths confer +1 at the objection; two or more reserved oaths confer −1. Exceptional or embarrassing performances apply +1/−1 to the designated later interaction. Existing Silver Thread +1 and live holdings modifiers remain capped at ±3 combined; alternative ball skills recalculate applicable realm-context sources. Custom relationship, reputation, faith, recruitment and casualty effects are explicitly shown in both beat and outcome GM notes. Eógan's success/major-failure relationship shifts and the charter-support ball grade now resolve consistently. No backdated results or calendar changes.

## v0.33.1 — Donnchad's public introduction
At the opening ball, Donnchad appears as Donnchad of Maigh Tuired, an honoured, accomplished former pupil of the Sacred Flame's master Brénainn. The conversation concerns sacred geography and source stewardship. Public descriptions, all check outcomes and player handout names conceal his true agenda; GM notes and the canonical NPC ID preserve his secret and existing consequences. The presentation correction also applies to existing manuscript saves.

## v0.34.0 — The second-day sunset rite

- Establish the two-day oath assembly and sunset deadline for the missing witness; add a distinct closing beat at Tara, with the regents acknowledging the mebhaighl of the land. Record actual testimony, reservations or deferral without additional investiture, spell or domain time.

## v0.34.1 — Administrative oath and sacred investiture

- Fintan records civil appointments and obligations on Day 1; on Day 2, Brénainn officiates the actual divine investiture at Tara after witness attestation. Completion and deferral retain the existing oathClosure flag and starting allocations: this scripted starting rite requires no extra domain action or bloodline transfer. Deferral is recorded for later GM adjudication; no automatic RP penalty is imposed. Existing save presentation updates without replaying resolved outcomes.

## v0.35.0 — Tailtiu Games and harvest feud

- Chapter II has a standalone festival with five competitive events, social introductions, a disputed sporting judgement and an insult, followed immediately by an armed-household clash, casualty protection, terms, an optional investigation, harvest judgement and Suibne's surprise claim. Suibne secretly encourages the genuine feud; earned evidence is graded, and his resentment depends on his supporters' actual fate in Chapter I. Cattle and crop raids are the underlying grievance; the harvest hearing addresses restitution and winter security. Games award individual XP and bounded honour/popularity, with separate voluntary companion entries. No additional domain month or artificial sovereign war; unresolved feuds open a Rebellion crisis. The sealed chest remains a discretionary Crown saga source, not a chapter scene in the UI.

## v0.35.1 — Harvest assembly, oath renewal and unpaid dues

- The live roll summons Mide's landholders and all owners/holders of its charters, including independent guests with actual obligations rather than presumed vassalage. Ash Spear's raid losses cause a public 2 GB-equivalent default; Red Shield's assessment is met. Reverse up to 2 GB from already credited Crown harvest income once, not a second levy. The later harvest hearing records actual recovery, instalment, relief or continuing default with honour/RS effects.

## v0.36.0 — Tailtiu harvest fair and living Guild politics
- Chapter II has three scenes: week-long fair (opening oath/levy beat plus market, charter, Éilis, counterfeit dispute and consignments), Games on days 4–7, and the armed feud/hearing on day 7.
- Active Mide Guild rank distribution changes the Moot and Éilis encounters; the prior open-fair promise affects scrutiny, and recorded outcomes affect personal relationships and faction support.
- Nine finite regional goods use real GP and inventory. Authentic but expensive goods, counterfeit claims and merchant provenance are distinct. Trade brokerage credits 0–3 GB to the Voice; positive results reduce eligible route-charter DC by 1 for that harvest season. Normal route requirements still apply.
- Gwenllian is introduced as an independent legendary prospect; the anonymous champion's identity is GM-only. No automatic recruitment or extra domain turn. Already-open Chapter II is preserved.

## v0.37.0 — Regional trade and standing procurement
- The Tailtiu market features merchants from a broader range of Éire's kingdoms and external cultures. Pictish wares emphasise minor enchanted artifacts and herbal healing; personal purchases retain finite stock and actual GP accounting.
- Eight standing supply contracts let the Crown or Voice pay the supplier's actual treasury for one shipment (2–3 GB). Only depleted stock is automatically replenished at seasonal collection, subject to funds, an active supplier and a non-hostile open crossing to its Guild. Contract stock is shared within the realm with consent; cancellation stops new deliveries.
- Equip regional consumes a shipment in a military action: one month's stationary supplied work gives eligible formations a permanent +1 rating (within the existing two distinct upgrade cap), or restores 1 Hit with Pictish herbs. Bow/crossbow supply opens the corresponding normal muster opportunities. Trade & works shows actual procurement and delivery status.

## v0.37.1 — Guild concentration and fair income
- Tailtiu brokerage now uses the actual share of active Mide Guild ranks at the negotiation beat. Minor/success/major commissions: no control 0/1/2 GB, minority 1/2/3, majority 2/3/4, dominant (75%+) 2/4/5, full monopoly 3/5/7; failures or decline earn zero. Existing Moot and Éilis consequences remain separate. Recorded past commissions are not recalculated.

## v0.37.2 — Regional personal wares
- The foreign stalls use one shared region/trader/item/GP/stock table, including the published player preview and HTML handout. Narrative text no longer repeats the catalogue. Resolved market records preserve their stock snapshot.
- Personal merchandise follows regional equipment traditions: Cymric military longbows and arrows, Marcher crossbows and bolts, imperial segmented and chain armour/gladii, Ulaid pikes, northern axes, Cruachan leather and Pictish herbs and enchanted objects. Purchases retain provenance and use the actual character-sheet base profile; minor artifact effects remain GM-adjudicated.

## v0.37.3 — Éilis’s actual stall request
- Éilis asks for a visible lawful pitch or shared display and personal help with attracting buyers or organising the wool stall. Record an actual effort before the check. Optional 5 GP from the Voice’s character funds pays for porters and display materials, providing +1 to this check only.
- GM outcome notes state exact personal RS and Moot loyalty/pressure consequences, including existing monopoly/failed-charter adjustment. No later commercial benefit, ownership or romantic commitment is created.

## v0.37.4 — Tailtiu pitch allocation
The Voice records a real day-one allocation of the 12 prime pitches and steward instructions before the Moot hearing. Open allocation reduces later positive fair commissions by 1 GB; customary uses the existing rates; Voice-first increases commission by 1 GB but causes guaranteed Moot and Cairbre losses. No new holdings, additional domain action or duplicate treasury payment. Historical completed scenes retain customary rates.

## v0.37.5 — Immediate fair receipts
The day-one pitch-allocation skill result credits fair GB immediately using its captured Guild rank share and policy. Day-three consignment talks retain trade-route and supply leads but pay no second commission. Older saves with already resolved allocation and no prior recorded fair commission reconcile that result once at the trade beat; already paid historical commissions stay intact.

## v0.37.6 — Commercial fair undertakings and GM notes
The first fair’s Roads of Profit records a merchant, eligible route and supply prospect. Major success establishes both selected eligible deals, success the route, minor success grants DC 13 for 12 weeks, and major failure imposes DC 17 plus merchant RS −1. Normal costs and consent required. Annual Lúnasa fair in later years uses one discretionary Standard action and one personal check for fair receipts, political effects and commercial rewards. GM notes suppress duplicated scene/beat prose.

## v0.38.0 — Personal standing and relationships

Honour and Popularity now affect relevant social and domain checks; personal RS remains directional and separate from public standing. View and adjust reputation with a reason in Characters. Campaign outcomes, public petitions, annual fair allocation, final military protection assessments and autonomous domain actions can shift reputation or personal RS. Already resolved scenes are not replayed. See [the scene and action audit](reputation-audit.md) for the complete review and exclusions.
