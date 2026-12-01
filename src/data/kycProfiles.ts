/**
 * Know Your Candidates — researched profiles for Senate and House candidates.
 * Keyed "sen|State|District|Party" or "rep|State|Constituency|Party" (names as on the KYC pages).
 * Only what a cited public source says; self-descriptions are labelled as such.
 */
import type { Source } from "@/data/electionMatters";

export type Profile = { born?: string; from?: string; background?: string; offices?: string[]; record?: string[]; sources: Source[] };

const s = (label: string, url: string): Source => ({ label, url });

export const PROFILES: Record<string, Profile> = {
  /* ---------------- Osun ---------------- */
  "sen|Osun|East|APC": {
    born: "12 July 1952",
    from: "Ilase-Ijesa, Osun State",
    background: "Retired customs officer",
    offices: ["Senator for Osun East since 2019, re-elected 2023"],
    record: [
      "Elected on the PDP platform; later left the PDP and joined the APC.",
    ],
    sources: [
      s("Francis Adenigba Fadahunsi (Wikipedia)", "https://en.wikipedia.org/wiki/Francis_Adenigba_Fadahunsi"),
      s("Senator Fadahunsi Francis Adenigba (CurrentAffairs.ng)", "https://currentaffairs.ng/senator/fadahunsi-francis-adenigba/"),
      s("PDP loses last Osun senator as Oyewumi joins Accord (First Daily)", "https://firstdaily.ng/?p=193855"),
    ],
  },
  "sen|Osun|West|Accord": {
    born: "5 January 1960",
    from: "Ikire, Osun State",
    background: "Educationist",
    offices: ["Senator for Osun West since 2023", "Senate Deputy Minority Leader"],
    record: [
      "Won Osun West in 2023 on the PDP platform with 138,476 votes.",
      "Left the PDP for the Accord Party; endorsed by Accord stakeholders as its consensus candidate for 2027.",
      "Director-General of Governor Adeleke's Imole campaign council in the 2026 Osun governorship election.",
    ],
    sources: [
      s("Lere Oyewumi (Wikipedia)", "https://en.wikipedia.org/wiki/Lere_Oyewumi"),
      s("Senate deputy minority leader Oyewumi dumps PDP for Accord (The Conclave)", "https://www.theconclaveng.com/senate-deputy-minority-leader-lere-oyewumi-dumps-pdp-for-accord-party/"),
      s("Accord stakeholders affirm Oyewumi, Oladebo for re-election (Osun Defender)", "https://osundefender.com/?p=460299"),
      s("INEC announces Accord winner at Oyewumi's polling unit (Legit)", "https://www.legit.ng/education/1725355-osun-election-2026-senator-oyewumi-wins-polling-unit-adeleke-apc-candidates-hometown/"),
    ],
  },
  "rep|Osun|Ife Central/Ife North/Ife South/Ife East|APC": {
    from: "Ile-Ife",
    offices: ["Member, House of Representatives for Ife Federal Constituency since 2019"],
    record: [
      "Re-elected in 2023 on the PDP platform with 53,078 votes, ahead of the APC's 51,051.",
      "Later resigned from the PDP and joined the APC.",
    ],
    sources: [
      s("Taofeek Abimbola Ajilesoro (Wikipedia)", "https://en.wikipedia.org/wiki/Taofeek_Abimbola_Ajilesoro"),
      s("PDP wins Ife federal constituency seat (THEWILL)", "https://thewillnews.com/pdp-wins-ife-federal-constituency-seat-in-osun/"),
      s("Ajilesoro resigns from PDP (National Daily)", "https://nationaldailyng.com/osun-lawmaker-taofeek-ajilesoro-resigns-from-pdp-amidst-persistent-internal-conflicts/"),
    ],
  },
  "rep|Osun|Obokun/Oriade|Accord": {
    background: "Lawyer and rights activist",
    offices: ["Spokesperson, Adeleke governorship campaign council (2026)"],
    record: [
      "Running to end long-serving Rep Oluwole Oke's hold on the seat, which Oke has held since 2003.",
    ],
    sources: [
      s("2027: Wole Oke won't return to House of Reps, Olajengbesi vows (Guardian)", "https://guardian.ng/?p=2901647"),
      s("Olajengbesi takes aim at Oke's 24-year grip on Reps seat (BusinessDay)", "https://businessday.ng/news/article/olajengbesi-takes-aim-at-okes-24-year-grip-on-reps-seat/"),
    ],
  },
};

export const profileFor = (chamber: "sen" | "rep", state: string, seat: string, party: string) => PROFILES[`${chamber}|${state}|${seat}|${party}`];
