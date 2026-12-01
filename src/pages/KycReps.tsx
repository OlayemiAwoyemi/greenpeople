import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Navbar from "@/components/Navbar";
import GreenFooter from "@/components/GreenFooter";
import { Reveal } from "@/components/sky/Reveal";
import { ZONES } from "@/data/kycGovernor";
import { SEN_DATE } from "@/data/kycSenate";
import { REP_SOURCES, REP_STATES } from "@/data/kycReps";
import { Method, Sources, useBase, usePageMeta } from "./KnowYourCandidates";

export const KycRepHub = () => {
  const base = useBase();
  const [q, setQ] = useState("");
  usePageMeta("House of Representatives 2027: know your candidates | Green People", `The APC, ADC, NDC and PDP candidates in all 360 federal constituencies, voting on ${SEN_DATE}, from INEC's final list.`);
  const term = q.trim().toLowerCase();
  const hits = term.length > 1
    ? REP_STATES.flatMap((s) => s.constituencies.filter((c) => c.name.toLowerCase().includes(term)).map((c) => ({ s, c })))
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
              <li key={s.slug + c.name}>
                <Link to={`${base}/reps/${s.slug}#${encodeURIComponent(c.name)}`} className="glass block p-3 hover:bg-white/70">
                  <span className="font-semibold text-foreground">{c.name}</span> <span className="text-sm text-foreground/60">· {s.state}</span>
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
                  <p className="mt-1 text-sm text-foreground/70">{s.constituencies.length} {s.constituencies.length === 1 ? "seat" : "seats"} · {s.constituencies.reduce((n, c) => n + c.total, 0)} candidates</p>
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
  usePageMeta(s ? `${s.state} House of Reps 2027: know your candidates | Green People` : "Know Your Candidates", s ? `House of Representatives candidates in ${s.state}, ${SEN_DATE}.` : "");
  if (!s) return <Navigate to={`${base}/reps`} replace />;
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={`${base}/reps`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All states</Link>
        <Reveal>
          <p className="mt-4 eyebrow">House of Representatives · {s.zone} · {SEN_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{s.state}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">The candidates of the four biggest parties in each federal constituency, from INEC's final list. Ages are as INEC lists them.</p>
        </Reveal>
        {s.constituencies.map((c) => (
          <section key={c.name} id={encodeURIComponent(c.name)} className="mt-8 glass p-5 sm:p-6 scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">{c.name}</h2>
            <p className="mt-1 text-sm text-foreground/60">{c.total} candidates on the ballot</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.candidates.map((x) => (
                <li key={x.party + x.name} className="rounded-xl bg-white/50 p-3">
                  <p className="eyebrow">{x.party}</p>
                  <p className="mt-1 font-semibold text-foreground">{x.name}{x.age ? <span className="font-normal text-foreground/60"> · {x.age}</span> : null}</p>
                  {x.note && <p className="mt-1 text-sm text-foreground/75">{x.note}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="mt-8"><Sources list={REP_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};
