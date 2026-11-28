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
      { name: "Hyacinth Alia", party: "APC", incumbent: true, who: "Governor since 2023, a Catholic priest; won the APC's direct primary in May 2026." },
      { name: "Michael Aondoakaa", party: "PDP", who: "Former Attorney-General of the Federation; the PDP's consensus pick." },
      { name: "Herman Hembe", party: "ADC", runningMate: "Abba John Abba", who: "Former member of the House of Representatives." },
      { name: "Terhemba Shija", party: "NDC", who: "Professor; draws younger and Obidient voters, per reporting." },
    ],
    sources: [
      s("Alia wins Benue APC governorship primary (Premium Times)", "https://www.premiumtimesng.com/news/top-news/881858-alia-defeats-challengers-orbunde-and-kuraun-in-benue-apc-governorship-primary.html"),
      s("PDP picks Aondoakaa for Benue guber poll (Guardian)", "https://guardian.ng/news/akume-brokers-truce-in-benue-apc-as-pdp-picks-aondoakaa-for-guber-poll/"),
      s("12 parties in Benue governorship race (Leadership)", "https://leadership.ng/?p=744679"),
      ADC_DT,
    ],
  },
  {
    slug: "kwara", state: "Kwara", zone: "North Central",
    seat: "Governor AbdulRahman AbdulRazaq (APC) is term-limited and is running for the Senate.",
    candidates: [
      { name: "Yakubu Danladi-Salihu", party: "APC", who: "Speaker of the Kwara House of Assembly, 41, from Baruten in Kwara North." },
      { name: "Sulaiman Bolakale Kawu", party: "PDP", who: "Engineer and former executive director at the Rural Electrification Agency; the PDP's consensus pick." },
      { name: "Zakari Mohammed", party: "ADC", who: "Former member of the House of Representatives for Baruten/Kaiama." },
      { name: "Abdulmumin Ajia", party: "NDC", who: "Professor, from Ilorin in Kwara Central." },
    ],
    sources: [
      s("As Saraki, AbdulRazaq renew battle for Kwara (ThisDay)", "https://www.thisdaylive.com/2026/10/24/2027-as-saraki-abdulrazaq-renew-battle-for-control-of-kwara/"),
      s("Kwara PDP fields Kale Kawu (Guardian)", "https://guardian.ng/?p=2846999"),
      s("APC and ADC pick candidates from the same LGA (Legit)", "https://www.legit.ng/politics/1712039-kwara-2027-don-predicts-what-happen-apc-adc-pick-candidates-lga/"),
    ],
  },
  {
    slug: "nasarawa", state: "Nasarawa", zone: "North Central", onList: 13,
    seat: "Governor Abdullahi Sule (APC) is term-limited and backs Senator Wadada.",
    notes: ["Former IGP Mohammed Adamu, runner-up in the APC primary, says he is the SDP's candidate; INEC listed Musa Angbazo for the SDP."],
    candidates: [
      { name: "Ahmed Aliyu Wadada", party: "APC", who: "Serving senator for Nasarawa West, formerly SDP; Governor Sule's preferred successor." },
      { name: "Emmanuel David Ombugadu", party: "PDP", who: "Former member of the House of Representatives; the PDP's 2023 runner-up." },
      { name: "Nuhu Angbazo", party: "ADC", who: "Retired major-general." },
    ],
    sources: [
      s("Lawmakers, ex-police boss, army general line up for Nasarawa (Premium Times)", "https://www.premiumtimesng.com/news/top-news/916299-2027-lawmakers-former-police-boss-army-general-line-up-for-nasarawa-governorship-race.html"),
      s("Ex-IGP disagrees as INEC lists Angbazo as SDP candidate (Premium Times)", "https://www.premiumtimesng.com/regional/north-central/906269-ex-igp-disagrees-as-inec-lists-angbazo-as-nasarawa-sdp-governorship-candidate.html"),
      s("Sule names Wadada as preferred successor (AllAfrica)", "https://allafrica.com/stories/202604160490.html"),
    ],
  },
  {
    slug: "niger", state: "Niger", zone: "North Central",
    seat: "Governor Umaru Bago (APC) is seeking a second term.",
    candidates: [
      { name: "Umaru Bago", party: "APC", incumbent: true, who: "Governor since 2023; returned unopposed by the APC." },
      { name: "Mohammed Mamman Nami", party: "PDP", who: "Former executive chairman of the Federal Inland Revenue Service; replaced the PDP's earlier pick." },
      { name: "Mohammed Kpautagi", party: "ADC", who: "Won the ADC primary in May 2026." },
    ],
    sources: [
      s("Bago secures APC ticket unopposed (Premium Times)", "https://www.premiumtimesng.com/regional/north-central/881787-niger-2027-governor-bago-secures-apc-ticket-unopposed.html"),
      s("INEC lists Nami as Niger PDP candidate (Leadership)", "https://leadership.ng/?p=725889"),
      s("Niger ADC announces Kpautagi (Channels)", "https://www.channelstv.com/2026/05/26/2027-niger-adc-announces-kpautagi-as-governorship-candidate/"),
    ],
  },
  {
    slug: "plateau", state: "Plateau", zone: "North Central", onList: 17,
    seat: "Governor Caleb Mutfwang is seeking a second term, now on the APC after leaving the PDP in January 2026.",
    notes: ["The NDC's ticket is in court after a dispute over who the party nominated."],
    candidates: [
      { name: "Caleb Mutfwang", party: "APC", incumbent: true, who: "Governor since 2023, elected on the PDP; joined the APC in January 2026." },
      { name: "Kefas Wungak Ropshik", party: "PDP", who: "Businessman; INEC listed him after a fight between PDP factions. Has pledged a single term." },
      { name: "John Sunday Sura", party: "ADC", who: "Retired general." },
    ],
    sources: [
      s("17 in Plateau race as NDC ticket faces court challenge (AllAfrica)", "https://allafrica.com/stories/202610120320.html"),
      s("INEC lists Ropshik as Plateau PDP candidate (Legit)", "https://www.legit.ng/politics/1728591-breaking-inec-finally-lists-kefiano-plateau-pdp-governorship-candidate-2027-election/"),
      ADC_DT,
    ],
  },

  /* ---------------- North East ---------------- */
  {
    slug: "adamawa", state: "Adamawa", zone: "North East",
    seat: "Governor Ahmadu Fintiri is term-limited.",
    notes: ["The ADC ticket is disputed."],
    candidates: [
      { name: "Ahmed Tijjani Galadima Aminu", party: "APC", who: "Won the APC primary with 414,444 votes." },
      { name: "Aishatu Dahiru Binani", party: "NDC", who: "Former senator; the APC's 2023 governorship candidate." },
      { name: "Modibbo Hammantukur Ribadu", party: "ADC", runningMate: "Kevin Iliya Aguwa", who: "The ADC's nominee; the ticket is disputed." },
    ],
    sources: [
      s("APC finalises Adamawa, Bauchi, Kwara, Oyo tickets (Legit)", "https://www.legit.ng/politics/1722078-apc-takes-final-decisions-crisis-rocking-guber-primaries-4-states/"),
      s("ADC governorship candidates, September list (Premium Times)", "https://www.premiumtimesng.com/?p=907566"),
      ADC_LIST,
    ],
  },
  {
    slug: "bauchi", state: "Bauchi", zone: "North East", onList: 15,
    seat: "Governor Bala Mohammed is term-limited.",
    notes: ["Four party candidates, including those of the SDP and NNPP, were left off INEC's final list."],
    candidates: [
      { name: "Mohammed Abubakar", party: "APC", who: "Former governor of Bauchi (2015–2019)." },
      { name: "Adamu Usman Ahmed", party: "PDP", runningMate: "Alin Bababa Abdulkadir", who: "The PDP's nominee." },
      { name: "Halliru Dauda Jika", party: "ADC", who: "Former senator." },
    ],
    sources: [
      s("APC finalises Adamawa, Bauchi, Kwara, Oyo tickets (Legit)", "https://www.legit.ng/politics/1722078-apc-takes-final-decisions-crisis-rocking-guber-primaries-4-states/"),
      s("PDP, NDC candidates dropped by INEC and why (Legit)", "https://www.legit.ng/politics/1735477-full-list-pdp-ndc-governorship-candidates-dropped-by-inec-why/"),
      ADC_LIST,
    ],
  },
  {
    slug: "borno", state: "Borno", zone: "North East",
    seat: "Governor Babagana Zulum (APC) is term-limited and backs Mustapha Gubio.",
    notes: ["An ADC faction recognises Attom Magira instead; the case is in court."],
    candidates: [
      { name: "Mustapha Gubio", party: "APC", who: "Engineer and former commissioner for works; Governor Zulum's pick." },
      { name: "Babagana Buhari", party: "ADC", runningMate: "Mamman Dauda", who: "Won the ADC primary with 71,867 votes; little known in Borno politics before, per BusinessDay." },
    ],
    sources: [
      s("APC adopts Gubio as Borno consensus candidate (Vanguard)", "https://www.vanguardngr.com/2026/05/apc-adopts-gubio-as-consensus-governorship-candidate-in-borno/"),
      s("Babagana Buhari clinches Borno ADC ticket (BusinessDay)", "https://businessday.ng/?p=1138223"),
      s("Borno ADC faction recognises Magira (Daily Trust)", "https://dailytrust.com/?p=1961478"),
    ],
  },
  {
    slug: "gombe", state: "Gombe", zone: "North East", onList: 16,
    seat: "Governor Inuwa Yahaya (APC) is term-limited.",
    notes: ["No PDP candidate is on the final list: Isa Pantami, who won a court-ordered rerun primary, was omitted. INEC gave no reason in the list."],
    candidates: [
      { name: "Jamilu Isyaku Gwamna", party: "APC", who: "The APC's consensus pick, backed by Governor Yahaya." },
      { name: "Bala Bello Tinka", party: "ADC", who: "The ADC's nominee." },
      { name: "Babayo Ardo Kumo", party: "NDC", who: "The NDC's nominee on the final list." },
    ],
    sources: [
      s("INEC lists 16 for Gombe, omits PDP's Pantami (Premium Times)", "https://premiumtimesng.com/regional/nnorth-east/916020-inec-lists-16-candidates-for-gombe-governorship-race-omits-pdps-pantami.html"),
      s("APC picks consensus candidates for Gombe (Premium Times)", "https://www.premiumtimesng.com/news/top-news/876703-apc-picks-consensus-candidates-for-2027-gombe-elections.html"),
      DROPPED,
    ],
  },
  {
    slug: "taraba", state: "Taraba", zone: "North East", onList: 19,
    seat: "Governor Agbu Kefas is seeking a second term, now on the APC after leaving the PDP.",
    candidates: [
      { name: "Agbu Kefas", party: "APC", incumbent: true, who: "Governor since 2023, elected on the PDP; beat Mu'azu Jaji Sambo in the APC primary." },
      { name: "Emmanuel Bwacha", party: "PDP", who: "Former senator; the APC's candidate in 2023." },
      { name: "Abubakar Umar Tutare", party: "ADC", runningMate: "Kwetishe Haruna Kwenyan", who: "Former senator." },
    ],
    sources: [
      s("INEC lists 19 for Taraba governorship (Premium Times)", "https://www.premiumtimesng.com/news/top-news/916293-2027-inec-lists-19-candidates-for-taraba-governorship-election.html"),
      s("Can Bwacha, Tutare dislodge Kefas? (ThisDay)", "https://www.thisdaylive.com/2026/11/07/taraba-2027-can-bwacha-tutare-others-dislodge-kefas/"),
    ],
  },
  {
    slug: "yobe", state: "Yobe", zone: "North East",
    seat: "Governor Mai Mala Buni (APC) is term-limited and backs Baba Mallam Wali.",
    candidates: [
      { name: "Baba Mallam Wali", party: "APC", who: "Former Secretary to the State Government; won the APC primary with 236,711 votes." },
      { name: "Kassim Gana Geidam", party: "ADC", who: "Former INEC official; the ADC's consensus pick." },
    ],
    sources: [
      s("Wali wins Yobe APC primary (BusinessDay)", "https://businessday.ng/politics/article/wali-emerges-winner-of-yobe-apc-governorship-primary-with-236711-votes/"),
      s("Yobe ADC picks former INEC commissioner (Leadership)", "https://leadership.ng/yobe-2027-adc-picks-former-inec-commissioner-as-govship-candidate/"),
    ],
  },

  /* ---------------- North West ---------------- */
  {
    slug: "jigawa", state: "Jigawa", zone: "North West", onList: 12,
    seat: "Governor Umar Namadi (APC) is seeking a second term.",
    candidates: [
      { name: "Umar Namadi", party: "APC", incumbent: true, who: "Governor since 2023; the APC's consensus candidate." },
      { name: "Mustapha Sule Lamido", party: "PDP", who: "The PDP's 2023 candidate and son of former governor Sule Lamido." },
      { name: "Sabo Mohammed Nakudu", party: "ADC", who: "Former senator for Jigawa Central; left the APC for the ADC. Disputes a change of running mate on INEC's list." },
      { name: "Aminu Sani Dutse", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [
      s("Jigawa ADC candidate fumes over running-mate replacement (AllAfrica)", "https://allafrica.com/stories/202610130251.html"),
      s("Lamido's son is PDP consensus candidate (Leadership)", "https://leadership.ng/lamidos-son-mustapha-emerges-pdp-consensus-candidate-for-jigawa-2027/"),
    ],
  },
  {
    slug: "kaduna", state: "Kaduna", zone: "North West", onList: 18,
    seat: "Governor Uba Sani (APC) is seeking a second term.",
    candidates: [
      { name: "Uba Sani", party: "APC", incumbent: true, who: "Governor since 2023; former senator." },
      { name: "Isa Ashiru", party: "ADC", runningMate: "Irmiya Kantiok", who: "The PDP's candidate in 2019 and 2023, when he came second with about 719,000 votes." },
      { name: "Danjuma La'ah", party: "NDC", who: "Former senator." },
      { name: "Bawa Usman", party: "PDP", who: "The PDP's nominee." },
    ],
    sources: [
      s("Kaduna 2027: Uba Sani, Ashiru, La'ah (Premium Times)", "https://www.premiumtimesng.com/news/top-news/901854-kaduna-2027-uba-sani-ashiru-laah-in-new-political-battles.html"),
      s("Ashiru wins ADC ticket (Channels)", "https://www.channelstv.com/2026/05/27/isah-ashiru-wins-adc-governorship-ticket-in-kaduna/"),
      s("Gov Sani faces 17 challengers (Gazette)", "https://gazettengr.com/?p=498277"),
    ],
  },
  {
    slug: "kano", state: "Kano", zone: "North West", onList: 17,
    seat: "Governor Abba Kabir Yusuf is seeking a second term, now on the APC; he won in 2023 on the NNPP.",
    notes: ["The NDC has no candidate on the final list: Aminu Abdussalam Gwarzo, the former deputy governor backed by Kwankwaso, was omitted. The NDC says he remains its candidate."],
    candidates: [
      { name: "Abba Kabir Yusuf", party: "APC", incumbent: true, runningMate: "Murtala Sule Garo", who: "Governor since 2023, elected on the NNPP; the APC's consensus candidate." },
      { name: "Ibrahim Ali Amin", party: "ADC", runningMate: "Shehu Abdulkadir Bari", who: "Known as Al'amin Little, 62; won a contested ADC primary." },
      { name: "Mohammed Sani Abacha", party: "PDP", who: "Son of the late head of state Sani Abacha." },
    ],
    sources: [
      s("Governor Yusuf to face 16 challengers (Premium Times)", "https://premiumtimesng.com/news/top-news/916132-full-list-governor-yusuf-to-face-16-challengers-as-exclusion-of-main-rival-stuns-kano.html"),
      s("NDC's Gwarzo missing on Kano list (Daily Trust)", "https://dailytrust.com/?p=1963143"),
      DROPPED,
    ],
  },
  {
    slug: "katsina", state: "Katsina", zone: "North West", onList: 12,
    seat: "Governor Dikko Radda (APC) is seeking a second term.",
    notes: ["A rival ADC faction named Salisu Lawal Uli and rejects INEC's listing of Babba Kaita."],
    candidates: [
      { name: "Dikko Umaru Radda", party: "APC", incumbent: true, who: "Governor since 2023; the APC's consensus candidate." },
      { name: "Ahmad Babba Kaita", party: "ADC", runningMate: "Aminu Yar'adua Ahmed", who: "Former senator for Katsina North and former member of the House of Representatives, 58." },
      { name: "Garba Yakubu Lado-Danmarke", party: "PDP", who: "Former senator." },
    ],
    sources: [
      s("Katsina 2027 shapes into a three-way contest (Daily Trust)", "https://dailytrust.com/?p=1951719"),
      s("Katsina ADC: rival factions present two candidates (Daily Trust)", "https://dailytrust.com/katsina-adc-rival-factions-present-2-govship-candidates/"),
      s("Radda affirmed as APC candidate (Katsina State Government)", "https://katsinastate.gov.ng/2026/05/21/governor-radda-clinches-apc-guber-ticket-for-second-term/"),
    ],
  },
  {
    slug: "kebbi", state: "Kebbi", zone: "North West",
    seat: "Governor Nasir Idris (APC) is seeking a second term.",
    candidates: [
      { name: "Nasir Idris", party: "APC", incumbent: true, who: "Governor since 2023; the APC's consensus candidate." },
      { name: "Abubakar Malami", party: "ADC", runningMate: "Zagi Musa Mohammed", who: "Former Attorney-General of the Federation; left the APC. He is on trial on EFCC corruption charges, which are allegations; he has not been convicted." },
    ],
    sources: [
      s("Ex-AGF Malami nominated Kebbi ADC candidate (Premium Times)", "https://www.premiumtimesng.com/regional/nwest/882547-2027-ex-agf-malami-nominated-kebbi-adc-governorship-candidate.html"),
      s("Malami's bid sparks row with Governor Idris (AllAfrica)", "https://allafrica.com/stories/202605140381.html"),
    ],
  },
  {
    slug: "sokoto", state: "Sokoto", zone: "North West", onList: 19,
    seat: "Governor Ahmed Aliyu (APC) is seeking a second term.",
    candidates: [
      { name: "Ahmed Aliyu", party: "APC", incumbent: true, who: "Governor since 2023; allied with Senator Aliyu Wamakko." },
      { name: "Manir Muhammad Dan'iya", party: "ADC", runningMate: "Bello Isah Ambarura", who: "Deputy governor 2018–2023 under Aminu Tambuwal." },
      { name: "Abdullah Sokoto Abubakar", party: "PDP", who: "The PDP's nominee." },
    ],
    sources: [
      s("Sokoto APC affirms Governor Aliyu (Premium Times)", "https://www.premiumtimesng.com/regional/nwest/881785-sokoto-2027-apc-affirms-governor-aliyu-as-candidate.html"),
      s("Dan-Iya clinches ADC ticket (Daily Trust)", "https://dailytrust.com/dan-iya-clinches-adc-governorship-ticket-in-sokoto/"),
      s("Dikko emerges Sokoto LP candidate; 19 on list (ThisDay)", "https://www.thisdaylive.com/2026/09/17/dikko-emerges-sokoto-lp-guber-candidate/"),
    ],
  },
  {
    slug: "zamfara", state: "Zamfara", zone: "North West",
    seat: "Governor Dauda Lawal is seeking a second term, now on the APC after leaving the PDP in 2026.",
    candidates: [
      { name: "Dauda Lawal", party: "APC", incumbent: true, who: "Governor since 2023, elected on the PDP; the APC's consensus candidate." },
      { name: "Kabiru Marafa", party: "NDC", who: "Former senator; led Tinubu's 2023 campaign in Zamfara, then moved from the APC to the ADC to the NDC in 2026." },
      { name: "Bilyaminu Yusuf Shinkafi", party: "ADC", runningMate: "Muhammad Abdulmuddalib Auwal", who: "The ADC's nominee." },
    ],
    sources: [
      s("Marafa clinches NDC ticket (Channels)", "https://www.channelstv.com/2026/05/29/senator-marafa-clinches-ndc-governorship-ticket-in-zamfara/"),
      s("Zamfara 2027: opposition parties hopeful (Premium Times)", "https://www.premiumtimesng.com/features-and-interviews/882662-zamfara-2027-despite-daunting-odds-opposition-parties-hopeful.html"),
      ADC_LIST,
    ],
  },

  /* ---------------- South East ---------------- */
  {
    slug: "abia", state: "Abia", zone: "South East",
    seat: "Governor Alex Otti (LP) is seeking a second term.",
    candidates: [
      { name: "Alex Otti", party: "LP", incumbent: true, runningMate: "Ikechukwu Emetu", who: "Governor since 2023; former bank managing director." },
      { name: "Eric Opah", party: "APC", who: "Businessman; won the APC primary with 126,977 votes." },
      { name: "Kelechi Anosike", party: "PDP", who: "Has not held elected office." },
      { name: "Kalu Kalu Agu", party: "ADC", runningMate: "Alozie Ogadinma Darlington", who: "The ADC's nominee." },
    ],
    sources: [APC_WINNERS, ADC_LIST, INEC_LIST],
  },
  {
    slug: "ebonyi", state: "Ebonyi", zone: "South East", onList: 12,
    seat: "Governor Francis Nwifuru (APC) is seeking a second term.",
    candidates: [
      { name: "Francis Nwifuru", party: "APC", incumbent: true, who: "Governor since 2023; the APC's consensus candidate." },
      { name: "Ifeanyi Odii", party: "PDP", who: "His main challenger in 2023." },
      { name: "Oriji Tobias Nnabuike", party: "ADC", who: "Emerged by consensus in the Ebonyi ADC." },
    ],
    sources: [
      s("INEC clears 12 governorship candidates in Ebonyi (Blueprint)", "https://blueprint.ng/?p=852497"),
      s("Ebonyi ADC candidate emerges by consensus (BusinessDay)", "https://businessday.ng/life/article/2027-ebonyi-adc-gubernatorial-candidate-emerges-through-consensus-2/"),
      INEC_EC9,
    ],
  },
  {
    slug: "enugu", state: "Enugu", zone: "South East", onList: 15,
    seat: "Governor Peter Mbah is seeking a second term, now on the APC after leaving the PDP in October 2025.",
    notes: ["The NDC is split; a faction named Prof. James Ene-Nwannaji in a parallel primary."],
    candidates: [
      { name: "Peter Mbah", party: "APC", incumbent: true, who: "Governor since 2023, elected on the PDP." },
      { name: "Uche Nnaji", party: "PDP", who: "Former Minister of Innovation, Science and Technology. Faces a pending criminal case over alleged certificate forgery, an allegation not yet decided." },
      { name: "Ocho Obodoeze", party: "ADC", who: "Relatively new to politics; the ADC says his name is on INEC's portal." },
    ],
    sources: [
      s("Gov Mbah, 14 others set for Enugu race (Gazette)", "https://gazettengr.com/?p=498422"),
      s("Nnaji emerges PDP candidate for Enugu (Guardian)", "https://guardian.ng/?p=2846882"),
      s("Leadership on INEC's final list and the forgery case", "https://leadership.ng/?p=725975"),
      s("ADC affirms Obodoeze (Sahara Reporters)", "https://saharareporters.com/2026/08/18/2027-adc-affirms-obodoeze-enugu-governorship-candidate-names-uploaded-inec-portal"),
    ],
  },

  /* ---------------- South South ---------------- */
  {
    slug: "akwa-ibom", state: "Akwa Ibom", zone: "South South",
    seat: "Governor Umo Eno is seeking a second term, now on the APC after leaving the PDP.",
    candidates: [
      { name: "Umo Eno", party: "APC", incumbent: true, who: "Governor since 2023, elected on the PDP." },
      { name: "John Akpanudoedehe", party: "ADC", who: "Former Minister of State for the FCT." },
    ],
    sources: [ADC_LIST, INEC_LIST],
  },
  {
    slug: "cross-river", state: "Cross River", zone: "South South", onList: 10,
    seat: "Governor Bassey Otu (APC) is seeking a second term.",
    candidates: [
      { name: "Bassey Otu", party: "APC", incumbent: true, runningMate: "Peter Odey", who: "Governor since 2023; former senator and member of the House of Representatives." },
      { name: "Arthur Jarvis Archibong", party: "PDP", who: "Founder of Arthur Jarvis University; has pledged a single four-year term." },
      { name: "Nkoyo Toyo", party: "ADC", runningMate: "Magam Ntui", who: "Former member of the House of Representatives for Calabar Municipal/Odukpani and former ambassador, 67." },
    ],
    sources: [
      s("Nkoyo Toyo makes INEC final list (Leadership)", "https://leadership.ng/?p=745381"),
      s("Cross River PDP chooses Archibong (AllAfrica)", "https://allafrica.com/stories/202605260612.html"),
      s("Otu wins Cross River APC primary (Premium Times)", "https://www.premiumtimesng.com/?p=882022"),
    ],
  },
  {
    slug: "delta", state: "Delta", zone: "South South", onList: 16,
    seat: "Governor Sheriff Oborevwori is seeking a second term, now on the APC after leaving the PDP in 2025.",
    notes: ["A rival ADC primary produced a different result; the party's Delta chapter is divided."],
    candidates: [
      { name: "Sheriff Oborevwori", party: "APC", incumbent: true, who: "Governor since 2023, elected on the PDP; unopposed in the APC primary." },
      { name: "Great Ogboru", party: "ADC", who: "Veteran Delta politician who has run for governor several times." },
      { name: "Chris Iyovwaye", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [
      s("Oborevwori emerges APC candidate with 345,375 votes (Guardian)", "https://guardian.ng/politics/oborevwori-emerges-delta-apc-governorship-candidate-with-345375-votes/"),
      s("Ogboru emerges Delta ADC candidate (Guardian)", "https://guardian.ng/politics/ogboru-emerges-delta-adc-governorship-candidate/"),
      s("NDC candidate rejects Oborevwori endorsement (Guardian)", "https://guardian.ng/?p=2924132"),
    ],
  },
  {
    slug: "rivers", state: "Rivers", zone: "South South", onList: 19,
    seat: "Governor Siminalayi Fubara withdrew from the APC primary and is not running.",
    candidates: [
      { name: "Kingsley Chinda", party: "APC", runningMate: "Major Jack", who: "Former Minority Leader of the House of Representatives; backed by Nyesom Wike's coalition." },
      { name: "Gabriel Pidomson", party: "ADC", who: "Former Secretary to the Rivers State Government." },
      { name: "Dumo Lulu-Briggs", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [
      s("INEC final list: 19 Rivers governorship candidates (The Nigeria Lawyer)", "https://thenigerialawyer.com/?p=474758"),
      s("Fubara withdraws, Chinda wins APC primary (AllAfrica)", "https://allafrica.com/stories/202605220633.html"),
      s("ADC picks Pidomson (Guardian)", "https://guardian.ng/?p=2846230"),
    ],
  },

  /* ---------------- South West ---------------- */
  {
    slug: "lagos", state: "Lagos", zone: "South West", onList: 17,
    seat: "Governor Babajide Sanwo-Olu (APC) is term-limited.",
    candidates: [
      { name: "Obafemi Hamzat", party: "APC", runningMate: "Damilola Sonayon-James", who: "Deputy governor of Lagos, 62. The ADC candidate's lawyers have challenged his eligibility over a claimed US oath of allegiance, an allegation." },
      { name: "Gbadebo Rhodes-Vivour", party: "ADC", runningMate: "Babatunde Gbadamosi", who: "Architect, 43; the Labour Party's 2023 candidate, who came second with 312,329 votes." },
      { name: "Adedeji Doherty", party: "PDP", who: "The PDP's nominee." },
      { name: "Olufunso Doherty", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [
      s("INEC final list: 17 Lagos governorship candidates (Legit)", "https://www.legit.ng/politics/1735510-inec-final-list-17-lagos-state-governorship-candidates-2027-election/"),
      s("Lagos 2027: Hamzat's head start, Rhodes-Vivour's challenge (ThisDay)", "https://www.thisdaylive.com/2026/09/01/lagos-2027-hamzats-head-start-rhodes-vivours-challenge-and-oppositions-equation/"),
      s("Lagos APC campaign council; eligibility challenge (Legit)", "https://www.legit.ng/politics/1731409-lagos-apc-releases-2027-campaign-council-list-sanwo-olu-fashola-ambode/"),
    ],
  },
  {
    slug: "ogun", state: "Ogun", zone: "South West", onList: 13,
    seat: "Governor Dapo Abiodun (APC) is term-limited.",
    notes: ["No PDP candidate is on the final list: Ladi Adebutu and his running mate were omitted."],
    candidates: [
      { name: "Solomon Adeola", party: "APC", runningMate: "Kudirat Adegunwa-Balogun", who: "Senator for Ogun West, known as Yayi; earlier senator for Lagos West (2015–2023)." },
      { name: "Jimi Adebisi Lawal", party: "ADC", runningMate: "Olutayo Florence Folake", who: "66; on the final list by court order." },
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
      { name: "Sharafadeen Alli", party: "APC", runningMate: "Adesoji Adedeji", who: "Former senator, 63." },
      { name: "Abimbola Adekanmbi", party: "APM", who: "Backed by Governor Makinde." },
      { name: "Hazeem Gbolarumi", party: "PDP", who: "The PDP's nominee." },
      { name: "Taofeek Adegoke", party: "ADC", runningMate: "Oladayo Salako", who: "Chartered accountant; candidacy disputed." },
      { name: "Akim Yusuf", party: "NDC", who: "The NDC's nominee." },
    ],
    sources: [
      s("INEC final list: 16 Oyo governorship candidates (Legit)", "https://www.legit.ng/politics/1735496-inec-final-list-oyo-state-governorship-candidates-2027/"),
      s("Alagbe takes fight to INEC over ADC candidacy (Guardian)", "https://guardian.ng/?p=2907910"),
      s("Oyo APC unveils Alli (ThisDay)", "https://www.thisdaylive.com/2026/07/02/oyo-2027-adelabu-loses-out-as-apc-unveils-alli-as-guber-candidate/"),
    ],
  },
];

export const OFF_CYCLE = ["Anambra", "Bayelsa", "Edo", "Ekiti", "Imo", "Kogi", "Ondo", "Osun"];
