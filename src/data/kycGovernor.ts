/**
 * Know Your Candidates — Governor, 6 February 2027.
 * The 28 states voting for governor (Anambra, Bayelsa, Edo, Ekiti, Imo, Kogi, Ondo and Osun are off-cycle).
 * Major candidates only, from INEC's final list (10–11 October 2026) and party announcements, each sourced.
 * Disputes and court cases are stated as reported; allegations are labelled as allegations.
 */
import type { Source } from "@/data/electionMatters";

export type GovCandidate = {
  name: string;
  party: string;
  /** One line: who they are, from the public record. */
  who: string;
  runningMate?: string;
  incumbent?: boolean;
  /** Dispute, court case or other question about the ticket. */
  note?: string;
  /* ---- full profile (filled state by state) ---- */
  age?: number;
  from?: string;
  education?: string;
  /** Offices held, most recent first. */
  offices?: { years: string; role: string }[];
  /** Earlier runs for office and how they ended. */
  pastRuns?: string[];
  /** What they say they will do, in their words where reported. */
  plan?: string;
  /** What the public record shows: strengths, concerns, or plain notes. */
  record?: { kind: "strength" | "concern" | "note"; text: string; source: Source }[];
  sources?: Source[];
};
export type GovState = {
  slug: string;
  state: string;
  zone: string;
  /** Tickets on INEC's final list, where reported. */
  onList?: number;
  /** Who holds the seat now and whether they are running. */
  seat: string;
  /** Major candidates left off the final list, or other race-wide notes. */
  notes?: string[];
  candidates: GovCandidate[];
  sources: Source[];
};

export const GOV_DATE = "6 February 2027";
export const ZONES = ["North Central", "North East", "North West", "South East", "South South", "South West"];

const ADC_LIST: Source = { label: "ADC unveils governorship and deputy candidates in 28 states (ThisDay)", url: "https://www.thisdaylive.com/2026/09/05/adc-unveils-governorship-deputy-candidates-in-28-states/" };
const ADC_DT: Source = { label: "Full list: ADC governorship candidates in 28 states (Daily Trust)", url: "https://dailytrust.com/full-list-adc-unveils-governorship-candidates-in-28-states" };
const INEC_LIST: Source = { label: "INEC releases full list of governorship candidates (Opinion Nigeria)", url: "https://www.opinionnigeria.com/2027-elections-inec-releases-full-list-of-governorship-candidates/" };
const INEC_EC9: Source = { label: "INEC publishes 2027 governorship candidates, Form EC9 (Legit)", url: "https://www.legit.ng/politics/1728042-inec-publishes-gladiators-2027-governorship-elections/" };
const DROPPED: Source = { label: "Pantami, Adebutu, Gwarzo missing from INEC final list (ThisDay)", url: "https://www.thisdaylive.com/2026/10/11/pantami-adebutu-gwarzo-missing-in-inecs-final-list-of-gombe-kano-ogun-guber-candidates/" };
const APC_WINNERS: Source = { label: "APC governorship primaries: winners by state (Legit)", url: "https://www.legit.ng/politics/1711179-apc-governorship-primaries-list-winners-declared-states/" };

const s = (label: string, url: string): Source => ({ label, url });

