import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Navbar from "@/components/Navbar";
import GreenFooter from "@/components/GreenFooter";
import { Reveal } from "@/components/sky/Reveal";
import PartyLink from "@/components/PartyLink";
import { GOV_DATE, ZONES } from "@/data/kycGovernor";
import { ASM_SOURCES, ASM_STATES, type AsmConstituency } from "@/data/kycAssembly";
import { SEN_DATE, SEN_SOURCES, SEN_STATES } from "@/data/kycSenate";
import { REP_SOURCES, REP_STATES, type RepConstituency } from "@/data/kycReps";
import { Method, ProfileBox, Sources, useBase, usePageMeta } from "./KnowYourCandidates";
import { profileFor } from "@/data/kycProfiles";

type Basic = { age?: number; gender?: string; education?: string; disability?: string };
const Facts = ({ x }: { x: Basic }) => (
  <>
    <p className="mt-1 text-sm text-foreground/65">{[x.age && `Age ${x.age}`, x.gender === "F" ? "Female" : x.gender === "M" ? "Male" : null, x.disability].filter(Boolean).join(" · ")}</p>
    {x.education && <p className="mt-1 text-[13px] text-foreground/60"><span className="font-semibold">Qualifications filed with INEC:</span> {x.education}</p>}
  </>
);

const q = (...parts: string[]) => encodeURIComponent(parts.filter(Boolean).join(" "));
/** Search links, not identity claims: many candidates share names, so readers confirm the match themselves. */
const Lookup = ({ name, place, party }: { name: string; place: string; party: string }) => (
  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[13px]">
    <a className="text-olive hover:underline" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/search?q=${q(`"${name}"`, party, place)}`}>Search the web</a>
    <a className="text-olive hover:underline" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/search/results/people/?keywords=${q(name)}`}>LinkedIn</a>
    <a className="text-olive hover:underline" target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/search/top?q=${q(name, place)}`}>Facebook</a>
    <a className="text-olive hover:underline" target="_blank" rel="noopener noreferrer" href={`https://x.com/search?q=${q(`"${name}"`)}`}>X</a>
  </p>
);

