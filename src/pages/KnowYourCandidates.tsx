import { useEffect, type ReactNode } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight, faArrowUpRightFromSquare, faCircleInfo, faScaleBalanced } from "@fortawesome/free-solid-svg-icons";
import Navbar from "@/components/Navbar";
import GreenFooter from "@/components/GreenFooter";
import { Reveal, Pop } from "@/components/sky/Reveal";
import { COMING, KYC_AS_OF, RACES, type Candidate, type Race } from "@/data/kyc";
import type { Beat, Source } from "@/data/electionMatters";
import { GOV_DATE, GOV_STATES, OFF_CYCLE, ZONES, type GovCandidate } from "@/data/kycGovernor";
import { SEN_DATE, SEN_SOURCES, SEN_STATES, type SenDistrict } from "@/data/kycSenate";
import { profileFor, type Profile } from "@/data/kycProfiles";

/** Both /kyc and /knowyourcandidates work; links keep whichever the reader came in on. */
export const useBase = () => (useLocation().pathname.startsWith("/knowyourcandidates") ? "/knowyourcandidates" : "/kyc");

export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    const tag = document.querySelector('meta[name="description"]');
    const prevDesc = tag?.getAttribute("content") ?? null;
    tag?.setAttribute("content", description);
    return () => {
      document.title = prev;
      if (tag && prevDesc !== null) tag.setAttribute("content", prevDesc);
    };
  }, [title, description]);
};

export const Sources = ({ list }: { list: Source[] }) =>
  list.length ? (
    <ul className="mt-2 space-y-1">
      {list.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-[13px] text-olive hover:underline">
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="mt-1 w-2.5 h-2.5 shrink-0" /> {s.label}
          </a>
        </li>
      ))}
    </ul>
  ) : null;

const kind = (b: Beat) =>
  b.points > 0 ? { label: "Strength", cls: "bg-olive/15 text-olive" }
  : b.points < 0 ? { label: "Concern", cls: "bg-destructive/10 text-destructive" }
  : { label: "Note", cls: "bg-deep/10 text-foreground/70" };

export const Method = () => (
  <div className="glass p-5 sm:p-6 flex gap-3">
    <FontAwesomeIcon icon={faScaleBalanced} className="mt-1 w-4 h-4 text-olive shrink-0" />
    <p className="text-sm text-foreground/80">
      Public records only: INEC filings, court judgments, official statistics and reputable reporting, each linked.
      Allegations are labelled as allegations and never treated as guilt, and each person's own response is stated.
      Every candidate in a race is checked against the same list. As of {KYC_AS_OF}.
    </p>
  </div>
);

/* ---------- hub ---------- */

