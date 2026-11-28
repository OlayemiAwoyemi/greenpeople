/**
 * Know Your Candidates (KYC) — facts on the major candidates for each race in the 2027 elections.
 *
 * Public records only: INEC filings, court judgments, official statistics and reputable reporting.
 * Allegations are labelled as allegations, and each person's own response is stated.
 * KYC lays out the facts; it does not score. Scores live in Election Matters.
 */
import { EPISODE_2027, type Beat, type Source } from "@/data/electionMatters";

export type Office = { years: string; role: string };
export type RunningMate = { name: string; summary: string; sources: Source[] };
export type Candidate = {
  slug: string;
  name: string;
  party: string;
  partyFull: string;
  age: number;
  from: string;
  education: { text: string; basis: string };
  offices: Office[];
  /** Earlier runs for office and how they ended. */
  ballots: string[];
  plan: { text: string; sources: Source[] };
  runningMate: RunningMate;
  /** What the record shows. Drawn from Election Matters where that episode covered the person. */
  record: Beat[];
  /** Open court cases or questions about the candidacy itself. */
  status?: { text: string; sources: Source[] };
  /** Slug in Election Matters 01, if scored there. */
  emSlug?: string;
  sources: Source[];
};
export type Race = {
  slug: string;
  title: string;
  short: string;
  date: string;
  intro: string;
  scope: string;
  candidates: Candidate[];
  sources: Source[];
};

export const KYC_AS_OF = "28 November 2026";

const em = (slug: string) => EPISODE_2027.people.find((p) => p.slug === slug)?.beats.filter((b) => b.title !== "Chance to win") ?? [];

const FINAL_LIST: Source = {
  label: "INEC final list: 18 presidential tickets, with ages (Leadership)",
  url: "https://leadership.ng/?p=725974",
};
const EC9: Source = {
  label: "INEC Form EC9 particulars: declared qualifications (Legit)",
  url: "https://www.legit.ng/nigeria/1722781-inec-publishes-credentials-19-presidential-candidates-2027-elections/",
};