/** Fetches one state's candidates on demand (keeps the main bundle small). */
const useStateList = (dir: string, slug?: string) => {
  const [list, setList] = useState<RepConstituency[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!slug) return;
    setList(null);
    setFailed(false);
    fetch(`/kyc/${dir}/${slug}.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then(setList).catch(() => setFailed(true));
  }, [dir, slug]);
  return { list, failed };
};

export const KycRepHub = () => {
  const base = useBase();
  const [q, setQ] = useState("");
  usePageMeta("House of Representatives 2027: know your candidates | Green People", `All 3,560 candidates in the 360 federal constituencies, voting on ${SEN_DATE}, from INEC's final list.`);
  const term = q.trim().toLowerCase();
  const hits = term.length > 1
    ? REP_STATES.flatMap((s) => s.constituencies.filter((c) => c.toLowerCase().includes(term)).map((c) => ({ s, c })))
    : [];
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={base} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All races</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Know Your Candidates · {SEN_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">House of Representatives</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">360 seats, 3,560 candidates. Type your local government or constituency, or pick your state.</p>
        </Reveal>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Ife, Osogbo, Zaria" aria-label="Search constituencies"
          className="mt-6 w-full max-w-md rounded-xl border border-deep/15 bg-white/70 px-4 py-3 text-base outline-none focus:border-olive" />
        {term.length > 1 && (
          <ul className="mt-3 grid gap-2 max-w-2xl">
            {hits.length ? hits.slice(0, 20).map(({ s, c }) => (
              <li key={s.slug + c}>
                <Link to={`${base}/reps/${s.slug}?c=${encodeURIComponent(c)}`} className="glass block p-3 hover:bg-white/70">
                  <span className="font-semibold text-foreground">{c}</span> <span className="text-sm text-foreground/60">· {s.state}</span>
                </Link>
              </li>
            )) : <li className="text-sm text-foreground/70">No constituency matches that. Try your state below.</li>}
          </ul>
        )}
        {ZONES.map((z) => (
          <section key={z} className="mt-10">
            <h2 className="eyebrow">{z}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {REP_STATES.filter((s) => s.zone === z).map((s) => (
                <Link key={s.slug} to={`${base}/reps/${s.slug}`} className="glass block p-4 hover:bg-white/70 transition-colors">
                  <p className="text-lg font-bold text-foreground">{s.state}</p>
                  <p className="mt-1 text-sm text-foreground/70">{s.constituencies.length} {s.constituencies.length === 1 ? "seat" : "seats"} · {s.candidates} candidates</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <div className="mt-10"><Method /></div>
        <div className="mt-6"><Sources list={REP_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

export const KycRepState = () => {
  const base = useBase();
  const { slug } = useParams();
  const s = REP_STATES.find((x) => x.slug === slug);
  const { list, failed } = useStateList("reps", s?.slug);
  const [q2, setQ2] = useState(() => new URLSearchParams(window.location.search).get("c") ?? "");
  usePageMeta(s ? `${s.state} House of Reps 2027: know your candidates | Green People` : "Know Your Candidates", s ? `Every House of Representatives candidate in ${s.state}, ${SEN_DATE}.` : "");
  if (!s) return <Navigate to={`${base}/reps`} replace />;
  const term = q2.trim().toLowerCase();
  const shown = list?.filter((c) => !term || c.name.toLowerCase().includes(term) || c.candidates.some((x) => x.name.toLowerCase().includes(term))) ?? [];
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={`${base}/reps`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All states</Link>
        <Reveal>
          <p className="mt-4 eyebrow">House of Representatives · {s.zone} · {SEN_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{s.state}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">Every candidate on INEC's final list, all parties, {s.candidates} in {s.constituencies.length} constituencies. Age, gender and qualifications are as the candidates filed them with INEC.</p>
        </Reveal>
        <input value={q2} onChange={(e) => setQ2(e.target.value)} placeholder="Search a constituency or candidate" aria-label="Search"
          className="mt-6 w-full max-w-md rounded-xl border border-deep/15 bg-white/70 px-4 py-3 text-base outline-none focus:border-olive" />
        {failed && <p className="mt-6 text-foreground/70">Couldn't load this state's list. Please refresh.</p>}
        {!list && !failed && <p className="mt-6 text-foreground/60">Loading…</p>}
        {list && !shown.length && <p className="mt-6 text-foreground/70">Nothing matches that.</p>}
        {shown.map((c) => (
          <section key={c.name} className="mt-8 glass p-5 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">{c.name}</h2>
            <p className="mt-1 text-sm text-foreground/60">{c.total} candidates on the ballot</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.candidates.map((x) => (
                <li key={x.party + x.name} className="rounded-xl bg-white/50 p-3">
                  <p className="eyebrow"><PartyLink code={x.party} /></p>
                  <p className="mt-1 font-semibold text-foreground">{x.name}</p>
                  <Facts x={x} />
                  {x.note && <p className="mt-1 text-sm text-foreground/75">{x.note}</p>}
                  <ProfileBox p={profileFor("rep", s.state, c.name, x.party)} />
                  <Lookup name={x.name} place={`${c.name} ${s.state}`} party={x.party} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-8 text-sm text-foreground/70">The search links look the name up; many people share names, so check it's the same person before relying on what you find.</p>
        <div className="mt-6"><Sources list={REP_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

/* ---------- state houses of assembly ---------- */

export const KycAsmHub = () => {
  const base = useBase();
  usePageMeta("State Assembly 2027: know your candidates | Green People", `All 9,802 State House of Assembly candidates in ${ASM_STATES.length} states, voting on ${GOV_DATE}.`);
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={base} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All races</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Know Your Candidates · {GOV_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">State House of Assembly</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">{ASM_STATES.reduce((n, s) => n + s.seats, 0)} constituencies in {ASM_STATES.length} states. Pick your state, then search for your constituency.</p>
        </Reveal>
        {ZONES.map((z) => (
          <section key={z} className="mt-10">
            <h2 className="eyebrow">{z}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ASM_STATES.filter((s) => s.zone === z).map((s) => (
                <Link key={s.slug} to={`${base}/assembly/${s.slug}`} className="glass block p-4 hover:bg-white/70 transition-colors">
                  <p className="text-lg font-bold text-foreground">{s.state}</p>
                  <p className="mt-1 text-sm text-foreground/70">{s.seats} seats · {s.candidates} candidates</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-10 text-sm text-foreground/70">Borno is not on INEC's published final list for State Assembly; the FCT has no State Assembly.</p>
        <div className="mt-6"><Method /></div>
        <div className="mt-6"><Sources list={ASM_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

export const KycAsmState = () => {
  const base = useBase();
  const { slug } = useParams();
  const s = ASM_STATES.find((x) => x.slug === slug);
  const [list, setList] = useState<AsmConstituency[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState("");
  usePageMeta(s ? `${s.state} State Assembly 2027: know your candidates | Green People` : "Know Your Candidates", s ? `State House of Assembly candidates in ${s.state}, ${GOV_DATE}.` : "");
  useEffect(() => {
    if (!s) return;
    setList(null);
    setFailed(false);
    fetch(`/kyc/assembly/${s.slug}.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then(setList).catch(() => setFailed(true));
  }, [s]);
  if (!s) return <Navigate to={`${base}/assembly`} replace />;
  const term = q.trim().toLowerCase();
  const shown = list?.filter((c) => !term || c.name.toLowerCase().includes(term) || c.candidates.some((x) => x.name.toLowerCase().includes(term))) ?? [];
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={`${base}/assembly`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All states</Link>
        <Reveal>
          <p className="mt-4 eyebrow">State House of Assembly · {s.zone} · {GOV_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{s.state}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">Every candidate on INEC's final list, all parties, {s.candidates} in {s.seats} constituencies. Age, gender and qualifications are as the candidates filed them with INEC.</p>
        </Reveal>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a constituency or candidate" aria-label="Search constituencies"
          className="mt-6 w-full max-w-md rounded-xl border border-deep/15 bg-white/70 px-4 py-3 text-base outline-none focus:border-olive" />
        {failed && <p className="mt-6 text-foreground/70">Couldn't load this state's list. Please refresh.</p>}
        {!list && !failed && <p className="mt-6 text-foreground/60">Loading…</p>}
        {list && !shown.length && <p className="mt-6 text-foreground/70">No constituency matches that.</p>}
        {shown.map((c) => (
          <section key={c.name} className="mt-6 glass p-5 sm:p-6">
            <h2 className="text-xl font-bold text-foreground">{c.name}</h2>
            <p className="mt-1 text-sm text-foreground/60">{c.total} candidates on the ballot</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.candidates.map((x) => (
                <li key={x.party + x.name} className="rounded-xl bg-white/50 p-3">
                  <p className="eyebrow"><PartyLink code={x.party} /></p>
                  <p className="mt-1 font-semibold text-foreground">{x.name}</p>
                  <Facts x={x} />
                  <Lookup name={x.name} place={`${c.name} ${s.state}`} party={x.party} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="mt-8"><Sources list={ASM_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

/* ---------- senate: one state, every candidate ---------- */

export const KycSenState = () => {
  const base = useBase();
  const { slug } = useParams();
  const s = SEN_STATES.find((x) => x.slug === slug);
  const { list, failed } = useStateList("senate", s?.slug);
  usePageMeta(s ? `${s.state} Senate 2027: know your candidates | Green People` : "Know Your Candidates", s ? `Every Senate candidate in ${s.state}, ${SEN_DATE}.` : "");
  if (!s) return <Navigate to={`${base}/senate`} replace />;
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={`${base}/senate`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All states</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Senate · {s.zone} · {SEN_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{s.state}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">Every candidate on INEC's final list, all parties, {s.candidates} in {s.districts.length === 1 ? "one seat" : `${s.districts.length} districts`}. Age, gender and qualifications are as the candidates filed them with INEC.</p>
        </Reveal>
        {failed && <p className="mt-6 text-foreground/70">Couldn't load this state's list. Please refresh.</p>}
        {!list && !failed && <p className="mt-6 text-foreground/60">Loading…</p>}
        {list?.map((d) => (
          <section key={d.name} className="mt-8 glass p-5 sm:p-6">
            <h2 className="text-2xl font-bold text-foreground">{d.name === "FCT" ? "FCT" : `${s.state} ${d.name}`}</h2>
            <p className="mt-1 text-sm text-foreground/60">{d.total} candidates on the ballot</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.candidates.map((x) => (
                <li key={x.party + x.name} className="rounded-xl bg-white/50 p-3">
                  <p className="eyebrow"><PartyLink code={x.party} /></p>
                  <p className="mt-1 font-semibold text-foreground">{x.name}</p>
                  <Facts x={x} />
                  {x.note && <p className="mt-1 text-sm text-foreground/75">{x.note}</p>}
                  <ProfileBox p={profileFor("sen", s.state, d.name, x.party)} />
                  <Lookup name={x.name} place={`${s.state} ${d.name} senatorial district`} party={x.party} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-8 text-sm text-foreground/70">The search links look the name up; many people share names, so check it's the same person before relying on what you find.</p>
        <div className="mt-6"><Sources list={SEN_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};
