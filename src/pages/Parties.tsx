import { Link, Navigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Navbar from "@/components/Navbar";
import GreenFooter from "@/components/GreenFooter";
import { Reveal } from "@/components/sky/Reveal";
import { PARTIES, partyBySlug, partyByCode } from "@/data/kycParties";
import { RACES } from "@/data/kyc";
import { GOV_DATE, GOV_STATES } from "@/data/kycGovernor";
import { SEN_DATE, SEN_STATES } from "@/data/kycSenate";
import { REP_STATES } from "@/data/kycReps";
import { ASM_STATES } from "@/data/kycAssembly";
import { PROFILES } from "@/data/kycProfiles";
import { Sources, usePageMeta } from "./KnowYourCandidates";

const total = (p: (typeof PARTIES)[number]) => p.stats.sen + p.stats.rep + p.stats.asm;
const SEATS = { sen: 109, rep: 360, asm: ASM_STATES.reduce((n, s) => n + s.seats, 0) };
const stateName = (slug: string) =>
  SEN_STATES.find((s) => s.slug === slug)?.state ?? REP_STATES.find((s) => s.slug === slug)?.state ?? slug;

export const PartiesHub = () => {
  usePageMeta("Political parties on the 2027 ballot | Green People", "All 22 parties fielding candidates in 2027: who they are running, where, and how many.");
  const list = [...PARTIES].sort((a, b) => total(b) - total(a));
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Reveal>
          <p className="eyebrow">Know Your Candidates · 2027</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">The parties</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">22 parties have candidates on INEC's final lists. Ranked by how many candidates each is fielding for the Senate, House of Reps and State Assemblies.</p>
        </Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {list.map((p) => (
            <Link key={p.code} to={`/parties/${p.slug}`} className="glass block p-4 hover:bg-white/70 transition-colors">
              <p className="eyebrow">{p.code}</p>
              <p className="mt-1 text-lg font-bold text-foreground">{p.name}</p>
              <p className="mt-1 text-sm text-foreground/70">
                Senate {p.stats.sen}/{SEATS.sen} · Reps {p.stats.rep}/{SEATS.rep} · Assembly {p.stats.asm}/{SEATS.asm}
              </p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-sm text-foreground/70">Counts are from INEC's final candidate lists. A party may be fielding a candidate it later withdraws or a court removes.</p>
      </main>
      <GreenFooter />
    </div>
  );
};

const Stat = ({ n, of, label }: { n: number | string; of?: number; label: string }) => (
  <div className="glass p-4">
    <p className="text-3xl font-black text-foreground">{n}{of ? <span className="text-base font-semibold text-foreground/50">/{of}</span> : null}</p>
    <p className="mt-1 text-sm text-foreground/70">{label}</p>
  </div>
);

export const PartyPage = () => {
  const { slug = "" } = useParams();
  const p = partyBySlug(slug);
  usePageMeta(p ? `${p.name} (${p.code}) — 2027 candidates | Green People` : "Parties", p ? `${p.name}: who it is fielding in 2027, from president to State Assembly.` : "");
  if (!p) return <Navigate to="/parties" replace />;
  const same = (code: string) => partyByCode(code)?.code === p.code;
  const pres = RACES.flatMap((r) => r.candidates.filter((c) => same(c.party)).map((c) => ({ r, c })));
  const govs = GOV_STATES.flatMap((s) => s.candidates.filter((c) => same(c.party)).map((c) => ({ s, c })));
  const profiled = Object.entries(PROFILES)
    .map(([k, v]) => ({ k: k.split("|"), v }))
    .filter(({ k }) => same(k[3]));
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to="/parties" className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All parties</Link>
        <Reveal>
          <p className="mt-4 eyebrow">{p.code} · 2027</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{p.name}</h1>
          {p.facts.length ? <ul className="mt-4 text-lg text-foreground/80 max-w-3xl list-disc pl-5 space-y-1">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul> : null}
        </Reveal>

        <section className="mt-8 grid gap-3 grid-cols-2 sm:grid-cols-3">
          <Stat n={p.stats.sen} of={SEATS.sen} label="Senate candidates" />
          <Stat n={p.stats.rep} of={SEATS.rep} label="House of Reps candidates" />
          <Stat n={p.stats.asm} of={SEATS.asm} label="State Assembly candidates" />
          <Stat n={p.stats.women} label="Women among them" />
          <Stat n={p.stats.medianAge ?? "–"} label="Median candidate age" />
          <Stat n={p.stats.states} of={37} label="States with candidates (incl. FCT)" />
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-foreground">President</h2>
          {pres.length ? (
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {pres.map(({ r, c }) => (
                <li key={c.slug}><Link to={`/kyc/${r.slug}/${c.slug}`} className="glass block p-4 hover:bg-white/70">
                  <p className="font-bold text-foreground">{c.name}</p>
                  <p className="text-sm text-foreground/70">Running mate: {c.runningMate.name}</p>
                  <p className="mt-2 text-sm text-olive">Full profile <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></p>
                </Link></li>
              ))}
            </ul>
          ) : <p className="mt-2 text-foreground/70">Not among the major presidential candidates covered by Know Your Candidates.</p>}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-foreground">Governor <span className="text-base font-semibold text-foreground/60">· {GOV_DATE}</span></h2>
          {govs.length ? (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {govs.map(({ s, c }) => (
                <li key={s.slug + c.name}><Link to={`/kyc/governor/${s.slug}`} className="glass block p-3 hover:bg-white/70">
                  <span className="font-semibold text-foreground">{c.name}</span> <span className="text-sm text-foreground/60">· {s.state}{c.incumbent ? " · incumbent" : ""}</span>
                </Link></li>
              ))}
            </ul>
          ) : <p className="mt-2 text-foreground/70">No governorship candidate among those Know Your Candidates covers in the 28 states voting.</p>}
        </section>

        {profiled.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-foreground">Profiled National Assembly candidates</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {profiled.map(({ k }) => {
                const [ch, st, seat] = k;
                const slugOf = (ch === "sen" ? SEN_STATES : REP_STATES).find((x) => x.state === st)?.slug;
                return (
                  <li key={k.join("|")}><Link to={`/kyc/${ch === "sen" ? "senate" : "reps"}/${slugOf}${ch === "rep" ? `?c=${encodeURIComponent(seat)}` : ""}`} className="glass block p-3 hover:bg-white/70">
                    <span className="font-semibold text-foreground">{ch === "sen" ? "Senate" : "House"}</span> <span className="text-sm text-foreground/70">· {seat === "FCT" ? "FCT" : `${st} ${seat}`}</span>
                  </Link></li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-foreground">Every candidate, by state</h2>
          <p className="mt-2 text-foreground/70">Open a state to see this party's candidates alongside everyone else's. Senate and House vote on {SEN_DATE}; State Assemblies on {GOV_DATE}.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SEN_STATES.map((s) => (
              <span key={s.slug} className="glass !rounded-full px-3 py-1.5 text-sm">
                <span className="font-semibold">{stateName(s.slug)}</span>{" "}
                <Link className="text-olive hover:underline" to={`/kyc/senate/${s.slug}`}>Senate</Link>{" · "}
                <Link className="text-olive hover:underline" to={`/kyc/reps/${s.slug}`}>Reps</Link>
                {ASM_STATES.some((a) => a.slug === s.slug) ? <>{" · "}<Link className="text-olive hover:underline" to={`/kyc/assembly/${s.slug}`}>Assembly</Link></> : null}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-10"><Sources list={p.sources} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};