export const GOV_STATES: GovState[] = [
  /* ---------------- North Central ---------------- */
  {
    slug: "benue", state: "Benue", zone: "North Central", onList: 12,
    seat: "Governor Hyacinth Alia (APC) is seeking a second term.",
    candidates: [
      {
        name: "Hyacinth Alia", party: "APC", incumbent: true,
        who: "Governor since 2023; a Catholic priest known for his healing ministry, suspended by his bishop for entering politics.",
        age: 60, from: "Mbangur, Vandeikya LGA (born 15 May 1966)",
        education: "Master's and doctorate in biomedical ethics, Duquesne University (USA), per published biographies.",
        offices: [{ years: "2023–now", role: "Governor of Benue State" }],
        pastRuns: ["2023: won on the APC.", "2026: won the APC's direct primary."],
        plan: "Security, including state police and new police divisions in flashpoints such as Yelwata.",
        record: [
          { kind: "note", text: "The Bishop of Gboko suspended him from the priesthood in 2022 for running; he kept wearing his clerical collar on the campaign trail.", source: s("Suspended priest takes charge of Benue (EWTN)", "https://www.ewtnnews.com/world/africa/suspended-priest-takes-charge-of-nigeria-s-strife-torn-benue-state") },
          { kind: "note", text: "Has called for state police to respond to farmer-herder violence and worked with the federal government to upgrade five police posts in flashpoint areas.", source: s("Hyacinth Alia (Wikipedia)", "https://en.wikipedia.org/wiki/Hyacinth_Alia") },
          { kind: "note", text: "A PDP suit seeking his disqualification was dismissed by the Federal High Court.", source: s("Court dismisses PDP suit against Alia (Gazette)", "https://gazettengr.com/?p=160824") },
        ],
      },
      {
        name: "Michael Aondoakaa", party: "PDP",
        who: "Senior Advocate; Attorney-General of the Federation under President Yar'Adua (2007–2010).",
        age: 64, from: "Ushongo LGA (born 12 June 1962)",
        offices: [{ years: "2007–2010", role: "Attorney-General of the Federation and Minister of Justice" }],
        pastRuns: [
          "2015: sought the PDP governorship ticket.",
          "2022: lost the APC primary to Alia; his court challenge was struck out as filed out of time.",
          "2026: rejoined the PDP and became its consensus candidate.",
        ],
        plan: "A Benue Security Network with a rapid-response mechanism; rebuild the economy.",
        record: [
          { kind: "note", text: "Removed as Attorney-General in 2010 by Acting President Goodluck Jonathan, in controversial circumstances.", source: s("Michael Aondoakaa (Wikipedia)", "https://en.wikipedia.org/wiki/Michael_Aondoakaa") },
          { kind: "note", text: "Opponents argued a 2022 Supreme Court judgment barred him from office. On 16 November 2026 the Federal High Court dismissed that suit, ruling the plaintiffs had no standing.", source: s("Court dismisses suit to disqualify Aondoakaa (The Nigeria Lawyer)", "https://thenigerialawyer.com/?p=478702") },
        ],
        sources: [s("Ex-AGF Aondoakaa emerges PDP consensus candidate (Vanguard)", "https://www.vanguardngr.com/2026/05/benue-2027-pdp-unveils-ex-agf-aondoakaa-as-consensus-govship-candidate/")],
      },
      { name: "Herman Hembe", party: "ADC", runningMate: "Abba John Abba", who: "Former member of the House of Representatives." },
      { name: "Terhemba Shija", party: "NDC", who: "Professor; draws younger and Obidient voters, per reporting." },
    ],
    sources: [s("12 parties in Benue governorship race (Leadership)", "https://leadership.ng/?p=744679"), ADC_DT],
  },
  {
    slug: "kwara", state: "Kwara", zone: "North Central",
    seat: "Governor AbdulRahman AbdulRazaq (APC) is term-limited and is running for the Senate.",
    candidates: [
      {
        name: "Yakubu Danladi-Salihu", party: "APC",
        who: "Engineer; Speaker of the Kwara House of Assembly since 2019, elected Speaker at 34.",
        age: 41, from: "Gwanara, Baruten LGA, Kwara North (born 31 May 1985)",
        education: "ND and HND in Electrical Engineering (Kaduna Polytechnic); B.Eng. Electrical/Electronics (FUT Minna, 2016).",
        offices: [
          { years: "2019–now", role: "Speaker, Kwara State House of Assembly (two terms)" },
          { years: "2019–now", role: "Member, Kwara Assembly (Ilesha/Gwanara)" },
        ],
        pastRuns: ["Won his Assembly seat in 2019 and 2023 (14,949 votes to 2,072 in 2023).", "2026: won a contested APC primary."],
        record: [
          { kind: "note", text: "Would be the first governor from Kwara North in decades; supporters cast him as a generational change.", source: s("Kwara's generational turn (Daily Trust)", "https://dailytrust.com/salihu-yakubu-danladi-kwaras-generational-turn/") },
        ],
        sources: [s("34-year-old Danladi emerges Speaker (Daily Trust)", "https://dailytrust.com/?p=686922")],
      },
      {
        name: "Sulaiman Bolakale Kawu", party: "PDP",
        who: "Engineer; retired executive director of the Rural Electrification Agency and Daniyan of Ilorin.",
        offices: [{ years: "—", role: "Former Executive Director, Rural Electrification Agency" }],
        pastRuns: ["2026: named consensus candidate by PDP leader Bukola Saraki."],
        record: [
          { kind: "note", text: "Picked through a consensus announced by former Senate President Bukola Saraki, not a contested primary.", source: s("PDP announces Kawu as consensus candidate (Arise)", "https://www.arise.tv/2027-pdp-announces-kawu-as-consensus-governorship-candidate-in-kwara/") },
        ],
      },
      { name: "Zakari Mohammed", party: "ADC", who: "Former member of the House of Representatives for Baruten/Kaiama." },
      { name: "Abdulmumin Ajia", party: "NDC", who: "Professor, from Ilorin in Kwara Central." },
    ],
    sources: [s("As Saraki, AbdulRazaq renew battle for Kwara (ThisDay)", "https://www.thisdaylive.com/2026/10/24/2027-as-saraki-abdulrazaq-renew-battle-for-control-of-kwara/")],
  },
  {
    slug: "nasarawa", state: "Nasarawa", zone: "North Central", onList: 13,
    seat: "Governor Abdullahi Sule (APC) is term-limited and backs Senator Wadada.",
    notes: [
      "On 4 November 2026 a Federal High Court nullified Nuhu Angbazo's nomination as the ADC candidate and ordered a fresh primary in Karu LGA.",
      "Former IGP Mohammed Adamu says he is the SDP's candidate; INEC listed Musa Angbazo for the SDP.",
    ],
    candidates: [
      {
        name: "Ahmed Aliyu Wadada", party: "APC",
        who: "Senator for Nasarawa West since 2023 and chair of the Senate Public Accounts Committee; Governor Sule's choice.",
        from: "Keffi",
        offices: [
          { years: "2023–now", role: "Senator for Nasarawa West; Chairman, Senate Committee on Public Accounts" },
          { years: "Earlier", role: "Member, House of Representatives (Keffi/Karu/Kokona)" },
        ],
        pastRuns: [
          "2023: won the Senate seat on the SDP, beating APC national chairman Abdullahi Adamu.",
          "2026: rejoined the APC and won its primary over ex-IGP Mohammed Adamu.",
        ],
        record: [
          { kind: "note", text: "Has moved between the PDP, the APC, the SDP and back to the APC.", source: s("Wadada wins Nasarawa APC primary (Premium Times)", "https://www.premiumtimesng.com/?p=882029") },
        ],
        sources: [s("Ahmed Wadada (Wikipedia)", "https://en.wikipedia.org/wiki/Ahmed_Wadada")],
      },
      {
        name: "David Emmanuel Ombugadu", party: "PDP",
        who: "Former member of the House of Representatives; the PDP's candidate in 2019 and 2023.",
        age: 48, from: "Akwanga/Wamba/Nasarawa Eggon (born 10 January 1978)",
        offices: [{ years: "2011–2019", role: "Member, House of Representatives (Akwanga/Wamba/Nasarawa Eggon)" }],
        pastRuns: [
          "2019: PDP candidate; lost.",
          "2023: PDP candidate; the tribunal declared him winner, but the courts restored Governor Sule on appeal.",
        ],
        record: [
          { kind: "note", text: "In 2023 the election tribunal sacked Governor Sule in a split decision and declared Ombugadu the winner.", source: s("Things to know about Ombugadu (Daily Trust)", "https://dailytrust.com/things-to-know-about-pdp-candidate-declared-winner-in-nasarawa/") },
        ],
        sources: [s("David Ombugadu (Wikipedia)", "https://en.wikipedia.org/wiki/David_Ombugadu")],
      },
      { name: "Nuhu Angbazo", party: "ADC", who: "Retired major-general; his nomination was nullified by a court on 4 November 2026, pending a fresh primary." },
    ],
    sources: [
      s("Lawmakers, ex-police boss, army general line up (Premium Times)", "https://www.premiumtimesng.com/news/top-news/916299-2027-lawmakers-former-police-boss-army-general-line-up-for-nasarawa-governorship-race.html"),
      s("Court sacks Nasarawa ADC candidate (Legit)", "https://www.legit.ng/politics/1739554-just-court-sacks-adc-governorship-candidate-nasarawa/"),
    ],
  },
  {
    slug: "niger", state: "Niger", zone: "North Central",
    seat: "Governor Umaru Bago (APC) is seeking a second term.",
    candidates: [
      {
        name: "Umaru Bago", party: "APC", incumbent: true, runningMate: "Yakubu Garba",
        who: "Governor since 2023; former banker and member of the House of Representatives for Chanchaga (2011–2023).",
        age: 52, from: "Minna (born 22 February 1974)",
        education: "B.Sc. Political Science (Usmanu Danfodiyo University), plus postgraduate diplomas and master's degrees.",
        offices: [
          { years: "2023–now", role: "Governor of Niger State" },
          { years: "2011–2023", role: "Member, House of Representatives (Chanchaga)" },
        ],
        pastRuns: ["2023: won on the APC.", "2026: returned unopposed by the APC."],
        plan: "His \"New Niger\" agenda, centred on large-scale farming.",
        record: [
          { kind: "note", text: "Kept his deputy, Yakubu Garba, a former Niger State NLC chairman, as running mate.", source: s("Yakubu Garba (Wikipedia)", "https://en.wikipedia.org/wiki/Yakubu_Garba") },
        ],
        sources: [s("Mohammed Umar Bago (Wikipedia)", "https://en.wikipedia.org/wiki/Mohammed_Umar_Bago")],
      },
      {
        name: "Mohammed Mamman Nami", party: "PDP",
        who: "Former executive chairman of the Federal Inland Revenue Service (2019–2023).",
        offices: [{ years: "2019–2023", role: "Executive Chairman, Federal Inland Revenue Service" }],
        pastRuns: ["2026: substituted in as the PDP's candidate."],
        sources: [s("INEC lists Nami as Niger PDP candidate (Leadership)", "https://leadership.ng/?p=725889")],
      },
      { name: "Mohammed Kpautagi", party: "ADC", who: "Won the ADC primary in May 2026." },
    ],
    sources: [s("Bago secures APC ticket unopposed (Premium Times)", "https://www.premiumtimesng.com/regional/north-central/881787-niger-2027-governor-bago-secures-apc-ticket-unopposed.html")],
  },
  {
    slug: "plateau", state: "Plateau", zone: "North Central", onList: 17,
    seat: "Governor Caleb Mutfwang is seeking a second term, now on the APC after leaving the PDP in January 2026.",
    notes: ["The NDC's ticket is in court after a dispute over who the party nominated."],
    candidates: [
      {
        name: "Caleb Mutfwang", party: "APC", incumbent: true, runningMate: "Josephine Piyo",
        who: "Governor since 2023; lawyer and former chairman of Mangu LGA.",
        age: 61, from: "Born in Wusasa, Zaria (12 March 1965); from Mangu",
        education: "Law, University of Jos; Nigerian Law School.",
        offices: [
          { years: "2023–now", role: "Governor of Plateau State" },
          { years: "Earlier", role: "Chairman, Mangu Local Government" },
        ],
        pastRuns: ["2011: sought a House of Representatives seat (Mangu/Bokkos).", "2023: won the governorship on the PDP."],
        record: [
          { kind: "concern", text: "Repeated mass killings in Bokkos, Mangu and Riyom have continued during his term, including 23 killed in Kawel, Bokkos. He has vowed prosecutions.", source: s("Bokkos killings: perpetrators must face justice (Leadership)", "https://leadership.ng/bokkos-killings-perpetrators-must-face-justice-gov-mutfwang-igp/") },
          { kind: "note", text: "Sponsored a record number of Muslims to Hajj in 2023 and appointed Muslim aides, in a state with religious tensions.", source: s("Mutfwang trudging on (NAN)", "https://nannews.ng/gov-mutfwang-trudging-on-amidst-recurrent-distractions/") },
        ],
        sources: [s("Caleb Mutfwang (Wikipedia)", "https://en.wikipedia.org/wiki/Caleb_Mutfwang")],
      },
      {
        name: "Kefas Wungak Ropshik", party: "PDP",
        who: "Businessman, CEO of Kefiano Autos; came second to Mutfwang in the 2022 PDP primary.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: ["2022: second in the PDP governorship primary.", "2026: listed by INEC after a fight between PDP factions."],
        plan: "Arm and empower local vigilante groups; has pledged a single term.",
        record: [
          { kind: "note", text: "Called for organised vigilante groups as a response to rural attacks.", source: s("Kefas condemns Plateau killings (Leadership)", "https://leadership.ng/chief-kefas-condemned-plateau-killings-urges-vigilance-empowerment") },
        ],
        sources: [s("INEC lists Ropshik as Plateau PDP candidate (Legit)", "https://www.legit.ng/politics/1728591-breaking-inec-finally-lists-kefiano-plateau-pdp-governorship-candidate-2027-election/")],
      },
      { name: "John Sunday Sura", party: "ADC", runningMate: "Pwajok-Kele Chundung Bitrus", who: "Retired brigadier-general." },
    ],
    sources: [s("17 in Plateau race (AllAfrica)", "https://allafrica.com/stories/202610120320.html")],
  },

  /* ---------------- North East ---------------- */
  {
    slug: "adamawa", state: "Adamawa", zone: "North East",
    seat: "Governor Ahmadu Fintiri is term-limited; he left the PDP for the APC in 2026.",
    notes: ["The ADC replaced its primary winner, Engineer Umar Suleiman, with Modibbo Hammantukur Ribadu; the switch is disputed."],
    candidates: [
      {
        name: "Ahmed Tijjani Galadima", party: "APC",
        who: "Former Executive Secretary of the Petroleum Technology Development Fund (PTDF).",
        offices: [{ years: "Earlier", role: "Executive Secretary, Petroleum Technology Development Fund" }],
        pastRuns: ["2026: won the APC primary with 414,444 votes after three rivals stepped down for him."],
        record: [
          { kind: "note", text: "Seen as a strong contender because he has state and federal government backing, including Governor Fintiri, who joined the APC.", source: s("Six candidates eye Adamawa governorship (WithinNigeria)", "https://www.withinnigeria.com/2026/10/18/2027-six-candidates-eye-adamawa-governorship-amid-political-realignments/") },
          { kind: "note", text: "A rival APC aspirant, Abdulrahman Haske, disputed the primary and left to run on the APM.", source: s("Six candidates eye Adamawa governorship (WithinNigeria)", "https://www.withinnigeria.com/2026/10/18/2027-six-candidates-eye-adamawa-governorship-amid-political-realignments/") },
        ],
        sources: [s("APC uploads final governorship list (Legit)", "https://www.legit.ng/politics/1722078-apc-takes-final-decisions-crisis-rocking-guber-primaries-4-states/")],
      },
      {
        name: "Aishatu Dahiru Binani", party: "NDC",
        who: "Civil engineer and former senator; the APC's 2023 candidate, who came close to unseating Fintiri.",
        offices: [
          { years: "2019–2023", role: "Senator for Adamawa Central" },
          { years: "2011–2015", role: "Member, House of Representatives (Yola North/Yola South/Girei)" },
        ],
        pastRuns: ["2023: APC candidate; lost to Fintiri after a disputed, inconclusive count.", "2026: NDC candidate."],
        record: [
          { kind: "note", text: "In 2023 she won the APC ticket over Nuhu Ribadu and former governor Bindow, then ran Fintiri close.", source: s("How Fintiri's 'loss' rejigs Adamawa (Guardian)", "https://guardian.ng/?p=2852821") },
        ],
      },
      {
        name: "Modibbo Hammantukur Ribadu", party: "ADC", runningMate: "Kevin Iliya Aguwa",
        who: "Public finance administrator; pioneer director and CEO of the Nigerian Financial Intelligence Unit.",
        offices: [{ years: "Earlier", role: "Pioneer Director/CEO, Nigerian Financial Intelligence Unit" }],
        pastRuns: ["2026: named ADC candidate in place of the primary winner."],
        sources: [s("INEC final list; ADC replaces Adamawa candidate (Leadership)", "https://leadership.ng/?p=725843")],
      },
      {
        name: "Abdulrahman Bashir Haske", party: "APM",
        who: "Businessman in oil services, agriculture, IT and logistics (AA&R Investment Group), about 36.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: ["2026: lost the APC primary, disputed it, and moved to the APM."],
        plan: "A N300bn agriculture plan under his \"ADAMAWA First\" agenda.",
        sources: [s("35-year-old Haske declares, unveils N300bn agro plan (Guardian)", "https://guardian.ng/news/35-year-old-haske-declares-for-adamawa-governorship-unveils-n300bn-agro-plan/")],
      },
      { name: "Elisha Abbo", party: "LP", who: "Former senator for Adamawa North (2019–2023)." },
    ],
    sources: [s("Fintiri's exit sets stage for tight race (Premium Times)", "https://premiumtimesng.com/investigationspecial-reports/915944-2027-fintiris-exit-atiku-ribadus-interests-set-stage-for-tight-adamawa-governorship-race.html")],
  },
  {
    slug: "bauchi", state: "Bauchi", zone: "North East", onList: 19,
    seat: "Governor Bala Mohammed is term-limited; he left the PDP for the APM and backs Yakubu Adamu.",
    candidates: [
      {
        name: "Mohammed Abdullahi Abubakar", party: "APC",
        who: "Senior Advocate; governor of Bauchi 2015–2019, when he lost re-election to Bala Mohammed.",
        offices: [{ years: "2015–2019", role: "Governor of Bauchi State" }],
        pastRuns: [
          "2015: won the governorship on the APC.",
          "2019: lost re-election to Bala Mohammed (PDP).",
          "2026: won the APC primary with 57,517 votes, beating ex-Foreign Minister Yusuf Tuggar and five others.",
        ],
        record: [
          { kind: "note", text: "ThisDay reports that in 2023 his supporters backed Bala Mohammed against the APC's own candidate.", source: s("Peculiarities of Bauchi politics (ThisDay)", "https://www.thisdaylive.com/2026/06/30/peculiarities-of-bauchi-state-politics/") },
        ],
        sources: [s("Former governor clinches Bauchi APC ticket (Premium Times)", "https://www.premiumtimesng.com/news/top-news/882136-former-governor-clinches-bauchi-apc-ticket-defeats-ex-minister-others.html")],
      },
      {
        name: "Yakubu Adamu", party: "APM",
        who: "Former Bauchi Commissioner for Finance; Governor Bala Mohammed's chosen successor.",
        offices: [{ years: "Earlier", role: "Bauchi Commissioner for Finance" }],
        pastRuns: ["2026: the APM's candidate."],
        record: [
          { kind: "note", text: "No Bauchi governor has installed a chosen successor since 1999; Bala Mohammed is attempting it.", source: s("Bauchi 2027: power shift agitation (Newstimes)", "https://newstimes.com.ng/2026/06/bauchi-2027-power-shift-agitation-party-crises-define-governorship-race/") },
        ],
        sources: [s("Bauchi 2027: APC's path back to power (Blueprint)", "https://blueprint.ng/?p=849712")],
      },
      { name: "Halliru Dauda Jika", party: "ADC", who: "Former senator." },
      { name: "Usman Adamu Sufi", party: "PDP", who: "Julius Berger board member; candidate of the PDP faction backed by Nyesom Wike." },
      { name: "Ibrahim Kashim Mohammed", party: "NDC", who: "Former Secretary to the Bauchi State Government." },
    ],
    sources: [s("INEC lists 19 for Bauchi (Leadership)", "https://leadership.ng/?p=687249")],
  },
  {
    slug: "borno", state: "Borno", zone: "North East",
    seat: "Governor Babagana Zulum (APC) is term-limited and backs Mustapha Gubio.",
    notes: ["An ADC faction recognises Attom Magira instead of Babagana Buhari; the case is in court."],
    candidates: [
      {
        name: "Mustapha Gubio", party: "APC",
        who: "Engineer; Zulum's Commissioner for Works and Housing, and for Reconstruction, Rehabilitation and Resettlement.",
        offices: [{ years: "Until 2026", role: "Borno Commissioner for Works and Housing" }],
        pastRuns: ["2026: APC consensus candidate, affirmed unopposed with Vice President Shettima present."],
        plan: "Continue Zulum's development agenda.",
        record: [
          { kind: "note", text: "Zulum said he \"anointed\" Gubio; analysts said the move tested the Vice President's influence in Borno.", source: s("Zulum's Gubio endorsement reshapes succession (Premium Times)", "https://www.premiumtimesng.com/regional/nnorth-east/875931-borno-2027-zulums-gubio-endorsement-reshapes-apc-succession-raises-questions-over-shettimas-influence.html") },
        ],
        sources: [s("Shettima leads party to Borno primary (State House)", "https://statehouse.gov.ng/vp-shettima-leads-party-members-to-borno-apc-guber-primary-as-gubio-emerges-candidate/")],
      },
      { name: "Babagana Buhari", party: "ADC", runningMate: "Mamman Dauda", who: "Won the ADC primary with 71,867 votes; little known in Borno politics before, per BusinessDay." },
    ],
    sources: [s("Babagana Buhari clinches Borno ADC ticket (BusinessDay)", "https://businessday.ng/?p=1138223")],
  },
  {
    slug: "gombe", state: "Gombe", zone: "North East", onList: 16,
    seat: "Governor Inuwa Yahaya (APC) is term-limited.",
    notes: ["INEC left Isa Pantami off its 10 October list, then cleared him on 28–29 October after he petitioned."],
    candidates: [
      {
        name: "Jamilu Isyaku Gwamna", party: "APC",
        who: "Former managing director of Kano Electricity Distribution Company (KEDCO); Governor Yahaya's consensus pick.",
        offices: [{ years: "Earlier", role: "Managing Director, Kano Electricity Distribution Company" }],
        pastRuns: ["2018 and 2022: sought the PDP governorship ticket.", "2026: APC consensus candidate, then won the primary."],
        record: [
          { kind: "note", text: "Pantami called the APC consensus that produced Gwamna a \"coronation\" and left the party.", source: s("Court nullifies Pantami's ticket (Daily Trust)", "https://dailytrust.com/?p=1956866") },
        ],
        sources: [s("APC picks consensus candidates for Gombe (Premium Times)", "https://www.premiumtimesng.com/news/top-news/876703-apc-picks-consensus-candidates-for-2027-gombe-elections.html")],
      },
      {
        name: "Isa Ali Pantami", party: "PDP",
        who: "Professor and Islamic cleric; former Minister of Communications and Digital Economy under President Buhari.",
        offices: [{ years: "2019–2023", role: "Minister of Communications and Digital Economy" }],
        pastRuns: ["2026: left the APC after its consensus went to Gwamna; won a court-ordered PDP rerun primary."],
        record: [
          { kind: "note", text: "A Federal High Court voided his first PDP nomination on 24 September 2026; he won the rerun, was left off INEC's list, and was then cleared by INEC.", source: s("Pantami's bid: defection, court battles, INEC U-turn (Leadership)", "https://leadership.ng/pantamis-gombe-governorship-bid-defection-court-battles-inec-u-turn/") },
        ],
      },
      { name: "Bala Bello Tinka", party: "ADC", who: "The ADC's nominee." },
      { name: "Babayo Ardo Kumo", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [s("INEC lists 16 for Gombe (Premium Times)", "https://premiumtimesng.com/regional/nnorth-east/916020-inec-lists-16-candidates-for-gombe-governorship-race-omits-pdps-pantami.html")],
  },
  {
    slug: "taraba", state: "Taraba", zone: "North East", onList: 19,
    seat: "Governor Agbu Kefas is seeking a second term, now on the APC after leaving the PDP.",
    candidates: [
      {
        name: "Agbu Kefas", party: "APC", incumbent: true,
        who: "Governor since 2023; retired army lieutenant-colonel after 21 years' service; former Taraba PDP chairman.",
        age: 56, from: "Wukari (born 12 November 1970)",
        offices: [
          { years: "2023–now", role: "Governor of Taraba State" },
          { years: "2020–2022", role: "Taraba State chairman of the PDP (party office)" },
        ],
        pastRuns: ["2023: won on the PDP, beating Bwacha.", "2026: won the APC primary after defecting."],
        record: [
          { kind: "note", text: "Younger brother of the late Air Commodore Ibrahim Kefas, a former military governor of Cross River.", source: s("Col Kefas: a rising star (Leadership)", "https://leadership.ng/?p=112255") },
        ],
        sources: [s("Agbu Kefas (Wikipedia)", "https://en.wikipedia.org/wiki/Agbu_Kefas")],
      },
      {
        name: "Emmanuel Bwacha", party: "PDP",
        who: "Lawyer and former senator for Taraba South (2011–2023); the APC's 2023 candidate. A rematch with Kefas.",
        education: "LLB.",
        offices: [{ years: "2011–2023", role: "Senator for Taraba South (Deputy Majority Leader in the 9th Senate)" }],
        pastRuns: ["2023: APC candidate; lost to Kefas.", "2026: returned to the PDP as its candidate."],
        sources: [s("Emmanuel Bwacha (Wikipedia)", "https://en.wikipedia.org/wiki/Emmanuel_Bwacha")],
      },
      { name: "Abubakar Umar Tutare", party: "ADC", runningMate: "Kwetishe Haruna Kwenyan", who: "Former senator." },
    ],
    sources: [s("Can Bwacha, Tutare dislodge Kefas? (ThisDay)", "https://www.thisdaylive.com/2026/11/07/taraba-2027-can-bwacha-tutare-others-dislodge-kefas/")],
  },
  {
    slug: "yobe", state: "Yobe", zone: "North East",
    seat: "Governor Mai Mala Buni (APC) is term-limited and backs Baba Mallam Wali.",
    candidates: [
      {
        name: "Baba Mallam Wali", party: "APC", runningMate: "Saleh Samanja",
        who: "Career civil servant; Secretary to the Yobe State Government for 13 years under Governors Geidam and Buni.",
        from: "Nguru LGA, Yobe North",
        offices: [
          { years: "c. 2013–2026", role: "Secretary to the Yobe State Government" },
          { years: "Earlier", role: "Permanent Secretary, Governor's Office" },
        ],
        pastRuns: ["2026: won the APC primary with 236,711 votes; next best had 9,748."],
        record: [
          { kind: "note", text: "Yobe South senator Ibrahim Bomai rejected his adoption as the decision of one man, not party stakeholders.", source: s("Yobe senator rejects candidate adopted by Buni, Gaidam (Premium Times)", "https://www.premiumtimesng.com/news/top-news/876140-yobe-senator-rejects-governorship-candidate-adopted-by-governor-buni-gaidam.html") },
          { kind: "note", text: "Has pledged not to \"betray\" Governor Buni and Minister Ibrahim Geidam if elected.", source: s("I won't betray Buni, Geidam (Daily Trust)", "https://dailytrust.com/?p=1942441") },
        ],
        sources: [s("Wali emerges APC candidate (Daily Trust)", "https://dailytrust.com/wali-emerges-apc-govship-candidate-in-yobe/")],
      },
      { name: "Kassim Gana Geidam", party: "ADC", runningMate: "Kori Lawan Mohammed", who: "Former INEC official; the ADC's consensus pick." },
    ],
    sources: [s("Yobe ADC picks former INEC commissioner (Leadership)", "https://leadership.ng/yobe-2027-adc-picks-former-inec-commissioner-as-govship-candidate/")],
  },

  /* ---------------- North West ---------------- */
  {
    slug: "jigawa", state: "Jigawa", zone: "North West", onList: 12,
    seat: "Governor Umar Namadi (APC) is seeking a second term.",
    candidates: [
      {
        name: "Umar Namadi", party: "APC", incumbent: true, runningMate: "Aminu Usman",
        who: "Governor since 2023; chartered accountant, deputy governor 2019–2023 and finance commissioner 2015–2019.",
        age: 63, from: "Kafin Hausa (born 7 April 1963)",
        education: "B.Sc. Accounting, Bayero University Kano (1987); chartered accountant.",
        offices: [
          { years: "2023–now", role: "Governor of Jigawa State" },
          { years: "2019–2023", role: "Deputy Governor of Jigawa State" },
          { years: "2015–2019", role: "Jigawa Commissioner for Finance and Economic Planning" },
        ],
        pastRuns: ["2023: won by a 24-point margin over the PDP's Mustapha Sule Lamido.", "2026: APC consensus candidate."],
        record: [
          { kind: "strength", text: "As finance commissioner he is credited with austerity measures that cut the cost of governance and state borrowing.", source: s("New Jigawa governor profile (AllAfrica)", "https://allafrica.com/stories/202305310532.html") },
        ],
        sources: [s("Umar Namadi (Wikipedia)", "https://en.wikipedia.org/wiki/Umar_Namadi")],
      },
      {
        name: "Mustapha Sule Lamido", party: "PDP",
        who: "Businessman; son of former governor Sule Lamido. The PDP's 2023 candidate.",
        offices: [{ years: "—", role: "Has not held elected office" }],
        pastRuns: ["2023: PDP candidate; lost to Namadi by about 24 points.", "2026: PDP consensus candidate."],
        sources: [s("Lamido's son is PDP consensus candidate (Leadership)", "https://leadership.ng/lamidos-son-mustapha-emerges-pdp-consensus-candidate-for-jigawa-2027/")],
      },
      {
        name: "Sabo Mohammed Nakudu", party: "ADC",
        who: "Former senator for Jigawa South-West and former member of the House of Representatives; left the APC.",
        offices: [
          { years: "2015–2023", role: "Senator for Jigawa South-West" },
          { years: "2007–2015", role: "Member, House of Representatives (Buji/Birnin Kudu)" },
        ],
        pastRuns: ["2022: sought the APC governorship ticket.", "2026: ADC candidate."],
        record: [
          { kind: "note", text: "Disputes a change of running mate on INEC's list.", source: s("Jigawa ADC candidate fumes over running-mate replacement (AllAfrica)", "https://allafrica.com/stories/202610130251.html") },
        ],
      },
      { name: "Aminu Sani Dutse", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [s("2023 Jigawa governorship election (Wikipedia)", "https://en.wikipedia.org/wiki/2023_Jigawa_State_gubernatorial_election")],
  },
  {
    slug: "kaduna", state: "Kaduna", zone: "North West", onList: 18,
    seat: "Governor Uba Sani (APC) is seeking a second term, in a rematch with Isa Ashiru.",
    candidates: [
      {
        name: "Uba Sani", party: "APC", incumbent: true, runningMate: "Jerry Adams",
        who: "Governor since 2023; engineer and former senator for Kaduna Central.",
        age: 55, from: "Zaria (born 31 December 1970)",
        offices: [
          { years: "2023–now", role: "Governor of Kaduna State" },
          { years: "2019–2023", role: "Senator for Kaduna Central" },
        ],
        pastRuns: ["2023: won with 730,002 votes to Ashiru's 719,196; the Appeal Court upheld his win."],
        record: [
          { kind: "note", text: "Picked Jerry Adams, a Christian from Southern Kaduna and head of the state revenue service, as running mate.", source: s("Uba Sani's Christian running mate choice (Legit)", "https://www.legit.ng/politics/1722460-kaduna-2027-impact-uba-sanis-christian-running-mate-choice-analyst-explains/") },
          { kind: "concern", text: "Insecurity and a fallout with his predecessor, Nasir El-Rufai, now in the ADC, shape the race.", source: s("Kaduna 2027: Uba Sani, Ashiru, La'ah (Premium Times)", "https://www.premiumtimesng.com/news/top-news/901854-kaduna-2027-uba-sani-ashiru-laah-in-new-political-battles.html") },
        ],
        sources: [s("Uba Sani (Wikipedia)", "https://en.wikipedia.org/wiki/Uba_Sani")],
      },
      {
        name: "Isa Ashiru Kudan", party: "ADC", runningMate: "Irmiya Kantiok",
        who: "Former member of the House of Representatives; the PDP's candidate in 2019 and 2023.",
        offices: [{ years: "Earlier", role: "Member, House of Representatives (Kudan/Makarfi)" }],
        pastRuns: [
          "2019: PDP candidate; lost to El-Rufai.",
          "2023: PDP candidate; lost to Uba Sani by about 11,000 votes and lost his petition on appeal.",
          "2026: won the ADC primary.",
        ],
        plan: "Address poverty, hunger and insecurity; restore faith in democratic institutions.",
        sources: [s("Ashiru wins ADC ticket (Channels)", "https://www.channelstv.com/2026/05/27/isah-ashiru-wins-adc-governorship-ticket-in-kaduna/")],
      },
      { name: "Danjuma La'ah", party: "NDC", who: "Former senator." },
      { name: "Bawa Usman", party: "PDP", who: "The PDP's nominee." },
    ],
    sources: [s("Gov Sani faces 17 challengers (Gazette)", "https://gazettengr.com/?p=498277")],
  },
  {
    slug: "kano", state: "Kano", zone: "North West", onList: 17,
    seat: "Governor Abba Kabir Yusuf is seeking a second term, now on the APC; he won in 2023 on the NNPP.",
    notes: ["INEC's final list left out the NDC's Aminu Abdussalam Gwarzo, the deputy governor backed by Kwankwaso; the NDC says he remains its candidate and press coverage still treats him as a main contender."],
    candidates: [
      {
        name: "Abba Kabir Yusuf", party: "APC", incumbent: true, runningMate: "Murtala Sule Garo",
        who: "Governor since 2023, known as Abba Gida-Gida; engineer and long-time protégé and in-law of Rabiu Kwankwaso.",
        age: 63, from: "Born 5 January 1963",
        offices: [{ years: "2023–now", role: "Governor of Kano State" }],
        pastRuns: [
          "2019: PDP candidate; lost to Abdullahi Ganduje.",
          "2023: won on the NNPP; the Supreme Court upheld his election.",
          "2026: joined the APC in January and became its consensus candidate.",
        ],
        record: [
          { kind: "note", text: "Defected to the APC on 26 January 2026 with 31 lawmakers and 44 LG chairmen, breaking with Kwankwaso; Ganduje and Barau Jibrin endorsed him.", source: s("Yusuf, 31 lawmakers, 44 LG chairs join APC (Arise)", "https://www.arise.tv/2027-yusuf-31-lawmakers-44-lg-chairs-join-apc-ganduje-barau-endorse-kano-governor-as-sole-candidate") },
          { kind: "note", text: "Kwankwaso's camp called the defection a betrayal of the voters who elected him on the NNPP.", source: s("Kano goes back to APC (Channels)", "https://www.channelstv.com/2026/01/29/kano-goes-back-to-apc/") },
        ],
      },
      {
        name: "Ibrahim Ali Amin", party: "ADC", runningMate: "Shehu Abdulkadir Bari",
        who: "Grassroots politician known as Al'amin Little, 62; associated with Atiku Abubakar's camp in the ADC.",
        age: 62,
        pastRuns: ["2026: won a contested ADC primary."],
        sources: [s("Yusuf, Gwarzo, Little in three-way showdown (ThisDay)", "https://www.thisdaylive.com/2026/10/31/battle-for-kano-govt-house-yusuf-gwarzo-little-in-three-way-showdown/")],
      },
      { name: "Mohammed Sani Abacha", party: "PDP", who: "Son of the late head of state Sani Abacha." },
    ],
    sources: [s("Governor Yusuf to face 16 challengers (Premium Times)", "https://premiumtimesng.com/news/top-news/916132-full-list-governor-yusuf-to-face-16-challengers-as-exclusion-of-main-rival-stuns-kano.html"), DROPPED],
  },
  {
    slug: "katsina", state: "Katsina", zone: "North West", onList: 12,
    seat: "Governor Dikko Radda (APC) is seeking a second term.",
    notes: ["A rival ADC faction named Salisu Lawal Uli and rejects INEC's listing of Babba Kaita."],
    candidates: [
      {
        name: "Dikko Umaru Radda", party: "APC", incumbent: true, runningMate: "Faruk Lawal Jobe",
        who: "Governor since 2023; economist with a PhD, former director-general of SMEDAN and former LG chairman.",
        age: 57, from: "Radda, Charanchi LGA (born 10 September 1969)",
        education: "PhD; former lecturer at ABU and Kaduna Polytechnic.",
        offices: [
          { years: "2023–now", role: "Governor of Katsina State" },
          { years: "Earlier", role: "Director-General, Small and Medium Enterprises Development Agency (SMEDAN)" },
          { years: "2003–2008", role: "Chairman, Charanchi Local Government" },
        ],
        pastRuns: ["2023: won on the APC.", "2026: APC consensus candidate."],
        plan: "Community-based security against banditry, rural roads and agriculture.",
        record: [
          { kind: "concern", text: "Banditry, kidnapping and rural violence continue in Katsina; supporters credit him with heavy spending on security equipment, critics call it costly.", source: s("Radda at 57 (Guardian opinion)", "https://guardian.ng/?p=2915407") },
          { kind: "note", text: "His older brother was killed by bandits.", source: s("Dikko Radda on my radar (Leadership)", "https://leadership.ng/?p=71518") },
        ],
        sources: [s("Dikko Umar Radda (Wikipedia)", "https://en.wikipedia.org/wiki/Dikko_Umaru_Radda")],
      },
      {
        name: "Ahmad Babba Kaita", party: "ADC", runningMate: "Aminu Yar'adua Ahmed",
        who: "Former senator for Katsina North and former member of the House of Representatives, 58.",
        age: 58,
        offices: [
          { years: "2019–2023", role: "Senator for Katsina North" },
          { years: "Earlier", role: "Member, House of Representatives" },
        ],
        pastRuns: ["2026: won the ADC primary; a rival faction disputes it."],
        sources: [s("Katsina ADC rival factions present two candidates (Daily Trust)", "https://dailytrust.com/katsina-adc-rival-factions-present-2-govship-candidates/")],
      },
      { name: "Garba Yakubu Lado-Danmarke", party: "PDP", who: "Former senator." },
      { name: "Ilu-Barde Aliyu", party: "NDC", who: "The NDC's nominee, 44." },
    ],
    sources: [s("Katsina 2027 three-way contest (Daily Trust)", "https://dailytrust.com/?p=1951719")],
  },
  {
    slug: "kebbi", state: "Kebbi", zone: "North West",
    seat: "Governor Nasir Idris (APC) is seeking a second term.",
    candidates: [
      {
        name: "Nasir Idris", party: "APC", incumbent: true,
        who: "Governor since 2023; teacher and trade unionist, former national president of the Nigeria Union of Teachers.",
        age: 61, from: "Birnin Kebbi (born 6 August 1965)",
        offices: [
          { years: "2023–now", role: "Governor of Kebbi State" },
          { years: "2018–2022", role: "National President, NUT; Deputy President, NLC (union offices)" },
        ],
        pastRuns: ["2023: won on the APC.", "2026: APC consensus candidate."],
        record: [
          { kind: "note", text: "Malami's camp and the governor's office have traded accusations over insecurity, corruption and governance.", source: s("Malami, Idris trade accusations (The Nigeria Lawyer)", "https://thenigerialawyer.com/kebbi-2027-battle-heats-up-malami-governor-idris-trade-accusations-over-insecurity-corruption-and-governance/") },
        ],
        sources: [s("Nasir Idris (Wikipedia)", "https://en.wikipedia.org/wiki/Nasir_Idris")],
      },
      {
        name: "Abubakar Malami", party: "ADC", runningMate: "Zagi Musa Mohammed",
        who: "Senior Advocate; Attorney-General of the Federation under President Buhari (2015–2023).",
        offices: [{ years: "2015–2023", role: "Attorney-General of the Federation and Minister of Justice" }],
        pastRuns: ["2026: left the APC and won the ADC nomination."],
        record: [
          { kind: "concern", text: "The EFCC arrested him on 8 December 2025 over alleged money laundering and abuse of office between 2015 and 2025. He denies the allegations and has not been convicted.", source: s("EFCC trial throws Malami's ambition into uncertainty (National Daily)", "https://nationaldailyng.com/efcc-trial-throws-malamis-2027-kebbi-governorship-ambition-into-uncertainty") },
          { kind: "note", text: "His younger brother, Almustapha Malami, has endorsed Governor Idris.", source: s("Malami's brother endorses Kebbi governor (Leadership)", "https://leadership.ng/?p=513083") },
        ],
        sources: [s("Ex-AGF Malami nominated Kebbi ADC candidate (Premium Times)", "https://www.premiumtimesng.com/regional/nwest/882547-2027-ex-agf-malami-nominated-kebbi-adc-governorship-candidate.html")],
      },
      { name: "Umar Besse", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [s("Malami's bid sparks row with Governor Idris (Premium Times)", "https://www.premiumtimesng.com/?p=879378")],
  },
  {
    slug: "sokoto", state: "Sokoto", zone: "North West", onList: 19,
    seat: "Governor Ahmed Aliyu (APC) is seeking a second term.",
    candidates: [
      {
        name: "Ahmed Aliyu", party: "APC", incumbent: true, runningMate: "Idris Muhammad Gobir",
        who: "Governor since 2023; accountant, deputy governor 2015–2018, and protégé of Senator Aliyu Wamakko.",
        age: 56, from: "Tudun Wada, Sokoto (born 1 January 1970)",
        offices: [
          { years: "2023–now", role: "Governor of Sokoto State" },
          { years: "Earlier", role: "Executive Secretary, Police Trust Fund" },
          { years: "2015–2018", role: "Deputy Governor of Sokoto State (resigned)" },
          { years: "Earlier", role: "Commissioner under Governor Wamakko" },
        ],
        pastRuns: ["2019: APC candidate; narrowly lost to Aminu Tambuwal.", "2023: won on the APC."],
        record: [
          { kind: "strength", text: "Supporters say his government has not borrowed from commercial banks. This is a claim in an opinion piece.", source: s("56 cheers for Governor Aliyu (Guardian opinion)", "https://guardian.ng/?p=2757465") },
          { kind: "concern", text: "Tribune reports many pundits rate his performance below expectations.", source: s("Sokoto 2027 front-runners (Tribune)", "https://tribuneonlineng.com/sokoto-2027-frontrunners-for-state-governors-office/amp") },
        ],
        sources: [s("Ahmad Aliyu (Wikipedia)", "https://en.wikipedia.org/wiki/Ahmad_Aliyu")],
      },
      {
        name: "Manir Muhammad Dan'iya", party: "ADC", runningMate: "Bello Isah Ambarura",
        who: "Deputy governor 2018–2023 under Aminu Tambuwal, succeeding Aliyu in that post.",
        offices: [{ years: "2018–2023", role: "Deputy Governor of Sokoto State" }],
        pastRuns: ["2026: won the ADC primary."],
        sources: [s("Dan-Iya clinches ADC ticket (Daily Trust)", "https://dailytrust.com/dan-iya-clinches-adc-governorship-ticket-in-sokoto/")],
      },
      { name: "Abdullah Sokoto Abubakar", party: "PDP", who: "The PDP's nominee." },
    ],
    sources: [s("Aliyu's second-term ticket and Sokoto's soul (Guardian)", "https://guardian.ng/politics/2027-ahmed-aliyus-second-term-ticket-and-the-battle-for-sokotos-political-soul/")],
  },
  {
    slug: "zamfara", state: "Zamfara", zone: "North West",
    seat: "Governor Dauda Lawal is seeking a second term, now on the APC after leaving the PDP in 2026.",
    candidates: [
      {
        name: "Dauda Lawal", party: "APC", incumbent: true, runningMate: "Mani Mallam Mummuni",
        who: "Governor since 2023; former First Bank executive director who unseated Governor Bello Matawalle.",
        age: 61, from: "Gusau (born 2 September 1965)",
        offices: [
          { years: "2023–now", role: "Governor of Zamfara State" },
          { years: "2012–2018", role: "Executive Director, Public Sector North, First Bank (private sector)" },
        ],
        pastRuns: [
          "2018: lost the APC governorship primary.",
          "2023: won on the PDP, 377,726 to Matawalle's 311,976.",
          "2026: joined the APC and became its consensus candidate.",
        ],
        record: [
          { kind: "strength", text: "Says he has not borrowed \"a single kobo\" from any financial institution since taking office. This is his own claim.", source: s("Governor Dauda Lawal (ThisDay)", "https://www.thisdaylive.com/2025/09/12/governor-dauda-lawal-a-new-standard-in-leadership") },
          { kind: "note", text: "Governs a state hit by almost a decade of banditry; distributed 140 operational vehicles to security agencies.", source: s("Governor of the Year 2025 (Leadership)", "https://leadership.ng/?p=485438") },
        ],
        sources: [s("Dauda Lawal (Wikipedia)", "https://en.wikipedia.org/wiki/Dauda_Lawal")],
      },
      {
        name: "Kabiru Marafa", party: "NDC", runningMate: "Lawal Husaini Dan-Isah",
        who: "Former senator; led Tinubu's 2023 campaign in Zamfara, then moved from the APC to the ADC to the NDC in 2026.",
        age: 66,
        offices: [{ years: "2011–2019", role: "Senator for Zamfara Central" }],
        pastRuns: ["2019: his APC governorship primary fight with Abdulaziz Yari ended with the courts voiding all APC candidates in Zamfara.", "2026: NDC candidate."],
        sources: [s("Marafa clinches NDC ticket (Channels)", "https://www.channelstv.com/2026/05/29/senator-marafa-clinches-ndc-governorship-ticket-in-zamfara/")],
      },
      { name: "Bilyaminu Yusuf Shinkafi", party: "ADC", runningMate: "Muhammad Abdulmuddalib Auwal", who: "The ADC's nominee." },
    ],
    sources: [s("Zamfara 2027: opposition parties hopeful (Premium Times)", "https://www.premiumtimesng.com/features-and-interviews/882662-zamfara-2027-despite-daunting-odds-opposition-parties-hopeful.html")],
  },

  /* ---------------- South East ---------------- */
  {
    slug: "abia", state: "Abia", zone: "South East", onList: 15,
    seat: "Governor Alex Otti (LP) is seeking a second term. No Abia governor has ever lost a re-election bid.",
    candidates: [
      {
        name: "Alex Otti", party: "LP", incumbent: true, runningMate: "Ikechukwu Emetu",
        who: "Governor since 2023; economist and former Group Managing Director of Diamond Bank.",
        age: 61, from: "Isiala Ngwa South LGA (born 18 February 1965)",
        education: "B.Sc. Economics, First Class (University of Port Harcourt, 1988); MBA (University of Lagos, 1994).",
        offices: [
          { years: "2023–now", role: "Governor of Abia State" },
          { years: "2011–2014", role: "Group Managing Director, Diamond Bank (private sector)" },
        ],
        pastRuns: [
          "2015: APGA candidate for governor; lost.",
          "2019: APGA candidate for governor; lost.",
          "2023: won on the Labour Party.",
        ],
        plan: "Continue road building, prompt salaries and pensions, and debt reduction.",
        record: [
          { kind: "strength", text: "Says 414 road projects (864 km) were completed in three years and state debt fell from N191bn in 2023 to about N60bn by end-2025. These are his government's figures.", source: s("Otti: 414 road projects completed (Gazette)", "https://gazettengr.com/my-administration-completed-414-abia-road-projects-in-three-years-gov-otti/") },
          { kind: "strength", text: "Salaries and pensions are now paid on or before the 28th of each month, after years of arrears.", source: s("Why Otti's re-election bid may be hard to stop (Vanguard)", "https://www.vanguardngr.com/?p=2818043") },
          { kind: "concern", text: "The NBS put Abia's unemployment rate at 18.7% in 2023, and some workers say they earn less than the new minimum wage.", source: s("Abia 2027: 14 men, one woman (ThisDay)", "https://www.thisdaylive.com/2026/11/14/abia-202714-men-one-woman-one-government-house/") },
        ],
        sources: [s("Meet the Governor (Abia State Government)", "https://abiastate.gov.ng/?p=425")],
      },
      {
        name: "Eric Opah", party: "APC",
        who: "Businessman; founder of Fortune Global Shipping and Logistics.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: ["2026: won the APC primary with 126,977 votes, beating former minister Henry Ikoh (5,905)."],
        plan: "Industrialisation and job creation.",
        record: [
          { kind: "note", text: "Some Abia APC groups rejected his win as an imposition and claimed Ikoh had won; the state party says those claims are unfounded.", source: s("Abia APC defends Opah's emergence (Legit)", "https://www.legit.ng/politics/1715818-27-election-abia-apc-defends-eric-opahs-emergence-guber-candidate/") },
          { kind: "note", text: "A founding APC member says Opah previously praised Governor Otti's administration.", source: s("Opah's choice unsettles founding member (Guardian)", "https://guardian.ng/politics/eric-opahs-choice-as-abia-apc-guber-candidate-unsettles-founding-member/") },
        ],
        sources: [s("Businessman clinches Abia APC ticket (Premium Times)", "https://www.premiumtimesng.com/news/top-news/881856-2027-businessman-clinches-abia-apc-governorship-ticket.html")],
      },
      {
        name: "Kelechi Anosike", party: "PDP",
        who: "Lawyer, businessman and academic with a PhD in property law; a PDP member since 2005.",
        education: "PhD, Property Law.",
        offices: [{ years: "—", role: "Has not held elected office" }],
        pastRuns: ["2026: the PDP's candidate."],
        plan: "A \"people-centred\" reform of governance.",
        record: [
          { kind: "note", text: "Says he has served on PDP committees since 2005 and is not a political newcomer.", source: s("Anosike seeks to redefine governance (ThisDay)", "https://www.thisdaylive.com/2026/06/12/2027-anosike-seeks-to-redefine-governance-in-abia/") },
        ],
      },
      { name: "Kalu Kalu Agu", party: "ADC", runningMate: "Alozie Ogadinma Darlington", who: "The ADC's nominee." },
      { name: "Ndubuisi Iroetugo Ogah", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [s("Abia 2027: 14 men, one woman (ThisDay)", "https://www.thisdaylive.com/2026/11/14/abia-202714-men-one-woman-one-government-house/")],
  },
  {
    slug: "ebonyi", state: "Ebonyi", zone: "South East", onList: 12,
    seat: "Governor Francis Nwifuru (APC) is seeking a second term.",
    notes: ["Reports differ on the ADC's candidate: the party's national list named Ukpai Mba Udeh, while a state consensus named Oriji Tobias Nnabuike."],
    candidates: [
      {
        name: "Francis Nwifuru", party: "APC", incumbent: true, runningMate: "Patricia Obila",
        who: "Governor since 2023; Speaker of the Ebonyi Assembly 2015–2023 and an ally of former governor Dave Umahi.",
        age: 51, from: "Oferekpe Agbaja, Izzi LGA (born 25 February 1975)",
        offices: [
          { years: "2023–now", role: "Governor of Ebonyi State" },
          { years: "2015–2023", role: "Speaker, Ebonyi State House of Assembly" },
          { years: "2011–2023", role: "Member, Ebonyi Assembly (Izzi West)" },
        ],
        pastRuns: ["2023: won with 199,131 votes to Odii's 80,191."],
        record: [
          { kind: "concern", text: "In 2022 his Assembly removed the deputy speaker and declared three seats vacant after members refused to defect with Umahi; a Federal High Court then sacked him and 15 others for defecting with Umahi; he stayed in office as Speaker.", source: s("Parliament Spotlight: Nwifuru (Order Paper)", "https://orderpaper.ng/?p=3412") },
          { kind: "note", text: "Works Minister Dave Umahi says he will ask the PDP candidate to step down for Nwifuru; Odii's camp refuses.", source: s("Odii vows never to step down (Premium Times)", "https://premiumtimesng.com/news/top-news/915158-2027-ebonyi-pdp-governorship-candidate-vows-never-to-step-down-for-gov-nwifuru.html") },
        ],
        sources: [s("Francis Nwifuru (Wikipedia)", "https://en.wikipedia.org/wiki/Francis_Nwifuru")],
      },
      {
        name: "Ifeanyi Odii", party: "PDP",
        who: "Businessman; founder and chairman of Orient Global Group. Runner-up in 2023.",
        from: "Onicha LGA",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: ["2023: PDP candidate; second with 80,191 votes."],
        record: [
          { kind: "note", text: "Accuses Nwifuru's government of deepening poverty. That is an opponent's claim.", source: s("Nwifuru impoverished Ebonyi people, says Odii (Sahara Reporters)", "https://saharareporters.com/2026/08/27/governor-nwifuru-impoverished-ebonyi-people-has-no-achievements-show-pdp-candidate") },
        ],
      },
      { name: "Oriji Tobias Nnabuike", party: "ADC", who: "Named by consensus in the Ebonyi ADC; see the note above." },
      { name: "Boniface Nwofe", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [s("INEC clears 12 governorship candidates in Ebonyi (Blueprint)", "https://blueprint.ng/?p=852497"), INEC_EC9],
  },
  {
    slug: "enugu", state: "Enugu", zone: "South East", onList: 15,
    seat: "Governor Peter Mbah is seeking a second term, now on the APC after leaving the PDP in October 2025.",
    notes: ["The NDC is split; a faction named Prof. James Ene-Nwannaji in a parallel primary."],
    candidates: [
      {
        name: "Peter Mbah", party: "APC", incumbent: true, runningMate: "Ifeanyi Ossai",
        who: "Governor since 2023; maritime lawyer and founder of Pinnacle Oil and Gas.",
        age: 54, from: "Owo, Nkanu East LGA (born 17 March 1972)",
        education: "LLB (University of East London); lawyer and financial analyst.",
        offices: [
          { years: "2023–now", role: "Governor of Enugu State" },
          { years: "2003–2007", role: "Chief of Staff, then Commissioner for Finance, under Governor Chimaroke Nnamani" },
        ],
        pastRuns: ["2023: won on the PDP; the Supreme Court upheld his election."],
        record: [
          { kind: "strength", text: "Promised pipe-borne water in Enugu within 180 days; water is now flowing, per reporting.", source: s("Mbah: still a disruptive innovator (ThisDay)", "https://thisdaylive.com/index.php/2024/03/19/gov-peter-mbah-still-a-disruptive-innovator-at-52") },
          { kind: "note", text: "NYSC said in 2023 that it had not issued his discharge certificate. A Federal High Court ruled the certificate genuine and awarded him N5m against NYSC; the tribunal and Supreme Court dismissed the forgery claim.", source: s("Court affirms authenticity of Mbah's certificate (TheCable)", "https://www.thecable.ng/just-in-court-affirms-authenticity-of-mbahs-nysc-certificate/") },
          { kind: "concern", text: "In October 2026 the ADC candidate petitioned the police asking for a fresh investigation of the certificate. This is an allegation.", source: s("ADC hopeful petitions IGP over Mbah's certificate (Guardian)", "https://guardian.ng/?p=2950596") },
        ],
        sources: [s("Peter Mbah (Wikipedia)", "https://en.wikipedia.org/wiki/Peter_Mbah")],
      },
      {
        name: "Uche Nnaji", party: "PDP",
        who: "Former Minister of Innovation, Science and Technology; resigned in 2025 amid a certificate-forgery scandal.",
        offices: [{ years: "2023–2025", role: "Minister of Innovation, Science and Technology" }],
        pastRuns: ["Moved from the APC to the PDP in 2026 to run for governor."],
        record: [
          { kind: "concern", text: "The University of Nigeria, Nsukka disowned the degree he presented, and NYSC said it had no record of his certificate. He resigned as minister.", source: s("Nnaji in certificates forgery scandal (ThisDay)", "https://www.thisdaylive.com/2025/10/06/science-minister-uche-nnaji-in-messy-certificates-forgery-scandal") },
          { kind: "concern", text: "ICPC is prosecuting him; in October 2026 an ICPC witness told the court NYSC and UNN had disowned his certificates. The trial is ongoing and he has not been convicted.", source: s("ICPC witness tells court (ThisDay)", "https://www.thisdaylive.com/2026/10/28/nysc-unn-disowned-ex-minister-uche-nnajis-certificates-icpc-witness-tells-court/") },
          { kind: "note", text: "Nnaji accuses Governor Mbah of sponsoring the allegations; the Enugu government denies it.", source: s("Carry your cross, Enugu govt tells Nnaji (Premium Times)", "https://www.premiumtimesng.com/regional/ssouth-east/826396-forgery-scandal-carry-your-cross-enugu-govt-tells-minister-uche-nnaji.html") },
        ],
        sources: [s("Nnaji emerges PDP candidate (Guardian)", "https://guardian.ng/?p=2846882")],
      },
      {
        name: "Ocho Obodoeze", party: "ADC", runningMate: "Eze Arinze Christopher",
        who: "Relatively new to politics; the ADC says his name is on INEC's portal.",
        offices: [{ years: "—", role: "Has not held public office" }],
        sources: [s("ADC affirms Obodoeze (Sahara Reporters)", "https://saharareporters.com/2026/08/18/2027-adc-affirms-obodoeze-enugu-governorship-candidate-names-uploaded-inec-portal")],
      },
    ],
    sources: [s("Gov Mbah, 14 others set for Enugu race (Gazette)", "https://gazettengr.com/?p=498422")],
  },

  /* ---------------- South South ---------------- */
  {
    slug: "akwa-ibom", state: "Akwa Ibom", zone: "South South",
    seat: "Governor Umo Eno is seeking a second term, now on the APC after leaving the PDP in June 2025.",
    candidates: [
      {
        name: "Umo Eno", party: "APC", incumbent: true, runningMate: "Akon Eyakenyi",
        who: "Governor since 2023; a pastor and businessman, elected on the PDP.",
        age: 62, from: "Ikot Ekpene Udo, Nsit Ubium LGA (born 24 April 1964)",
        education: "University of Uyo; INEC lists FSLC, WASC and a B.Sc.",
        offices: [
          { years: "2023–now", role: "Governor of Akwa Ibom State" },
          { years: "2021–2022", role: "Akwa Ibom Commissioner for Lands and Water Resources" },
        ],
        pastRuns: [
          "2023: won the governorship on the PDP.",
          "2026: won the APC primary with 392,653 votes.",
        ],
        plan: "Review and \"reload\" his ARISE Agenda (Agriculture, Rural development, Infrastructure, Security, Education); finish projects in all 31 LGAs.",
        record: [
          { kind: "note", text: "Left the PDP for the APC on 6 June 2025, saying the state should align with the federal government. Most of the state's political establishment moved with him.", source: s("Why I dumped PDP for APC (Legit)", "https://www.legit.ng/politics/1658645-why-i-dumped-pdp-apc-akwa-ibom-governor-eno-explains") },
          { kind: "note", text: "Founder of All Nations Christian Ministry International; the first clergyman to govern the state.", source: s("Umo Eno (Wikiwand)", "https://www.wikiwand.com/en/articles/Umo_Eno") },
          { kind: "concern", text: "His ADC rival accuses his government of lacking accountability and has criticised its handling of the dispute over 76 oil wells. These are opponents' claims.", source: s("Ex-senator warns against losing oil wells (AllAfrica)", "https://allafrica.com/stories/202602240412.html") },
        ],
        sources: [s("Eno wins APC primary, names Eyakenyi (Akwa Ibom Government)", "https://akwaibomstate.gov.ng/celebrations-as-gov-eno-emerges-winner-of-aibom-apc-guber-primary-with-392653-votes/")],
      },
      {
        name: "John Akpanudoedehe", party: "ADC", runningMate: "Ekerette Solomon",
        who: "Former senator and former FCT minister of state; the APC's former interim national secretary.",
        age: 63, from: "Afaha Offot, Uyo LGA (born 9 November 1963)",
        offices: [
          { years: "2020–2022", role: "Interim National Secretary of the APC (party office)" },
          { years: "2007–2008", role: "Minister of State for the Federal Capital Territory" },
          { years: "1999–2003", role: "Senator for Akwa Ibom North-East" },
        ],
        pastRuns: [
          "2023: NNPP candidate for governor; lost to Eno.",
          "2026: won the ADC primary with 66,099 votes.",
        ],
        plan: "Campaigns on youth unemployment, accountability and keeping Akwa Ibom's disputed oil wells.",
        record: [
          { kind: "note", text: "Has moved between the PDP, the APC, the NNPP and now the ADC; says he left the APC after party leaders conspired against him.", source: s("I left APC after leaders conspired against me (Leadership)", "https://leadership.ng/i-left-apc-after-party-leaders-conspired-against-me-akpanudoedehe/") },
        ],
        sources: [s("Akpanudoedehe wins ADC primary (Premium Times)", "https://www.premiumtimesng.com/regional/south-south-regional/882517-2027-akpanudoedehe-wins-akwa-ibom-adc-governorship-primary-election.html"), s("John James Akpan Udo-Edehe (Wikipedia)", "https://en.wikipedia.org/wiki/John_James_Akpan_Udo-Edehe")],
      },
    ],
    sources: [s("How Eno's defection reshaped the contest (ThisDay)", "https://www.thisdaylive.com/2026/11/14/akwa-ibom-how-enos-defection-reshaped-governorship-contest/"), INEC_LIST],
  },
  {
    slug: "cross-river", state: "Cross River", zone: "South South", onList: 10,
    seat: "Governor Bassey Otu (APC) is seeking a second term.",
    candidates: [
      {
        name: "Bassey Otu", party: "APC", incumbent: true, runningMate: "Peter Odey",
        who: "Governor since 2023; former senator and member of the House of Representatives.",
        age: 67, from: "Calabar (born 18 October 1959)",
        offices: [
          { years: "2023–now", role: "Governor of Cross River State" },
          { years: "2011–2015", role: "Senator for Cross River South" },
          { years: "2003–2011", role: "Member, House of Representatives (Calabar Municipal/Odukpani)" },
        ],
        pastRuns: ["2023: won the governorship on the APC."],
        plan: "His \"People First\" agenda: debt reduction, asset recovery, roads, health and civil-service reform.",
        record: [
          { kind: "strength", text: "Says he cut the inherited domestic debt from about N204bn to about N132bn without new loans. This is the government's own figure.", source: s("We've reduced domestic debt by N70bn (ThisDay)", "https://www.thisdaylive.com/2026/11/01/c-river-weve-reduced-domestic-debt-by-n70bn-governor-otu/") },
          { kind: "note", text: "Doctors' pay was moved to the federal scale and other health workers got a 50% rise.", source: s("Otu's record faces public scrutiny (The Sun)", "https://thesun.ng/2027-otus-record-faces-public-scrutiny/") },
          { kind: "concern", text: "A TheCable opinion piece at his midterm argued that low internally generated revenue and debt leave the state fiscally exposed.", source: s("Midterm assessment of Otu (TheCable)", "https://www.thecable.ng/mid-term-assessment-a-critical-review-of-cross-river-states-socio-economic-struggles-under-bassey-otu") },
        ],
        sources: [s("Bassey Otu (Wikipedia)", "https://en.wikipedia.org/wiki/Bassey_Otu")],
      },
      {
        name: "Arthur Jarvis Archibong", party: "PDP",
        who: "Founder and proprietor of Arthur Jarvis University; has pledged a single four-year term.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: ["2023: sought the PDP governorship ticket.", "2026: the PDP's candidate."],
        plan: "Promises a focused, people-driven administration and one term only.",
        record: [
          { kind: "note", text: "Pledged in Calabar to serve only one term if elected.", source: s("Archibong vows a single term (Premium Times)", "https://www.premiumtimesng.com/?p=903183") },
        ],
        sources: [s("Cross River PDP chooses Archibong (AllAfrica)", "https://allafrica.com/stories/202605260612.html")],
      },
      {
        name: "Nkoyo Toyo", party: "ADC", runningMate: "Magam Ntui",
        who: "Lawyer and women's-rights campaigner; former member of the House of Representatives and former ambassador.",
        age: 68, from: "Calabar Municipality/Odukpani (born 5 November 1958)",
        education: "Law, Ahmadu Bello University; called to the Bar in 1980.",
        offices: [
          { years: "2011–2015", role: "Member, House of Representatives (Calabar Municipality/Odukpani)" },
          { years: "2008–2011", role: "Ambassador to Ethiopia and Djibouti; Permanent Representative to the African Union" },
        ],
        pastRuns: ["2023: sought the PDP governorship ticket; unsuccessful."],
        plan: "Campaigns on integrity, accountability and transparency in government.",
        record: [
          { kind: "note", text: "Co-founded Gender and Development Action (GADA).", source: s("Amb. Nkoyo Toyo (Bridge Leadership)", "https://eplf.thebridgeleadership.org/?p=4854") },
          { kind: "note", text: "INEC listed her on the final list; Leadership gives her age as 67.", source: s("Toyo makes INEC final list (Leadership)", "https://leadership.ng/?p=745381") },
        ],
        sources: [s("Nkoyo Toyo (Wikipedia)", "https://www.wikipedia.com/wiki/Nkoyo_Toyo")],
      },
      { name: "John Odey Ukpan", party: "NDC", who: "The NDC's nominee on the final list." },
    ],
    sources: [s("Toyo, Ntui make INEC final list (Leadership)", "https://leadership.ng/?p=745381")],
  },
  {
    slug: "delta", state: "Delta", zone: "South South", onList: 16,
    seat: "Governor Sheriff Oborevwori is seeking a second term, now on the APC after leaving the PDP in 2025.",
    notes: ["A rival ADC primary produced a different result; the party's Delta chapter is divided."],
    candidates: [
      {
        name: "Sheriff Oborevwori", party: "APC", incumbent: true,
        who: "Governor since 2023; Speaker of the Delta Assembly 2017–2023.",
        age: 63, from: "Osubi, Okpe LGA (born 19 June 1963)",
        education: "B.Sc. Political Science (Ambrose Alli University); M.Sc. Political Science (Delta State University); executive certificates from Manchester and LSE.",
        offices: [
          { years: "2023–now", role: "Governor of Delta State" },
          { years: "2017–2023", role: "Speaker, Delta State House of Assembly" },
          { years: "1996", role: "Councillor, Okpe Local Government" },
        ],
        pastRuns: [
          "2023: won the governorship on the PDP.",
          "2026: unopposed in the APC primary, 345,375 votes.",
        ],
        record: [
          { kind: "note", text: "Two rivals sued in 2022–23 alleging forged certificates and false age. The Supreme Court dismissed both cases and ordered one of the plaintiffs to pay costs.", source: s("Supreme Court dismisses perjury case (ThisDay)", "https://www.thisdaylive.com/2023/07/07/supreme-court-dismisses-perjury-case-against-gov-oborevwori/") },
          { kind: "note", text: "Moved from the PDP to the APC in 2025, as Delta's ruling party switched sides.", source: s("Oborevwori emerges APC candidate (Guardian)", "https://guardian.ng/politics/oborevwori-emerges-delta-apc-governorship-candidate-with-345375-votes/") },
        ],
        sources: [s("Sheriff Oborevwori (Wikipedia)", "https://en.wikipedia.org/wiki/Sheriff_Oborevwori")],
      },
      {
        name: "Great Ogboru", party: "ADC", runningMate: "Afiari Gloria",
        who: "Businessman; has run for governor of Delta on five different platforms.",
        age: 68, from: "Delta (born 10 April 1958)",
        education: "BA (Chartered Institute of Marketing); MBA (Huron University, London); MA (University of Kent).",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: [
          "2003: Alliance for Democracy; 2007: Democratic People's Party; 2015: Labour Party; 2019: APC. Lost each time.",
          "2026: won the ADC primary with 38,151 votes.",
        ],
        record: [
          { kind: "note", text: "A rival faction of the Delta ADC disputes the primary.", source: s("Ogboru emerges Delta ADC candidate (Guardian)", "https://guardian.ng/politics/ogboru-emerges-delta-adc-governorship-candidate/") },
        ],
        sources: [s("Great Ogboru (Wikipedia)", "https://en.wikipedia.com/wiki/Great_Ogboru"), s("Ogboru clinches ADC ticket (Premium Times)", "https://www.premiumtimesng.com/news/top-news/882895-2027-ogboru-clinches-adc-governorship-ticket-in-delta.html")],
      },
      { name: "Chris Iyovwaye", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [s("NDC candidate rejects Oborevwori endorsement (Guardian)", "https://guardian.ng/?p=2924132")],
  },
  {
    slug: "rivers", state: "Rivers", zone: "South South", onList: 19,
    seat: "Governor Siminalayi Fubara withdrew from the APC primary and is not running.",
    notes: ["A rival faction of the Rivers ADC claims the ticket for Fara Dagogo."],
    candidates: [
      {
        name: "Kingsley Chinda", party: "APC", runningMate: "Major Jack",
        who: "Lawyer; member of the House of Representatives for Obio/Akpor since 2011 and a close ally of FCT Minister Nyesom Wike.",
        age: 60, from: "Elelenwo, Obio/Akpor LGA (born 24 March 1966)",
        education: "Lawyer; attended Rivers State University.",
        offices: [
          { years: "2023–2026", role: "Minority Leader, House of Representatives" },
          { years: "2011–now", role: "Member, House of Representatives (Obio/Akpor)" },
          { years: "2007–2010", role: "Rivers Commissioner for Environment" },
          { years: "2005–2007", role: "Legal Adviser, Obio/Akpor Local Government Council" },
        ],
        pastRuns: ["2026: sole aspirant and APC candidate after Fubara withdrew."],
        plan: "Says he will pursue peace in Rivers after years of conflict between Wike and Fubara.",
        record: [
          { kind: "concern", text: "He ran in the APC primary while still the PDP's Minority Leader; his resignation, dated 23 April, was read nearly two months later. Lawmakers questioned the timing.", source: s("Posers as Chinda resigns as minority leader (ThisDay)", "https://www.thisdaylive.com/2026/06/03/posers-as-chinda-apc-guber-candidate-in-rivers-resigns-as-reps-minority-leader/") },
        ],
        sources: [s("Kingsley Chinda (Wikipedia)", "https://en.wikipedia.org/wiki/Kingsley_Chinda"), s("Chinda resigns as Reps minority leader (Premium Times)", "https://www.premiumtimesng.com/news/headlines/884585-just-in-rivers-apc-governorship-candidate-kingsley-chinda-formally-resigns-as-reps-minority-leader.html")],
      },
      {
        name: "Gabriel Pidomson", party: "ADC", runningMate: "Okumgba David Amapakaye",
        who: "Former Secretary to the Rivers State Government.",
        offices: [{ years: "—", role: "Former Secretary to the Rivers State Government" }],
        pastRuns: ["2026: won the ADC primary with 112,068 votes."],
        record: [
          { kind: "note", text: "A rival state faction claims the ADC ticket; the party denies that Rotimi Amaechi backed Pidomson.", source: s("Rivers ADC crisis deepens (BusinessDay)", "https://businessday.ng/politics/article/rivers-adc-crisis-deepens-as-dagogo-pidomson-claim-governorship-ticket/") },
        ],
        sources: [s("Ex-SSG emerges ADC candidate (Channels)", "https://www.channelstv.com/?p=1028369")],
      },
      {
        name: "Dumo Lulu-Briggs", party: "NDC",
        who: "Oil businessman; eldest son of the late oil magnate Olu Benson Lulu-Briggs.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: ["This is his third run for Rivers governor."],
        sources: [s("Lulu-Briggs running a third time (Billionaires.Africa)", "https://www.billionaires.africa/2026/06/06/nigerian-oil-heir-dumo-lulu-briggs-is-running-for-rivers-state-governor-for-the-third-time/")],
      },
    ],
    sources: [
      s("INEC final list: 19 Rivers candidates (The Nigeria Lawyer)", "https://thenigerialawyer.com/?p=474758"),
      s("Fubara withdraws, Chinda wins APC primary (AllAfrica)", "https://allafrica.com/stories/202605220633.html"),
    ],
  },

  /* ---------------- South West ---------------- */
  {
    slug: "lagos", state: "Lagos", zone: "South West", onList: 17,
    seat: "Governor Babajide Sanwo-Olu (APC) is term-limited.",
    candidates: [
      {
        name: "Obafemi Hamzat", party: "APC", runningMate: "Damilola Sonayon-James",
        who: "Deputy governor of Lagos since 2019; an engineer who has served in Lagos cabinets since 2005.",
        age: 62, from: "Lagos (born 19 September 1964)",
        education: "Engineer; degrees from the University of Ibadan and Cranfield University (UK), per published biographies.",
        offices: [
          { years: "2019–now", role: "Deputy Governor of Lagos State (two terms)" },
          { years: "2015", role: "Special Adviser on Works to the Minister of Works, Power and Housing" },
          { years: "2011–2015", role: "Lagos Commissioner for Works and Infrastructure" },
          { years: "2005–2011", role: "Lagos Commissioner for Science and Technology" },
        ],
        pastRuns: ["Elected deputy governor on Sanwo-Olu's ticket in 2019 and 2023."],
        plan: "Continuity of the Sanwo-Olu agenda; the APC's campaign has not yet published a full manifesto.",
        record: [
          { kind: "strength", text: "As science and technology commissioner he pushed the digitisation of government processes, which helped remove ghost workers from the state payroll.", source: s("Hamzat's path to the governorship (BusinessDay)", "https://stg18326.businessday.ng/?p=1124131") },
          { kind: "note", text: "Before government he worked at Columbia University, Merrill Lynch, Morgan Stanley and Oando.", source: s("Profile: Hamzat's milestone as two-term deputy (WithinNigeria)", "https://www.withinnigeria.com/2026/04/30/profile-focus-hamzats-milestone-as-lagos-first-two-term-deputy-eyes-on-governorship-ambition/") },
          { kind: "concern", text: "The ADC candidate's lawyers have challenged his eligibility, claiming he swore a US oath of allegiance. This is an allegation; no court has ruled on it.", source: s("Lagos APC campaign council; eligibility challenge (Legit)", "https://www.legit.ng/politics/1731409-lagos-apc-releases-2027-campaign-council-list-sanwo-olu-fashola-ambode/") },
        ],
        sources: [s("Femi Hamzat (Wikipedia)", "https://en.wikipedia.org/wiki/Femi_Hamzat")],
      },
      {
        name: "Gbadebo Rhodes-Vivour", party: "ADC", runningMate: "Babatunde Gbadamosi",
        who: "Architect; the Labour Party's 2023 candidate, who came second.",
        age: 43, from: "Lagos Island (born 8 March 1983)",
        education: "Bachelor and Master of Architecture; Master of Research and Public Policy. Trained at MIT.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: [
          "2019: PDP candidate for Lagos West Senate; lost.",
          "2023: Labour Party candidate for governor; second with 312,329 votes.",
        ],
        plan: "Says he will run on grassroots structures built since 2023, not on Peter Obi's backing.",
        record: [
          { kind: "note", text: "Left the Labour Party for the ADC in September 2025, saying the opposition must unite.", source: s("Rhodes-Vivour joins the ADC (BusinessDay)", "https://businessday.ng/news/article/rhodes-vivour-joins-the-african-democratic-congress-strengthening-the-opposition-coalition-for-the-2027-elections/") },
          { kind: "note", text: "Criticised in 2023 for saying he did not \"think in Yoruba\"; says he has since hired a teacher and will campaign partly in Yoruba.", source: s("Rhodes-Vivour to campaign in Yoruba (Legit)", "https://www.legit.ng/politics/1731384-gbadebo-rhodes-vivour-promises-campaign-yoruba-2027-lagos-election/") },
          { kind: "note", text: "Claims the APC kept Lagos in 2023 through violence rather than popularity. That is his allegation.", source: s("I'll win without Obi, says Rhodes-Vivour (Tribune)", "https://tribuneonlineng.com/2027-ill-win-lagos-guber-election-without-obi-obidient-movement-rhodes-vivour/") },
        ],
        sources: [s("Gbadebo Rhodes-Vivour (Wikipedia)", "https://en.wikipedia.org/wiki/Gbadebo_Rhodes-Vivour")],
      },
      {
        name: "Adedeji Doherty", party: "PDP",
        who: "Former Lagos PDP chairman; South-West zonal chairman of the PDP faction loyal to Nyesom Wike.",
        offices: [{ years: "—", role: "Former Lagos State chairman of the PDP (party office)" }],
        pastRuns: ["Emerged as the PDP's consensus candidate in May 2026."],
        plan: "Security, education, healthcare and power; promises strong opposition to the APC.",
        record: [
          { kind: "note", text: "Declared the sole PDP candidate after a consensus process, not a contested primary.", source: s("Doherty emerges Lagos PDP consensus candidate (NAN)", "https://nannews.ng/primary-7/") },
        ],
        sources: [s("Doherty vows to tackle insecurity (VON)", "https://von.gov.ng/?p=605671")],
      },
      {
        name: "Funso Doherty", party: "NDC", runningMate: "Tolani Animashaun",
        who: "Former investment banker and political-reform campaigner; a regular critic of the Lagos APC.",
        offices: [{ years: "—", role: "Has not held public office" }],
        pastRuns: [
          "Sought the PDP governorship ticket before leaving the party.",
          "Declared under the ADC in April 2026, then accepted the NDC's nomination in June 2026.",
        ],
        plan: "A 34-point manifesto; promises transparency and strict enforcement of the Code of Conduct for public officers.",
        record: [
          { kind: "note", text: "Changed party twice in 2026 before settling on the NDC.", source: s("Funso Doherty accepts NDC nomination (Guardian)", "https://guardian.ng/politics/2027-funso-doherty-accepts-ndcs-nomination-as-lagos-guber-candidate/") },
        ],
        sources: [s("Doherty unveils 34-point manifesto (AllAfrica)", "https://allafrica.com/stories/202610090330.html")],
      },
    ],
    sources: [
      s("INEC final list: 17 Lagos governorship candidates (Legit)", "https://www.legit.ng/politics/1735510-inec-final-list-17-lagos-state-governorship-candidates-2027-election/"),
      s("Lagos 2027: Hamzat's head start, Rhodes-Vivour's challenge (ThisDay)", "https://www.thisdaylive.com/2026/09/01/lagos-2027-hamzats-head-start-rhodes-vivours-challenge-and-oppositions-equation/"),
    ],
  },
  {
    slug: "ogun", state: "Ogun", zone: "South West", onList: 13,
    seat: "Governor Dapo Abiodun (APC) is term-limited.",
    notes: ["INEC left the PDP's Ladi Adebutu off its October final list. On 13 November 2026 the Federal High Court in Abuja ordered INEC to reinstate him within 24 hours, ruling that INEC cannot itself invalidate a party's nomination."],
    candidates: [
      {
        name: "Solomon Adeola", party: "APC", runningMate: "Kudirat Adegunwa-Balogun",
        who: "Senator for Ogun West, known as Yayi; chairs the Senate Appropriations Committee.",
        age: 57, from: "Born in Lagos (10 August 1969); family from Ilaro, Ogun West",
        education: "Accountant; studied at Rufus Giwa Polytechnic.",
        offices: [
          { years: "2023–now", role: "Senator for Ogun West; Chairman, Senate Committee on Appropriations" },
          { years: "2015–2023", role: "Senator for Lagos West" },
          { years: "2011–2015", role: "Member, House of Representatives; chaired the Public Accounts Committee" },
          { years: "2003–2011", role: "Member, Lagos House of Assembly; chaired the Finance Committee" },
        ],
        pastRuns: ["Won every legislative race he has entered since 2003, in Lagos and then Ogun."],
        plan: "Campaigns on his \"Oloja Yayi\" market support fund and on constituency projects he says he delivered.",
        record: [
          { kind: "note", text: "In 2024 he moved the motion that led to Senator Abdul Ningi's three-month suspension for alleging the budget was padded by about N3.7tn.", source: s("Senate suspends Ningi (PLAC)", "https://placng.org/Legist/?p=3511") },
          { kind: "concern", text: "BudgIT, a budget watchdog, said Ningi was partly right: about N3.7tn in the 2024 budget had no detailed allocation. Adeola's committee prepared that budget.", source: s("BudgIT backs Ningi (Daily Trust)", "https://dailytrust.com/?p=1410862") },
          { kind: "note", text: "His office reports more than 250 constituency projects in Ogun West since 2023. This is his own count.", source: s("Adeola's midterm scorecard (ThisDay)", "https://www.thisdaylive.com/2025/06/27/adeolas-midterm-scorecard-key-lawmaking-accomplishments-redefined") },
        ],
        sources: [s("Solomon Adeola (Wikipedia)", "https://en.wikipedia.org/wiki/Solomon_Adeola")],
      },
      {
        name: "Ladi Adebutu", party: "PDP",
        who: "Businessman and former member of the House of Representatives; the PDP's 2023 candidate. Reinstated to the ballot by court order.",
        offices: [{ years: "2015–2019", role: "Member, House of Representatives (Remo)" }],
        pastRuns: ["2023: PDP candidate; second to Dapo Abiodun.", "2026: PDP candidate; omitted by INEC, then ordered back by the court."],
        record: [
          { kind: "note", text: "The court held that only a Federal or State High Court, not INEC, can declare a nomination invalid.", source: s("Court orders INEC to reinstate Adebutu (Sahara Reporters)", "https://saharareporters.com/2026/11/13/court-orders-inec-reinstate-adebutu-ogun-pdp-governorship-candidate-gives-commission-24") },
        ],
      },
      {
        name: "Jimi Adebisi Lawal", party: "ADC", runningMate: "Olutayo Florence Folake",
        who: "Long-time Ogun governorship aspirant and ally of former Kaduna governor Nasir El-Rufai.",
        age: 66,
        offices: [{ years: "—", role: "Has not held elected office" }],
        pastRuns: [
          "2019: came second in the APC primary; sued to disqualify Dapo Abiodun and lost.",
          "2022: sued over the PDP primary won by Ladi Adebutu; the Federal High Court dismissed the case.",
          "2026: won one of two rival ADC primaries.",
        ],
        record: [
          { kind: "note", text: "A Federal High Court in Abeokuta declared him the ADC's authentic candidate over Collins Ogundipe, who won a parallel primary.", source: s("Court orders INEC to recognise Lawal (Daily Trust)", "https://dailytrust.com/?p=1932210") },
          { kind: "note", text: "INEC put him on the final list because of that court order.", source: s("INEC excludes Adebutu; ADC makes list (Blueprint)", "https://blueprint.ng/?p=852259") },
        ],
        sources: [s("El-Rufai's ally Lawal emerges Ogun ADC candidate (Vanguard)", "https://www.vanguardngr.com/2026/05/2027-el-rufais-ally-jimi-lawal-emerges-ogun-adc-guber-candidate/")],
      },
    ],
    sources: [
      s("INEC final list: 13 Ogun governorship candidates (Legit)", "https://www.legit.ng/politics/1735505-inec-releases-final-list-13-ogun-state-governorship-candidates-2027-election/"),
      s("INEC excludes Ogun PDP's Adebutu (Premium Times)", "https://premiumtimesng.com/regional/ssouth-west/916025-inec-excludes-ogun-pdps-adebutu-running-mate-from-final-governorship-candidates-list.html"),
      DROPPED,
    ],
  },
  {
    slug: "oyo", state: "Oyo", zone: "South West", onList: 16,
    seat: "Governor Seyi Makinde is term-limited and is the APM's presidential candidate.",
    notes: ["Another ADC aspirant, Alagbe Gbemileke, is challenging Taofeek Adegoke's candidacy in court."],
    candidates: [
      {
        name: "Sharafadeen Alli", party: "APC", runningMate: "Adesoji Adedeji",
        who: "Lawyer; senator for Oyo South since 2023.",
        age: 63, from: "Ibadan (born 20 April 1963)",
        education: "Lawyer.",
        offices: [{ years: "2023–now", role: "Senator for Oyo South" }],
        pastRuns: [
          "Earlier in the Labour Party and the PDP.",
          "2023: won Oyo South for the APC with 111,513 votes; the Court of Appeal upheld his win.",
          "2026: APC consensus pick, then won the primary.",
        ],
        plan: "Full local-government autonomy from 29 May 2027; no more than 30 pupils per class; a 13th-month salary for civil servants.",
        record: [
          { kind: "note", text: "Promises to cap classes at 30 pupils and provide free learning materials.", source: s("Alli's education pledges (Guardian)", "https://guardian.ng/?p=2886224") },
          { kind: "note", text: "Pledges a 13th-month salary and an overhaul of health care.", source: s("Alli pledges 13th-month salary (VON)", "https://von.gov.ng/oyo-2027-alli-pledges-13th-month-salary-health-upgrade-2/") },
        ],
        sources: [s("Sharafadeen Alli (Wikipedia)", "https://en.wikipedia.org/wiki/Sharafadeen_Alli")],
      },
      {
        name: "Abimbola Adekanmbi", party: "APM", runningMate: "Muftau Salawu",
        who: "Chartered accountant; Oyo's finance commissioner under the late Governor Ajimobi; Governor Makinde's chosen successor.",
        education: "Chartered accountant.",
        offices: [
          { years: "2024", role: "Chairman of a state committee, appointed by Governor Makinde" },
          { years: "Ajimobi era", role: "Oyo Commissioner for Finance and Budget Planning; earlier Deputy Chief of Staff" },
        ],
        pastRuns: ["Ran for the Senate earlier in his career; adopted as the APM's consensus candidate in 2026."],
        plan: "Continue Makinde's Omituntun agenda; pay salaries and pensions regularly.",
        record: [
          { kind: "note", text: "Makinde says he nominated Adekanmbi for a ministerial post, but President Tinubu chose Bayo Adelabu instead.", source: s("Makinde: Tinubu chose Adelabu over my nominee (AllAfrica)", "https://allafrica.com/stories/202610120331.html") },
          { kind: "note", text: "Served in an APC government under Ajimobi before Makinde (PDP, now APM) backed him; Makinde says party colour does not matter.", source: s("Makinde defends choice of successor (Premium Times)", "https://www.premiumtimesng.com/news/top-news/879321-2027-makinde-defends-choice-of-successor-says-party-colour-doesnt-matter.html") },
        ],
        sources: [s("APM adopts Adekanmbi (Channels)", "https://www.channelstv.com/?p=1029657")],
      },
      { name: "Hazeem Gbolarumi", party: "PDP", who: "The PDP's nominee." },
      { name: "Taofeek Adegoke", party: "ADC", runningMate: "Oladayo Salako", who: "Chartered accountant; his candidacy is disputed in court." },
      { name: "Akim Yusuf", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [
      s("INEC final list: 16 Oyo governorship candidates (Legit)", "https://www.legit.ng/politics/1735496-inec-final-list-oyo-state-governorship-candidates-2027/"),
      s("Alagbe takes fight to INEC over ADC candidacy (Guardian)", "https://guardian.ng/?p=2907910"),
    ],
  },
];

export const OFF_CYCLE = ["Anambra", "Bayelsa", "Edo", "Ekiti", "Imo", "Kogi", "Ondo", "Osun"];