export const KycHub = () => {
  const base = useBase();
  usePageMeta("Know Your Candidates — 2027 | Green People", "Who is on your ballot in 2027: the major candidates for every race, their records and their plans, with every source.");
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Reveal>
          <p className="eyebrow">Know Your Candidates · from Green People</p>
          <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight text-foreground leading-[1.02]">Know who you're voting for.</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-2xl">The major candidates in each 2027 race: who they are, what they've done in office, what they promise, and what's on the public record.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {RACES.map((r, i) => (
            <Pop key={r.slug} delay={0.08 * i}>
              <article className="glass h-full p-6 sm:p-8 flex flex-col">
                <p className="eyebrow">{r.date}</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">{r.title}</h2>
                <p className="mt-2 text-foreground/75 flex-1">{r.candidates.length} major tickets: {r.candidates.map((c) => c.name).join(", ")}.</p>
                <div className="mt-6"><Link to={`${base}/${r.slug}`} className="btn-primary !min-h-11">Compare them <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></Link></div>
              </article>
            </Pop>
          ))}
          <Pop delay={0.08 * RACES.length}>
            <article className="glass h-full p-6 sm:p-8 flex flex-col">
              <p className="eyebrow">{GOV_DATE}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">Governor</h2>
              <p className="mt-2 text-foreground/75 flex-1">The major candidates in all {GOV_STATES.length} states voting for governor, state by state.</p>
              <div className="mt-6"><Link to={`${base}/governor`} className="btn-primary !min-h-11">Find your state <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></Link></div>
            </article>
          </Pop>
          <Pop delay={0.08 * RACES.length}>
            <article className="glass h-full p-6 sm:p-8 flex flex-col">
              <p className="eyebrow">{SEN_DATE}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">Senate</h2>
              <p className="mt-2 text-foreground/75 flex-1">The APC, ADC, NDC and PDP candidates in all 109 districts, state by state.</p>
              <div className="mt-6"><Link to={`${base}/senate`} className="btn-primary !min-h-11">Find your district <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></Link></div>
            </article>
          </Pop>
          <Pop delay={0.08 * RACES.length}>
            <article className="glass h-full p-6 sm:p-8 flex flex-col">
              <p className="eyebrow">{SEN_DATE}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">House of Representatives</h2>
              <p className="mt-2 text-foreground/75 flex-1">All 3,560 candidates in the 360 federal constituencies, every party. Search by your local government or a name.</p>
              <div className="mt-6"><Link to={`${base}/reps`} className="btn-primary !min-h-11">Find your constituency <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></Link></div>
            </article>
          </Pop>
          <Pop delay={0.08 * RACES.length}>
            <article className="glass h-full p-6 sm:p-8 flex flex-col">
              <p className="eyebrow">{GOV_DATE}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">State House of Assembly</h2>
              <p className="mt-2 text-foreground/75 flex-1">All 9,802 candidates in every State Assembly constituency on INEC's list, every party.</p>
              <div className="mt-6"><Link to={`${base}/assembly`} className="btn-primary !min-h-11">Find your constituency <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></Link></div>
            </article>
          </Pop>
          {COMING.map((c, i) => (
            <Pop key={c.title} delay={0.08 * (i + RACES.length)}>
              <article className="glass h-full p-6 sm:p-8 opacity-80">
                <p className="eyebrow">Coming next</p>
                <h2 className="mt-2 text-2xl font-bold text-foreground">{c.title}</h2>
                <p className="mt-2 text-foreground/70">{c.note}</p>
              </article>
            </Pop>
          ))}
        </div>
        <div className="mt-8"><Method /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

/* ---------- race: side-by-side ---------- */

const Row = ({ label, race, cell }: { label: string; race: Race; cell: (c: Candidate) => ReactNode }) => (
  <tr className="border-t border-deep/[0.08] align-top">
    <th scope="row" className="sticky left-0 bg-white/80 backdrop-blur py-3 pr-4 text-left text-[12px] font-semibold uppercase tracking-wider text-muted-foreground w-36">{label}</th>
    {race.candidates.map((c) => <td key={c.slug} className="py-3 px-3 text-sm text-foreground/85 min-w-[11rem]">{cell(c)}</td>)}
  </tr>
);

export const KycRace = () => {
  const base = useBase();
  const { race: slug } = useParams();
  const race = RACES.find((r) => r.slug === slug);
  usePageMeta(race ? `${race.title} 2027: know your candidates | Green People` : "Know Your Candidates", race?.intro ?? "");
  if (!race) return <Navigate to={base} replace />;
  const concerns = (c: Candidate) => c.record.filter((b) => b.points < 0).length;
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-6xl mx-auto px-5">
        <Link to={base} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All races</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Know Your Candidates · {race.date}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{race.title}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">{race.intro}</p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {race.candidates.map((c, i) => (
            <Pop key={c.slug} delay={0.05 * i}>
              <Link to={`${base}/${race.slug}/${c.slug}`} className="glass block h-full p-5 hover:bg-white/70 transition-colors">
                <p className="eyebrow">{c.party}</p>
                <h2 className="mt-1 text-xl font-bold text-foreground">{c.name}</h2>
                <p className="mt-1 text-sm text-foreground/70">{c.age} · {c.from}</p>
                <p className="mt-3 text-sm text-foreground/80">With {c.runningMate.name.replace(/,\s*\d+$/, "")}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-olive">Full profile <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></p>
              </Link>
            </Pop>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-bold text-foreground">Side by side</h2>
        <div className="mt-4 glass overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 bg-white/80 backdrop-blur" />
                {race.candidates.map((c) => (
                  <th key={c.slug} scope="col" className="py-3 px-3 text-left">
                    <Link to={`${base}/${race.slug}/${c.slug}`} className="font-bold text-foreground hover:text-olive">{c.name}</Link>
                    <span className="block text-[12px] font-medium text-muted-foreground">{c.party}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="Age" race={race} cell={(c) => c.age} />
              <Row label="Running mate" race={race} cell={(c) => c.runningMate.name} />
              <Row label="Highest office" race={race} cell={(c) => `${c.offices[0].role} (${c.offices[0].years})`} />
              <Row label="Education" race={race} cell={(c) => <>{c.education.text}<span className="block mt-1 text-[11px] text-muted-foreground">{c.education.basis}</span></>} />
              <Row label="Past runs" race={race} cell={(c) => c.ballots.join(" ")} />
              <Row label="Plan" race={race} cell={(c) => c.plan.text} />
              <Row label="Concerns on record" race={race} cell={(c) => `${concerns(c)} of ${c.record.length} items`} />
              <Row label="Ballot status" race={race} cell={(c) => (c.status ? <span className="text-destructive">Court case pending</span> : "Clear")} />
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-foreground/70">{race.scope}</p>
        <Sources list={race.sources} />
        <div className="mt-8"><Method /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

/* ---------- one candidate ---------- */

export const KycCandidate = () => {
  const base = useBase();
  const { race: rs, slug } = useParams();
  const race = RACES.find((r) => r.slug === rs);
  const c = race?.candidates.find((x) => x.slug === slug);
  usePageMeta(c ? `${c.name} (${c.party}) — Know Your Candidates | Green People` : "Know Your Candidates", c ? `${c.name}: record, plan, running mate and public records, with sources.` : "");
  if (!race || !c) return <Navigate to={base} replace />;
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-3xl mx-auto px-5">
        <Link to={`${base}/${race.slug}`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> {race.short}</Link>
        <Reveal>
          <p className="mt-4 eyebrow">{c.party} · {c.partyFull}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{c.name}</h1>
          <p className="mt-2 text-lg text-foreground/75">{c.age} · from {c.from} · candidate for {race.title.toLowerCase()}</p>
        </Reveal>

        {c.status && (
          <div className="mt-6 glass p-5 border-l-4 border-destructive">
            <p className="flex items-center gap-2 font-semibold text-foreground"><FontAwesomeIcon icon={faCircleInfo} className="w-4 h-4 text-destructive" /> Candidacy in court</p>
            <p className="mt-2 text-sm text-foreground/80">{c.status.text}</p>
            <Sources list={c.status.sources} />
          </div>
        )}

        <section className="mt-8 glass p-6">
          <h2 className="text-xl font-bold text-foreground">Offices held</h2>
          <ol className="mt-3 space-y-2">
            {c.offices.map((o) => (
              <li key={o.role} className="grid grid-cols-[6.5rem_1fr] gap-3 text-sm">
                <span className="tabular-nums text-muted-foreground">{o.years}</span>
                <span className="text-foreground/85">{o.role}</span>
              </li>
            ))}
          </ol>
          <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">On the ballot before</h3>
          <p className="mt-1 text-sm text-foreground/85">{c.ballots.join(" ")}</p>
          <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Education</h3>
          <p className="mt-1 text-sm text-foreground/85">{c.education.text} <span className="text-muted-foreground">({c.education.basis})</span></p>
        </section>

        <section className="mt-6 glass p-6">
          <h2 className="text-xl font-bold text-foreground">What the record shows</h2>
          <ul className="mt-4 space-y-5">
            {c.record.map((b) => {
              const k = kind(b);
              return (
                <li key={b.title}>
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${k.cls}`}>{k.label}</span>
                  <h3 className="mt-1.5 font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-1 text-sm text-foreground/80">{b.why}</p>
                  {b.theirSide && <p className="mt-2 text-sm text-foreground/80"><span className="font-semibold">Their side: </span>{b.theirSide}</p>}
                  <Sources list={b.sources} />
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-6 glass p-6">
          <h2 className="text-xl font-bold text-foreground">The plan</h2>
          <p className="mt-2 text-sm text-foreground/85">{c.plan.text}</p>
          <Sources list={c.plan.sources} />
        </section>

        <section className="mt-6 glass p-6">
          <h2 className="text-xl font-bold text-foreground">Running mate: {c.runningMate.name}</h2>
          <p className="mt-2 text-sm text-foreground/85">{c.runningMate.summary}</p>
          <Sources list={c.runningMate.sources} />
        </section>

        {c.emSlug && (
          <div className="mt-6 glass p-6">
            <p className="text-sm text-foreground/80">Election Matters scored {c.name.split(" ").pop()} point by point, using the same rules for every candidate.</p>
            <Link to={`/election-matters/2027#${c.emSlug}`} className="mt-3 btn-glass !min-h-11">See the score <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></Link>
          </div>
        )}

        <section className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">More sources</h2>
          <Sources list={c.sources} />
        </section>
        <div className="mt-8"><Method /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

/* ---------- governor: states ---------- */

export const KycGovHub = () => {
  const base = useBase();
  usePageMeta("Governor 2027: know your candidates | Green People", `The major governorship candidates in all ${GOV_STATES.length} states voting on ${GOV_DATE}, with every source.`);
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={base} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All races</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Know Your Candidates · {GOV_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">Governor</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">{GOV_STATES.length} states elect a governor on {GOV_DATE}. Pick yours to see the major candidates side by side.</p>
        </Reveal>
        {ZONES.map((z) => (
          <section key={z} className="mt-10">
            <h2 className="eyebrow">{z}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GOV_STATES.filter((g) => g.zone === z).map((g) => (
                <Link key={g.slug} to={`${base}/governor/${g.slug}`} className="glass block p-4 hover:bg-white/70 transition-colors">
                  <p className="text-lg font-bold text-foreground">{g.state}</p>
                  <p className="mt-1 text-sm text-foreground/70">{g.candidates.map((c) => `${c.name.split(" ").slice(-1)[0]} (${c.party})`).join(" · ")}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-10 text-sm text-foreground/70">No governorship vote in {OFF_CYCLE.join(", ")}: their governors were elected off-cycle.</p>
        <div className="mt-6"><Method /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

const anchor = (c: GovCandidate) => c.name.toLowerCase().replace(/[^a-z]+/g, "-");
const GRow = ({ label, g, cell }: { label: string; g: GovCandidate[]; cell: (c: GovCandidate) => ReactNode }) => (
  <tr className="border-t border-deep/[0.08] align-top">
    <th scope="row" className="sticky left-0 bg-white/80 backdrop-blur py-3 pr-4 text-left text-[12px] font-semibold uppercase tracking-wider text-muted-foreground w-36">{label}</th>
    {g.map((c) => <td key={c.name} className="py-3 px-3 text-sm text-foreground/85 min-w-[11rem]">{cell(c)}</td>)}
  </tr>
);

export const KycGovState = () => {
  const base = useBase();
  const { slug } = useParams();
  const g = GOV_STATES.find((x) => x.slug === slug);
  usePageMeta(g ? `${g.state} governor 2027: know your candidates | Green People` : "Know Your Candidates", g?.seat ?? "");
  if (!g) return <Navigate to={`${base}/governor`} replace />;
  const deep = g.candidates.filter((c) => c.record || c.offices);
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-6xl mx-auto px-5">
        <Link to={`${base}/governor`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All states</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Governor · {g.zone} · {GOV_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{g.state}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">{g.seat}{g.onList ? ` ${g.onList} tickets are on INEC's final list; these are the major ones.` : ""}</p>
        </Reveal>
        {g.notes?.map((n) => (
          <div key={n} className="mt-5 glass p-4 flex gap-3 text-sm text-foreground/85">
            <FontAwesomeIcon icon={faCircleInfo} className="mt-0.5 w-4 h-4 text-olive shrink-0" /> {n}
          </div>
        ))}
        <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${g.candidates.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {g.candidates.map((c, i) => (
            <Pop key={c.name} delay={0.05 * i}>
              <article className="glass h-full p-5">
                <p className="eyebrow">{c.party}{c.incumbent ? " · Incumbent" : ""}</p>
                <h2 className="mt-1 text-xl font-bold text-foreground">{c.name}</h2>
                <p className="mt-3 text-sm text-foreground/80">{c.who}</p>
                {c.runningMate && <p className="mt-3 text-sm text-foreground/70">Running mate: {c.runningMate}</p>}
                {(c.record || c.offices) && <a href={`#${anchor(c)}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-olive">Full profile <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></a>}
              </article>
            </Pop>
          ))}
        </div>
        {deep.length > 0 ? (
          <>
            <h2 className="mt-12 text-2xl font-bold text-foreground">Side by side</h2>
            <div className="mt-4 glass overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="sticky left-0 bg-white/80 backdrop-blur" />
                    {g.candidates.map((c) => (
                      <th key={c.name} scope="col" className="py-3 px-3 text-left">
                        <a href={`#${anchor(c)}`} className="font-bold text-foreground hover:text-olive">{c.name}</a>
                        <span className="block text-[12px] font-medium text-muted-foreground">{c.party}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <GRow label="Age" g={g.candidates} cell={(c) => c.age ?? "Not published"} />
                  <GRow label="From" g={g.candidates} cell={(c) => c.from ?? "—"} />
                  <GRow label="Running mate" g={g.candidates} cell={(c) => c.runningMate ?? "—"} />
                  <GRow label="Education" g={g.candidates} cell={(c) => c.education ?? "Not published"} />
                  <GRow label="Highest office" g={g.candidates} cell={(c) => (c.offices?.[0] ? `${c.offices[0].role} (${c.offices[0].years})` : "—")} />
                  <GRow label="Past runs" g={g.candidates} cell={(c) => c.pastRuns?.join(" ") ?? "—"} />
                  <GRow label="Plan" g={g.candidates} cell={(c) => c.plan ?? "Not yet published"} />
                  <GRow label="Concerns on record" g={g.candidates} cell={(c) => (c.record ? `${c.record.filter((r) => r.kind === "concern").length} of ${c.record.length} items` : "—")} />
                  <GRow label="Ticket status" g={g.candidates} cell={(c) => (/court|disput|challeng/i.test(`${c.note ?? ""} ${c.who}`) ? <span className="text-destructive">Disputed or challenged</span> : "Clear")} />
                </tbody>
              </table>
            </div>
            {deep.map((c) => (
              <section key={c.name} id={anchor(c)} className="mt-10 glass p-6 sm:p-8 scroll-mt-28">
                <p className="eyebrow">{c.party}{c.incumbent ? " · Incumbent" : ""}</p>
                <h2 className="mt-1 text-2xl font-bold text-foreground">{c.name}</h2>
                <p className="mt-2 text-foreground/80">{c.who}</p>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2 text-sm">
                  {c.age && <div><dt className="eyebrow">Age</dt><dd className="mt-1 text-foreground/85">{c.age}{c.from ? ` · ${c.from}` : ""}</dd></div>}
                  {c.education && <div><dt className="eyebrow">Education</dt><dd className="mt-1 text-foreground/85">{c.education}</dd></div>}
                  {c.runningMate && <div><dt className="eyebrow">Running mate</dt><dd className="mt-1 text-foreground/85">{c.runningMate}</dd></div>}
                  {c.plan && <div><dt className="eyebrow">Plan</dt><dd className="mt-1 text-foreground/85">{c.plan}</dd></div>}
                </dl>
                {c.offices && (
                  <>
                    <h3 className="mt-6 eyebrow">Offices held</h3>
                    <ul className="mt-2 space-y-1 text-sm text-foreground/85">{c.offices.map((o) => <li key={o.role}><span className="font-semibold">{o.years}</span> · {o.role}</li>)}</ul>
                  </>
                )}
                {c.pastRuns && (
                  <>
                    <h3 className="mt-6 eyebrow">Past runs</h3>
                    <ul className="mt-2 space-y-1 text-sm text-foreground/85 list-disc pl-5">{c.pastRuns.map((r) => <li key={r}>{r}</li>)}</ul>
                  </>
                )}
                {c.record && (
                  <>
                    <h3 className="mt-6 eyebrow">On the record</h3>
                    <ul className="mt-2 space-y-3">
                      {c.record.map((r) => {
                        const k = r.kind === "strength" ? { label: "Strength", cls: "bg-olive/15 text-olive" } : r.kind === "concern" ? { label: "Concern", cls: "bg-destructive/10 text-destructive" } : { label: "Note", cls: "bg-deep/10 text-foreground/70" };
                        return (
                          <li key={r.text} className="text-sm text-foreground/85">
                            <span className={`mr-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${k.cls}`}>{k.label}</span>{r.text}
                            <Sources list={[r.source]} />
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
                {c.sources && <Sources list={c.sources} />}
              </section>
            ))}
          </>
        ) : (
          <p className="mt-6 text-sm text-foreground/70">Full profiles for this state are being added, zone by zone.</p>
        )}
        <h2 className="mt-10 text-lg font-bold text-foreground">Sources for this race</h2>
        <Sources list={g.sources} />
        <div className="mt-8"><Method /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

/* ---------- researched profile (Senate, House) ---------- */

export const ProfileBox = ({ p }: { p?: Profile }) =>
  p ? (
    <details className="mt-2 text-sm text-foreground/80">
      <summary className="cursor-pointer font-semibold text-olive">Full profile</summary>
      <dl className="mt-2 grid gap-1">
        {p.born && <div><dt className="inline font-semibold">Born: </dt><dd className="inline">{p.born}</dd></div>}
        {p.from && <div><dt className="inline font-semibold">From: </dt><dd className="inline">{p.from}</dd></div>}
        {p.background && <div><dt className="inline font-semibold">Background: </dt><dd className="inline">{p.background}</dd></div>}
        {p.education && <div><dt className="inline font-semibold">Education: </dt><dd className="inline">{p.education}</dd></div>}
      </dl>
      {p.offices?.length ? <ul className="mt-2 list-disc pl-5">{p.offices.map((o) => <li key={o}>{o}</li>)}</ul> : null}
      {p.record?.length ? <><p className="mt-2 font-semibold">On the record</p><ul className="list-disc pl-5">{p.record.map((r) => <li key={r}>{r}</li>)}</ul></> : null}
      <div className="mt-2"><Sources list={p.sources} /></div>
    </details>
  ) : null;

/* ---------- senate: states ---------- */

const named = (d: SenDistrict) => d.candidates.filter((c) => c.name);

export const KycSenHub = () => {
  const base = useBase();
  usePageMeta("Senate 2027: know your candidates | Green People", `The APC, ADC, NDC and PDP Senate candidates in all 109 districts, voting on ${SEN_DATE}, from INEC's final list.`);
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={base} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All races</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Know Your Candidates · {SEN_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">Senate</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">109 seats: three per state and one for the FCT. Pick your state to see who is running in each district.</p>
        </Reveal>
        {ZONES.map((z) => (
          <section key={z} className="mt-10">
            <h2 className="eyebrow">{z}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SEN_STATES.filter((s) => s.zone === z).sort((a, b) => a.state.localeCompare(b.state)).map((s) => (
                <Link key={s.slug} to={`${base}/senate/${s.slug}`} className="glass block p-4 hover:bg-white/70 transition-colors">
                  <p className="text-lg font-bold text-foreground">{s.state}</p>
                  <p className="mt-1 text-sm text-foreground/70">{s.districts.length === 1 ? "1 seat" : `${s.districts.length} districts`} · {s.districts.reduce((n, d) => n + named(d).length, 0)} candidates listed</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <div className="mt-10"><Method /></div>
        <div className="mt-6"><Sources list={SEN_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};

export const KycSenState = () => {
  const base = useBase();
  const { slug } = useParams();
  const s = SEN_STATES.find((x) => x.slug === slug);
  usePageMeta(s ? `${s.state} Senate 2027: know your candidates | Green People` : "Know Your Candidates", s ? `Senate candidates in ${s.state}, ${SEN_DATE}.` : "");
  if (!s) return <Navigate to={`${base}/senate`} replace />;
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-20 max-w-5xl mx-auto px-5">
        <Link to={`${base}/senate`} className="inline-flex items-center gap-2 text-sm text-olive hover:underline"><FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" /> All states</Link>
        <Reveal>
          <p className="mt-4 eyebrow">Senate · {s.zone} · {SEN_DATE}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-foreground">{s.state}</h1>
          <p className="mt-4 text-lg text-foreground/80 max-w-3xl">The candidates of the four biggest parties in each district, from INEC's final list. Other parties' candidates are also on the ballot.</p>
        </Reveal>
        {s.districts.map((d, i) => (
          <Pop key={d.district} delay={0.05 * i}>
            <section className="mt-8 glass p-5 sm:p-6">
              <h2 className="text-2xl font-bold text-foreground">{d.district === "FCT" ? "FCT" : `${s.state} ${d.district}`}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {d.candidates.map((c) => (
                  <li key={c.party} className="rounded-xl bg-white/50 p-3">
                    <p className="eyebrow">{c.party}</p>
                    <p className="mt-1 font-semibold text-foreground">{c.name ?? <span className="font-normal text-foreground/60">{c.check ? "Being checked: the published list is unclear here" : "No candidate on the list"}</span>}</p>
                    {c.note && <p className="mt-1 text-sm text-foreground/75">{c.note}</p>}
                    {c.name && <ProfileBox p={profileFor("sen", s.state, d.district, c.party)} />}
                  </li>
                ))}
              </ul>
            </section>
          </Pop>
        ))}
        <p className="mt-8 text-sm text-foreground/70">Names are written as INEC lists them (surname first in most cases). Notes cover public offices only.</p>
        <div className="mt-6"><Sources list={SEN_SOURCES} /></div>
      </main>
      <GreenFooter />
    </div>
  );
};
