/* Content for RI Pesticide Exam Prep.
   Questions are original study items written from the RI Pesticide Control Act (RIGL 23-25),
   RIDEM rules (250-RICR-40-15-2), the National Core Manual topic outline and product labels.
   Each question: id, t (topic), q (question), a (answers; FIRST one is correct; shuffled at runtime),
   e (explanation), r (where to read more). Facts checked Dec 2, 2026. */
window.PREP = {
topics: [
  {id:"ri", name:"RI law & rules", short:"RI law", core:true},
  {id:"fed", name:"Federal law", short:"Federal", core:true},
  {id:"label", name:"Labels", short:"Labels", core:true},
  {id:"tox", name:"Toxicity & first aid", short:"Toxicity", core:true},
  {id:"ppe", name:"PPE", short:"PPE", core:true},
  {id:"env", name:"Environment", short:"Environment", core:true},
  {id:"tsd", name:"Transport, storage & spills", short:"Storage & spills", core:true},
  {id:"form", name:"Formulations", short:"Formulations", core:true},
  {id:"mix", name:"Mixing & loading", short:"Mixing", core:true},
  {id:"equip", name:"Equipment & calibration", short:"Calibration", core:true},
  {id:"ipm", name:"Pests & IPM", short:"IPM", core:true},
  {id:"pro", name:"On the job", short:"On the job", core:true},
  {id:"herb", name:"Herbicides & forest (Cat 2)", short:"Cat 2 forest", core:false}
],

/* License-exam mock blueprint (50 questions). Weighted toward RI law and safety.
   RIDEM does not publish an official blueprint; this is a practice mix. */
blueprint: {ri:12, label:6, tox:5, env:5, tsd:5, ppe:4, fed:4, form:3, equip:2, mix:2, ipm:1, pro:1},

q: [],  /* filled by questions.js */


/* Flashcards: [front, back, deck] */
flash: [
["License vs certification (RI)","License: general-use pesticides for hire. Certification: restricted-use and state-limited-use products, by category. A certification also covers general-use work.","ri"],
["License fee and expiry","$30 a year; expires February 28.","ri"],
["Certification fee and expiry","$45 a year; expires January 31.","ri"],
["Online exam fee (DEM, Dec 2026)","$26.13 convenience fee per online exam, license or category.","ri"],
["Exam format","License exam: closed book. Category exams: open book, Cornell manual only.","ri"],
["Record retention (commercial)","2 years from the application date, for every application, general use included.","ri"],
["Public water supply wells","No application within 400 ft of gravel-packed wells or 250 ft of other public supply wells unless DEM approves.","ri"],
["Woodland rule","Restricted-use or state-limited-use products on more than 25 acres of woodland need prior DEM approval.","ri"],
["Direct supervision (RI)","On-site supervision by an appropriately licensed or certified applicator who can handle emergencies.","ri"],
["Crew without a licensed person on site","Each applicator needs their own license or certification.","ri"],
["Recertification","8 credit hours per 5 years for a license; 8 per category for certification; 6 for private. 1 credit = 50 consecutive minutes.","ri"],
["Financial responsibility: license","$20,000 per-job bond, or $20k/$40k bodily injury plus $25k property damage.","ri"],
["Financial responsibility: certification","$50,000 per-job bond, or $50k/$100k bodily injury plus $50k property damage.","ri"],
["School notice registry","Registered parents and staff get notice at least 24 hours ahead; post-application notice within one week.","ri"],
["Lawn-care signs","At least 4 × 5 in, waterproof, dark letters on white, up for 48 hours (longer if the label says).","ri"],
["Storage containment","Impervious floor and walls, no drains, holding 100% of the largest container.","ri"],
["State limited use (groundwater)","Acetochlor, alachlor, cyanazine, metolachlor, simazine, DCPA.","ri"],
["Outdoor neonicotinoids (RI)","State limited use since 2024. Certified applicators or direct supervision only; not on blooming plants or lindens.","ri"],
["Categories 2, 3A, 5A, 6","Forest; Shade tree; Aquatic weed control; Right-of-way.","ri"],
["Max civil penalty (RI)","$10,000 per offense.","ri"],
["LD50","Dose that kills 50% of test animals, in mg/kg. Lower means more toxic.","core"],
["DANGER plus POISON and skull and crossbones","Category I by oral, dermal or inhalation toxicity. Oral LD50 of 50 mg/kg or less.","core"],
["DANGER alone","Corrosive: severe eye or skin damage.","core"],
["WARNING","Category II, moderately toxic (oral LD50 about 50–500 mg/kg).","core"],
["CAUTION","Categories III–IV, slightly toxic or relatively non-toxic.","core"],
["REI","Restricted-entry interval: time after an application before workers may enter (WPS).","core"],
["PHI","Pre-harvest interval: time from the last application to harvest.","core"],
["FIFRA 2(ee)","Lower rate; unlisted pest on a labeled site; any method not prohibited; mixing with fertilizer if not prohibited.","core"],
["Section 24(c)","Special Local Need: a state registration. Have the labeling with you.","core"],
["Section 18","Emergency exemption from EPA.","core"],
["SDS","OSHA Hazard Communication sheet, 16 sections. Not the legal label.","core"],
["Spill response","Control, Contain, Clean up.","core"],
["Triple rinse","Fill 1/4 with water, cap, shake, rinsate into the tank, drain. Three times.","core"],
["Pesticide in the eye","Flush with clean running water for at least 15 minutes.","core"],
["Poison Control","1-800-222-1222","core"],
["EC","Emulsifiable concentrate: milky in water; absorbed through skin; solvent hazards.","core"],
["WP","Wettable powder: needs constant agitation; abrasive; dusty.","core"],
["SL","Soluble liquid: a true solution; no agitation needed after mixing.","core"],
["WDG / DF","Water-dispersible granules: like a WP with less dust.","core"],
["Surfactant","Lowers surface tension so spray spreads on leaves.","core"],
["Temperature inversion","Cool air trapped under warm air near the ground; calm, clear mornings and evenings; fine droplets travel far.","core"],
["Leaching risk","Soluble + persistent + weakly adsorbed + sandy, low-organic soil + shallow water table.","core"],
["Half-life","Time for half of a pesticide to break down.","core"],
["Doubling nozzle flow","Takes about 4 times the pressure.","core"],
["1/128 acre","About 340 sq ft. Fluid ounces caught = gallons per acre.","core"],
["Boom GPA","GPM × 5,940 ÷ (mph × nozzle spacing in inches).","core"],
["Speed from a timed run","mph = feet × 60 ÷ (seconds × 88).","core"],
["Acre","43,560 square feet.","core"],
["Gallon","128 fl oz = 4 qt = 8 pt ≈ 3,785 mL.","core"],
["Glyphosate","Group 9. Non-selective, systemic, little or no soil activity.","herb"],
["Triclopyr","Group 4. Selective for broadleaf and woody plants. Ester: oil, basal bark, volatile, fish-toxic. Amine: water-soluble.","herb"],
["Imazapyr","Group 2 (ALS). Non-selective and soil-active; can injure desirable trees through their roots.","herb"],
["Aminopyralid","Group 4 with soil residual. Compost and manure carryover risk.","herb"],
["Group 1 (clethodim, sethoxydim, fluazifop)","Grass-only herbicides.","herb"],
["Cut stump","Treat immediately with water-soluble mixes. On big stumps, treat the outer ring (cambium and sapwood).","herb"],
["Hack-and-squirt","Downward cuts into sapwood, bark left between cuts, treat right away. Avoid heavy spring sap flow.","herb"],
["Basal bark","Oil-soluble ester in basal oil on the lower stem to the root collar, all the way around. Dormant season works if bark is dry.","herb"],
["Tree-of-heaven","Don't just cut it. Treat it standing, then cut after it dies.","herb"]
],

/* Study notes. Points are original summaries; rows are [item, value, source]. */
modules: [
{t:"ri",title:"RI law & rules",lead:"The Rhode Island part of the closed-book license exam. Know who needs which credential, the numbers, and the duties that come with the card.",
points:[
"<b>License vs certification.</b> A Commercial Applicator License covers general-use pesticides for hire. A Commercial Certification, earned by category, covers restricted-use and state-limited-use products, and it covers general-use work too, so certified applicators don't also need a license.",
"<b>Exempt:</b> applying general-use products on land you or your employer own or rent.",
"<b>Supervision is on site.</b> RI's direct supervision means a licensed or certified applicator is present and able to handle emergencies. Anyone applying without one physically present needs their own credential.",
"<b>Paperwork.</b> Carry your card while applying. Keep records for every application, general use included, for 2 years. Leave a written notice at each job with the product, EPA reg. number, amount, applicator names and numbers, and label safety instructions.",
"<b>Where you can't just go ahead.</b> Public supply wells (400 ft gravel-packed, 250 ft others), surface waters, aircraft, and restricted-use or state-limited-use products on woodland over 25 acres all need DEM approval first. Drawing water from a pond, stream or potable supply needs an approved anti-siphon device.",
"<b>Schools.</b> Only licensed or certified commercial applicators, never during school hours or activities; registered parents and staff get 24 hours' notice. Restricted-use products need written approval from the school and DEM.",
"<b>Storage and transport.</b> Locked, posted storage with an impervious floor that holds 100% of the largest container; restricted-use products kept apart. Vehicles keep pesticides away from people, food and water, secured and closed, with labeled service containers and a spill kit.",
"<b>State limited use.</b> Acetochlor, alachlor, cyanazine, metolachlor, simazine and DCPA (groundwater risk), plus outdoor neonicotinoids since 2024.",
"<b>Penalties.</b> Civil penalties up to $10,000 per offense; a knowing violation is a misdemeanor (up to $25,000 and/or 60 days). Lending your license, false records and careless application can cost you the license."
],
rows:[
["License fee and expiry","$30, Feb 28","§2.17"],
["Certification fee and expiry","$45, Jan 31","§2.8"],
["Online exam convenience fee","$26.13 per exam","RIDEM exam page"],
["Records kept","2 years","§2.6"],
["Recertification (per 5 years)","8 credits; 8 per category","§2.16"],
["One credit hour","50 consecutive minutes","§2.16"],
["Bond or insurance, license","$20k per job, or $20k/$40k BI + $25k PD","§2.21"],
["Bond or insurance, certification","$50k per job, or $50k/$100k BI + $50k PD","§2.21"],
["Public supply well setbacks","400 ft gravel-packed; 250 ft other","§2.19(C)"],
["Woodland approval trigger","Over 25 acres (RUP or SLU)","§2.19(D)"],
["School registry notice","24 hours ahead","RIGL 23-25-37"],
["Lawn-care signs","4 × 5 in minimum, 48 hours","§2.23"],
["Neighbor notice (lawn care, on request)","48 hours","§2.23"],
["Storage containment","100% of largest container","§2.24"],
["Minimum age","18","§2.8(J)"],
["Civil penalty","Up to $10,000 per offense","RIGL 23-25-28"]
],
traps:["“Direct supervision” in RI is not “reachable by phone.”","Records aren't only for restricted-use products.","License and certification expire on different dates: Feb 28 and Jan 31."]},

{t:"fed",title:"Federal law",lead:"FIFRA is the backbone; a handful of other laws show up in single questions.",
points:[
"<b>FIFRA.</b> EPA registers every pesticide. Using one in a way that's inconsistent with its labeling is a violation of federal law.",
"<b>Section 2(ee)</b> allows a lower rate, concentration or frequency; a pest not on the label if the site is labeled; any application method the label doesn't prohibit; and mixing with fertilizer unless prohibited. A higher rate is never allowed.",
"<b>Section 18</b> is an EPA emergency exemption. <b>Section 24(c)</b> is a state's Special Local Need registration; keep that labeling with you.",
"<b>Restricted-use pesticides</b> go only to certified applicators or people under their direct supervision.",
"<b>FFDCA and FQPA.</b> EPA sets food tolerances, considering total exposure with extra protection for children.",
"<b>Endangered Species Act.</b> When a label points to Bulletins Live! Two, get the Bulletin for your area no more than six months before you apply and follow it.",
"<b>Worker Protection Standard</b> (40 CFR 170) covers farms, forests, nurseries and greenhouses: training, REIs, notification and decontamination.",
"<b>Other laws.</b> OSHA Hazard Communication (SDS), SARA Title III (community right-to-know and emergency planning), RCRA (hazardous waste)."
],
rows:[["Minimum age for certified applicators","18","40 CFR 171"],["Endangered species Bulletin window","No more than 6 months before use","Bulletins Live! Two"]],
traps:["Mixing up Section 18 and 24(c).","A higher-than-label rate is never a 2(ee) use."]},

{t:"label",title:"Labels",lead:"The label is the law. Expect several questions that hand you a label situation and ask what's required.",
points:[
"<b>Label vs labeling.</b> The label is what's on the container. Labeling adds every supplemental piece: booklets, 24(c) labels and referenced Bulletins. All of it is enforceable.",
"<b>Front panel.</b> Product name, ingredient statement (active ingredients by name and % by weight), signal word, “Keep Out of Reach of Children,” a restricted-use banner at the top if it applies, EPA Registration No. (the product) and Establishment No. (the plant), net contents.",
"<b>Precautionary statements.</b> Hazards to humans and domestic animals (with the required PPE), environmental hazards, and physical or chemical hazards.",
"<b>Directions for use.</b> Sites, pests, rates, timing, mixing, application methods, REI and PHI, and the Agricultural Use Requirements box when WPS applies. Then storage and disposal.",
"<b>SDS.</b> More chemical detail, firefighting and spill response, in 16 sections, but it isn't the legal label."
],
rows:[["DANGER + POISON + skull and crossbones","Category I: oral LD50 ≤ 50 mg/kg","40 CFR 156"],["DANGER alone","Severe eye or skin damage (corrosive)","40 CFR 156"],["WARNING","Category II: about 50–500 mg/kg","40 CFR 156"],["CAUTION","Categories III–IV: over 500 mg/kg","40 CFR 156"],["Spanish","PELIGRO, AVISO, PRECAUCIÓN","Core ch. 3"]],
traps:["DANGER without POISON means eye or skin corrosion, not low toxicity.","Registration No. is the product; Establishment No. is the factory."]},

{t:"tox",title:"Toxicity & first aid",lead:"Risk is toxicity times exposure. Cut the exposure.",
points:[
"<b>LD50 and LC50.</b> The dose or air concentration that kills half of the test animals. Lower means more toxic.",
"<b>Routes.</b> Skin is the most common. Absorption is fastest at the groin, then the ear canal, scalp and forehead. Also mouth, lungs and eyes.",
"<b>Effects.</b> Acute (one exposure), chronic (repeated exposure over time), delayed and allergic (sensitization).",
"<b>Organophosphates and carbamates</b> inhibit cholinesterase: pinpoint pupils, sweating, drooling, twitching, nausea.",
"<b>Heat stress</b> looks like poisoning. Get them out of the exposure and the heat, rinse and cool them, and get help with the label.",
"<b>First aid.</b> Skin: strip contaminated clothes and wash with lots of water and soap. Eyes: flush at least 15 minutes. Inhaled: fresh air. Swallowed: follow the label or Poison Control; no vomiting with corrosives, petroleum products or an unconscious person."
],
rows:[["Poison Control","1-800-222-1222","National"],["NPIC (pesticide information)","1-800-858-7378","National"],["Emergency","911",""],["Eye flush","At least 15 minutes","Core ch. 5"]],
traps:["A lower LD50 is more toxic.","Don't induce vomiting by default."]},

{t:"ppe",title:"PPE",lead:"The label's PPE is the legal minimum; more is allowed, less never is.",
points:[
"<b>Gloves.</b> Unlined chemical-resistant (nitrile, butyl, neoprene) chosen from the label. No leather, cotton or lined gloves.",
"<b>Sleeves and cuffs.</b> Hands below the shoulders: sleeves over the gloves. Working overhead: sleeves tucked in, glove cuffs folded. Pant legs go over the boots.",
"<b>Mixing and loading</b> concentrate is the riskiest task. Add an apron and face shield or goggles.",
"<b>Respirators</b> must be NIOSH-approved, with a medical evaluation, fit test and training. N filters aren't oil resistant; use R or P with oil-based sprays. Change cartridges on schedule or when you smell or taste the pesticide.",
"<b>Cleanup.</b> Wash gloves before taking them off. Wash work clothes separately in hot water with heavy-duty detergent, then run an empty cycle. Throw away anything drenched with DANGER or WARNING concentrate, and leather that's soaked.",
"<b>Storage.</b> Keep PPE clean and away from pesticides."
],
rows:[["N / R / P filters","Not / resistant / proof against oil","NIOSH"]],
traps:["Sleeve and glove order depends on whether you're spraying overhead."]},

{t:"env",title:"Environment",lead:"Know how pesticides move and how to keep them on target.",
points:[
"<b>Drift.</b> Particle drift is droplets moving during the application: fight it with coarser droplets, lower pressure, nozzles closer to the target, and a light, steady breeze away from sensitive areas. Vapor drift is volatilization afterward, worse with esters and heat.",
"<b>Inversions.</b> Calm, clear mornings and evenings trap cool air near the ground; fine droplets hang and travel. Dead calm is not ideal.",
"<b>Leaching</b> is worst with soluble, persistent, weakly adsorbed products on sandy, low-organic soil over a shallow water table, which describes much of RI.",
"<b>Runoff</b> follows heavy rain on slopes or saturated, compacted soil. <b>Adsorption</b> binds pesticides to clay and organic matter.",
"<b>Breakdown.</b> Microbes, water (hydrolysis) and sunlight (photodegradation). Persistence is measured by half-life.",
"<b>Point vs non-point.</b> A spill at the mixing site is point-source; widespread runoff is non-point.",
"<b>Non-targets.</b> Protect pollinators (no bee-toxic products on blooms), fish (esters and some surfactants), endangered species (Bulletins) and desirable plants (phytotoxicity)."
],
rows:[],
traps:["Dead calm isn't the best spraying weather.","Higher pressure makes more drift, not less."]},

{t:"tsd",title:"Transport, storage & spills",lead:"Most real accidents happen in the truck, the shed or the mixing area.",
points:[
"<b>Transport.</b> Never in the cab. Secure, closed and upright, away from food, feed, clothing and drinking water. Carry only the day's needs, and keep a spill kit on board (an RI requirement).",
"<b>Storage.</b> Locked, posted, dry and ventilated, away from ignition sources, with impervious floors, spill supplies and an inventory. Original containers only. Tell the fire department what's there.",
"<b>Spills: Control, Contain, Clean up.</b> PPE first, stop the source, dike and absorb liquids, tarp dry spills, never hose into drains, never leave it unattended, and report as required.",
"<b>Containers.</b> Triple rinse or pressure rinse, put the rinsate in the tank, puncture, then recycle or dispose per the label. Never reuse.",
"<b>Leftovers.</b> Apply extra mix to a labeled site at or below the label rate. Mix only what you need. Discarded pesticide can be RCRA hazardous waste."
],
rows:[["RIDEM 24-hour hotline","401-222-3070","RIDEM"],["National Response Center","1-800-424-8802","Federal"],["Triple rinse","1/4 full, shake, drain into tank; 3 times","Core ch. 8"]],
traps:["Rinsate goes in the spray tank, not on the ground."]},

{t:"form",title:"Formulations & adjuvants",lead:"Know each formulation's look, handling problem and abbreviation.",
points:[
"<b>EC</b> (emulsifiable concentrate): turns milky; easy to handle, but absorbed through skin and solvents are flammable and can injure plants.",
"<b>SL or S</b> (soluble liquid): a true solution; no agitation once mixed. Many glyphosate and triclopyr amine products.",
"<b>WP</b> (wettable powder): a suspension; needs constant agitation, abrades pumps and nozzles, dusty to mix. <b>WDG/DF</b>: the same, with less dust. <b>F, L or SC</b> (flowables): a liquid suspension that needs agitation.",
"<b>G</b> (granules) and <b>B</b> (baits): ready to use with little drift. <b>D</b> (dusts): high drift. <b>ME/CS</b> (microencapsulated): a bee hazard. <b>RTU</b>: ready to use.",
"<b>Adjuvants.</b> Surfactants spread droplets; stickers hold them; drift retardants enlarge droplets; buffers and acidifiers fix pH; antifoams; compatibility agents; water conditioners like AMS for hard water with glyphosate.",
"<b>Tank mixes.</b> Read both labels, jar test first, follow the label's mixing order, and obey the most restrictive label."
],
rows:[],
traps:["Agitation, abrasion and dust belong to WPs, not ECs."]},

{t:"mix",title:"Mixing & loading",lead:"The highest-exposure and highest-spill moment of the job.",
points:[
"Read every label going into the tank, and wear the mixing and loading PPE.",
"Mix away from wells, streams, ditches and drains, on a spot where a spill can be contained.",
"Prevent back-siphoning with an air gap or check valve (RI requires an approved anti-siphon device when drawing from surface or potable water). Never leave a filling tank.",
"Measure below eye level with dedicated, marked tools, standing upwind. Partly fill with water first unless the label says otherwise.",
"Never exceed the label rate. Clean the sprayer where rinse water can go onto a labeled site or be collected."
],
rows:[],
traps:["Mixing beside a stream for convenience is a classic wrong answer."]},

{t:"equip",title:"Equipment & calibration",lead:"Expect a few math questions. Bring the formulas in your head; the Math tab drills them.",
points:[
"<b>Output depends on</b> nozzle flow, travel speed and spray width. Double the speed and you halve the rate.",
"<b>Pressure.</b> Flow rises with the square root of pressure, so it takes 4 times the pressure to double flow, and higher pressure means finer, driftier droplets. Change nozzles or speed instead.",
"<b>Nozzles.</b> Wear increases output and ruins the pattern. Brass wears fastest; stainless, hardened stainless and ceramic last longer.",
"<b>Parts.</b> Tank, pump, strainers and screens, agitator, pressure regulator and gauge, valves, hoses, nozzles.",
"<b>Backpack calibration (1/128 acre).</b> Mark about 340 sq ft (18.5 × 18.5 ft), time yourself spraying it with water, then spray into a container for the same time. Fluid ounces caught equal gallons per acre."
],
rows:[["Acre","43,560 sq ft",""],["Gallon","128 fl oz = 4 qt = 8 pt",""],["Percent mix","% ÷ 100 × gallons × 128 = fl oz",""],["Product per tank","tank gal ÷ GPA × rate per acre",""],["Boom GPA","GPM × 5,940 ÷ (mph × spacing in)",""],["Speed","ft × 60 ÷ (sec × 88) = mph",""],["Circle","π × r²",""]],
traps:["4,840 is square yards per acre, not square feet.","Ounces caught in the 1/128-acre method are gallons per acre, not ounces per acre."]},

{t:"ipm",title:"Pests & IPM",lead:"Identify first, then pick the least disruptive combination that works.",
points:[
"<b>IPM steps.</b> Identify the pest, monitor, set an action threshold, combine methods, evaluate.",
"<b>Methods.</b> Prevention and sanitation (clean gear), cultural (restore competitive native cover), mechanical (pulling, girdling, mowing), biological (natural enemies such as Galerucella beetles), chemical.",
"<b>Goals.</b> Prevention, suppression, or eradication, which is realistic only for small, new introductions.",
"<b>Weed life cycles.</b> Annuals (Japanese stiltgrass) live one season; biennials (garlic mustard) form a rosette, then flower; perennials return, and creeping perennials (knotweed) spread by rhizomes.",
"<b>Failures</b> come from misidentification, poor timing, wrong rate or poor coverage. Slow resistance by rotating modes of action."
],
rows:[],
traps:["“First step” is always identification."]},

{t:"pro",title:"On the job",lead:"How you talk about and run the work counts too.",
points:[
"Never call a pesticide “safe,” “harmless” or “non-toxic.” Explain the label precautions and offer the label instead.",
"Train every uncertified crew member, keep training records, and in RI be on site when they apply.",
"Handle neighbors and customers calmly, and refer health questions to the label, SDS or NPIC.",
"The customer can't authorize off-label use. Records protect you in complaints and damage claims."
],
rows:[],
traps:[]},

{t:"herb",title:"Herbicides & forest (Cat 2 primer)",lead:"The Category 2 exam is open book with the Cornell Forest manual (2006 edition). This primer covers the herbicide and forest-health ideas crews use most; tab the manual so you can find the rest fast.",
points:[
"<b>Methods.</b> Foliar (late summer to early fall for perennials), basal bark (oil-soluble ester in basal oil, lower stem to the root collar, all the way around, often in the dormant season), cut stump (treat water-soluble mixes immediately; outer ring on big stumps), hack-and-squirt (downward cuts into sapwood, bark left between cuts, treat right away).",
"<b>Timing traps.</b> Avoid injection during heavy spring sap flow. Don't treat drought-stressed foliage. Treat tree-of-heaven standing; cutting it first triggers root suckers.",
"<b>Soil activity.</b> Glyphosate has little; imazapyr and aminopyralid persist, with root uptake by desirable trees and compost carryover risks.",
"<b>Water.</b> Use aquatic-labeled products and adjuvants; keep esters away from water. In RI, surface water applications need DEM approval and wetland work can need permits.",
"<b>Forest health.</b> Spongy moth (defoliator; Btk), hemlock woolly adelgid (sap-feeder; neonicotinoid treatments need a certified applicator in RI), emerald ash borer (D-shaped exit holes), beech leaf disease (nematode, dark interveinal bands), white pine blister rust (Ribes alternate host), annosus root rot (borate stump treatment).",
"<b>Forestry terms.</b> Site preparation (before planting or regeneration), release (freeing crop trees), timber stand improvement."
],
rows:[
["Glyphosate","Group 9; non-selective; little soil activity","Labels"],
["Triclopyr","Group 4; broadleaf and woody; ester for basal bark","Labels"],
["Imazapyr","Group 2; non-selective; soil-active","Labels"],
["Aminopyralid","Group 4; residual; compost carryover","Labels"],
["Metsulfuron","Group 2","Labels"],
["Clethodim, sethoxydim, fluazifop","Group 1; grasses only","Labels"],
["Picloram (Tordon K)","Restricted use","Label"]
],
traps:["Treat cut stumps right away, not the next day.","Imazapyr near the root zone of trees you want to keep."]}
]
};
