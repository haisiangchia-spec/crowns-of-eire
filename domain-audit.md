# Domain engine implementation audit — 0.4.0

The rules compendium is the rules authority. This file records implementation coverage, not alternative campaign rules.

| Subsystem | Engine coverage | DM / remaining manual handling |
|---|---|---|
| Domain state | Shared calendar, separate province owner/occupier, holdings, loyalty, court slots, bloodline reserve, treasury, agreements, persistent local JSON | Office succession and bloodline events from adventure results |
| Domain checks | Standard/Character and Court slots, initiative, DC, advantage/disadvantage, acting and defending RP, costs, contest suppression, rank caps | Confirm legal access and stakes, adjudicate narrative outcomes |
| Seasonal economy | Income, maintenance, tax and loyalty timing, recurring trade, market, unit upkeep, tribute and arrears, seasonal events | Event selection/fiction, tribute breach, individual arrears repayment allocation |
| Court projects | Works, fort upgrades, road, harbour, depot, recruit multiple identical units, training and recovery | Officer proficiency and cultural recruitment access supplied by DM |
| Diplomacy | Explicit neutral/alliance/war, scoped passage and holding/muster permissions, consent, trade routes, tribute | New agreements and strategic escalation approved by DM |
| Warfare | Shared initiative, movement, open crossings and supply, explicit hostility, garrison and siege, simultaneous attacks, line changes, unit modifiers, first half-Hits morale, withdrawal/pursuit, transport losses | Commander-fall morale tests, dual simultaneous general retreat, precise battle position/rough crossing, character rescues and narrative outcomes; GM initial deployment |
| Hero support | Command DC 15 recorded per battle and applied on morale; Battle Ritualist spends RP, skips unit attack and grants advantage or enemy morale test | Confirm hero eligibility, personal spell-slot expenditure |
| Realm magic | Research progress and cap, eligible class/level, selected Source/Temple tradition, mentor/site advantage, holding permissions, ley endpoints, prepaid casting, durations and ritual-specific effects | Omen answers, intervention that interrupts casting (remove order), tainted manifestation and curse adjudication |
| NPC decisions | Persistent Manual/Assisted/Automatic profiles, economic and defensive priorities, cultural muster options, visible intelligence, finite budgets, rule-checked proposals, DM review for sensitive actions, automatic NPC-only battles | Narrative objectives are descriptive; succession, secret plots, multi-party diplomacy, player-facing encounters and strategic escalation remain DM-led |

Regression commands: `node domain-test.cjs` and `node npc-test.cjs`. The latter runs five synthetic domains across 36 months, checks invariants each week and month, tests neutral coexistence and explicit war, confirms assisted orders require approval, and renders all Domain desk views. The geographic and political atlas has not been populated by these tests.