const PRESIDENT: Race = {
  slug: "president",
  title: "President",
  short: "Presidential race",
  date: "Saturday 16 January 2027",
  intro:
    "Eighteen tickets are on INEC's final list. These are the five major ones: the parties that hold governorships or National Assembly seats, or whose candidate has run a state.",
  scope: "APC, ADC, NDC, APM and PDP tickets. The other 13 are on INEC's final list.",
  sources: [FINAL_LIST, { label: "INEC final list of 18 tickets (ThisDay)", url: "https://www.thisdaylive.com/2026/09/13/2027-tinubu-atiku-obi-15-others-make-inecs-final-list-of-presidential-candidates/" }],
  candidates: [
    {
      slug: "tinubu",
      name: "Bola Tinubu",
      party: "APC",
      partyFull: "All Progressives Congress",
      age: 74,
      from: "Lagos",
      education: { text: "BSc Business Administration, Chicago State University (1979). No primary or secondary school records in his INEC form.", basis: "Declared to INEC (Form EC9)" },
      offices: [
        { years: "2023–now", role: "President of Nigeria" },
        { years: "1999–2007", role: "Governor of Lagos State" },
        { years: "1992–1993", role: "Senator, Lagos West" },
      ],
      ballots: ["Won the 2023 presidential election (APC)."],
      plan: {
        text: "\"From Reform to Prosperity Agenda 2027–2031\": 6% growth by 2031, youth unemployment halved, more affordable housing, stronger security.",
        sources: [{ label: "Tinubu's 2027–2031 manifesto (Arise)", url: "https://www.arise.tv/what-tinubus-2027-2031-manifesto-promises-on-jobs-housing-security-and-the-economy/" }],
      },
      runningMate: {
        name: "Kashim Shettima, 59",
        summary: "Vice President since 2023. Governor of Borno State 2011–2019, then Senator for Borno Central.",
        sources: [{ label: "APC retains Shettima (Leadership)", url: "https://leadership.ng/apc-retains-shettima-as-tinubus-running-mate-for-2027-2/" }],
      },
      record: em("tinubu"),
      emSlug: "tinubu",
      sources: [FINAL_LIST, EC9, { label: "Bola Tinubu (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bola_Tinubu" }],
    },
    {
      slug: "atiku",
      name: "Atiku Abubakar",
      party: "ADC",
      partyFull: "African Democratic Congress",
      age: 79,
      from: "Adamawa",
      education: { text: "First School Leaving Certificate (1954), West African School Certificate (1961), MA International Relations, Anglia Ruskin University (2020).", basis: "Declared to INEC (Form EC9)" },
      offices: [
        { years: "1999–2007", role: "Vice President of Nigeria" },
        { years: "1969–1989", role: "Nigeria Customs Service, retiring as Deputy Director" },
      ],
      ballots: ["Ran for president in 2007, 2019 and 2023, and lost each time."],
      plan: {
        text: "Jobs and security plan, and a pledge on the fuel subsidy that Election Matters found has no costed plan behind it.",
        sources: [{ label: "Election Matters 01: Atiku's record and promises", url: "https://greenpeople.ng/em/2027" }],
      },
      runningMate: {
        name: "Rotimi Amaechi, 61",
        summary: "Governor of Rivers State 2007–2015 and Minister of Transportation 2015–2022. Speaker of the Rivers Assembly before that.",
        sources: [{ label: "INEC final list: Amaechi on the ADC ticket (ThisDay)", url: "https://www.thisdaylive.com/2026/09/13/2027-tinubu-atiku-obi-15-others-make-inecs-final-list-of-presidential-candidates/" }],
      },
      record: em("atiku"),
      status: {
        text: "On 5 November 2026 the Federal High Court nullified the ADC leadership that nominated him, and the process that made him candidate. The ADC appealed the next day and asked INEC not to act. As of 28 November the appeal is pending and he remains on the ballot.",
        sources: [
          { label: "Court sacks Mark-led ADC leadership (Sahara Reporters)", url: "https://saharareporters.com/2026/11/05/breaking-court-sacks-david-mark-led-adc-leadership-ruling-throws-atikus-2027-candidacy" },
          { label: "ADC appeals and notifies INEC (Sahara Reporters)", url: "https://saharareporters.com/2026/11/06/adc-appeals-court-ruling-nullifying-marks-leadership-atikus-candidacy-notifies-inec" },
        ],
      },
      emSlug: "atiku",
      sources: [FINAL_LIST, EC9, { label: "Atiku Abubakar (Wikipedia)", url: "https://en.wikipedia.org/wiki/Atiku_Abubakar" }],
    },
    {
      slug: "obi",
      name: "Peter Obi",
      party: "NDC",
      partyFull: "Nigeria Democratic Congress",
      age: 65,
      from: "Anambra",
      education: { text: "West African School Certificate, Christ the King College (1978). BA Philosophy, University of Nigeria, Nsukka (1984).", basis: "Declared to INEC (Form EC9)" },
      offices: [
        { years: "2006–2014", role: "Governor of Anambra State (with breaks after an impeachment and a court ruling)" },
      ],
      ballots: ["Vice-presidential candidate in 2019 (PDP). Presidential candidate in 2023 (Labour Party); finished third."],
      plan: {
        text: "Production-led plans for each region, a security agenda, cutting the cost of government, and a pledge to serve one four-year term.",
        sources: [
          { label: "Obi sets out his plan (Premium Times)", url: "https://www.premiumtimesng.com/news/top-news/884192-peter-obi-reels-out-a-plan-for-nigeria-says-kwankwaso-wont-be-a-spare-tyre.html" },
          { label: "One-term pledge (Guardian)", url: "https://guardian.ng/?p=2850785" },
        ],
      },
      runningMate: {
        name: "Rabiu Musa Kwankwaso",
        summary: "Governor of Kano State 1999–2003 and 2011–2015, Minister of Defence 2003–2007, Senator for Kano Central 2015–2019. NNPP presidential candidate in 2023.",
        sources: [{ label: "Obi picks Kwankwaso (Vanguard)", url: "https://www.vanguardngr.com/?p=2891678" }],
      },
      record: em("obi"),
      emSlug: "obi",
      sources: [FINAL_LIST, EC9, { label: "Peter Obi (Wikipedia)", url: "https://en.wikipedia.org/wiki/Peter_Obi" }],
    },
    {
      slug: "makinde",
      name: "Seyi Makinde",
      party: "APM",
      partyFull: "Allied Peoples Movement",
      age: 58,
      from: "Oyo",
      education: { text: "BSc Electrical and Electronics Engineering, University of Lagos.", basis: "Public biography (not in the reported INEC form)" },
      offices: [
        { years: "2019–now", role: "Governor of Oyo State (re-elected 2023)" },
        { years: "Before 2019", role: "Engineer and founder of the Makon group of companies" },
      ],
      ballots: ["Won the Oyo governorship in 2019 and 2023 (PDP)."],
      plan: {
        text: "\"The Reset Agenda\": four resets (economy, security, education, and the federation), including state police, private partners for the refineries and more powers for states.",
        sources: [
          { label: "Makinde's 2027–2031 manifesto (Arise)", url: "https://www.arise.tv/what-seyi-makindes-2027-2031-manifesto-promises-on-the-economy-security-and-education/" },
          { label: "How the economic agenda works (AllAfrica)", url: "https://allafrica.com/stories/202611170676.html" },
        ],
      },
      runningMate: {
        name: "Lawal Musa Daura, 73",
        summary: "Director-General of the DSS 2015–2018. Removed in August 2018 after DSS officers blockaded the National Assembly.",
        sources: [
          { label: "Makinde picks Daura (Premium Times)", url: "https://www.premiumtimesng.com/news/top-news/902925-four-days-after-exiting-adc-ex-chief-of-sss-lawal-daura-picks-apms-vp-slot.html" },
          { label: "Osinbajo sacks Daura over NASS siege (Channels TV)", url: "https://www.channelstv.com/2018/08/07/breaking-osinbajo-sacks-dss-boss-lawal-daura/" },
        ],
      },
      record: em("makinde"),
      emSlug: "makinde",
      sources: [FINAL_LIST, { label: "Seyi Makinde (Wikipedia)", url: "https://en.wikipedia.org/wiki/Seyi_Makinde" }],
    },
    {
      slug: "onor",
      name: "Sandy Onor",
      party: "PDP",
      partyFull: "Peoples Democratic Party",
      age: 60,
      from: "Cross River",
      education: { text: "University of Calabar; a professor of history with several published books on African history.", basis: "Public biography (not in the reported INEC form)" },
      offices: [
        { years: "2019–2023", role: "Senator, Cross River Central" },
        { years: "Earlier", role: "Two terms as a local government chairman in Cross River; Deputy National President of ALGON" },
      ],
      ballots: ["PDP governorship candidate in Cross River in 2023; lost 179,636 votes to 258,619, and lost his petitions at the tribunal, the Court of Appeal and the Supreme Court."],
      plan: {
        text: "No full manifesto published as of 28 November 2026. He says his experience across local, state and federal government sets him apart, backs the removal of the fuel subsidy, and criticises how the savings were shared.",
        sources: [{ label: "Onor: \"I am qualified\" (BusinessDay)", url: "https://businessday.ng/news/article/i-am-qualified-to-takeover-as-nigerias-next-president-says-onor-as-pdp-screens-presidential-aspirant/" }],
      },
      runningMate: {
        name: "Umaru Babangida, 61",
        summary: "Named on INEC's final list as the PDP running mate. We found little public record on his career.",
        sources: [FINAL_LIST, { label: "PDP hails INEC list (Guardian)", url: "https://guardian.ng/?p=2890161" }],
      },
      record: [
        {
          points: 1,
          title: "Long service in local government",
          why: "Two terms as a local government chairman and a national office in ALGON, the association of local government chairmen. Few presidential candidates have run a council.",
          sources: [{ label: "Onor's career (BusinessDay)", url: "https://businessday.ng/?p=1132487" }],
        },
        {
          points: -1,
          title: "A thin lawmaking record",
          why: "Order Paper counted four bills sponsored in his first three years in the Senate, among the lower tallies for Cross River senators.",
          sources: [{ label: "Cross River senators' bills (Order Paper)", url: "https://orderpaper.ng/?p=4674" }],
        },
        {
          points: -1,
          title: "Candidate of one PDP faction",
          why: "He was the sole aspirant and consensus pick of the PDP faction backed by FCT Minister Nyesom Wike. Another faction had adopted Goodluck Jonathan, who is not on INEC's list. Wike himself said the PDP stands no chance unless it rebuilds.",
          sources: [
            { label: "Wike-backed PDP affirms Onor (AllAfrica)", url: "https://allafrica.com/stories/202605270179.html" },
            { label: "Wike: PDP stands no chance without rebuilding (Premium Times)", url: "https://www.premiumtimesng.com/news/top-news/894828-2027-wike-backed-pdp-uploads-presidential-nass-candidates-to-inec-portal.html" },
          ],
        },
        {
          points: 0,
          title: "No integrity cases found",
          why: "We found no court case, EFCC case or audit finding against him in public records as of 28 November 2026.",
          sources: [],
        },
      ],
      sources: [
        FINAL_LIST,
        { label: "Sandy Ojang Onor (Wikipedia)", url: "https://en.wikipedia.org/wiki/Sandy_Ojang_Onor" },
        { label: "Supreme Court affirms Otu over Onor (TheCable)", url: "https://thecable.ng/supreme-court-affirms-bassey-otu-as-cross-river-governor" },
      ],
    },
  ],
};

export const RACES: Race[] = [PRESIDENT];
export const COMING = [
  { title: "Senate", note: "Major candidates for all 109 seats, state by state, starting with Osun." },
  { title: "Governor", note: "Major candidates in every state voting on 6 February 2027." },
  { title: "House of Representatives", note: "Major candidates for the 360 seats, after the Senate." },
];
