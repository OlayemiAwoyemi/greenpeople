import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Reveal, Pop } from "./sky/Reveal";

const races = [
  { title: "President", sub: "16 January 2027", to: "/kyc/president", n: "Major candidates, full profiles" },
  { title: "Governor", sub: "6 February 2027", to: "/kyc/governor", n: "28 states, full profiles" },
  { title: "Senate", sub: "16 January 2027", to: "/kyc/senate", n: "1,303 candidates · 109 seats" },
  { title: "House of Reps", sub: "16 January 2027", to: "/kyc/reps", n: "3,560 candidates · 360 seats" },
  { title: "State Assembly", sub: "6 February 2027", to: "/kyc/assembly", n: "9,802 candidates · 991 seats" },
  { title: "The parties", sub: "22 on the ballot", to: "/parties", n: "Who each party is fielding, and where" },
];

/** Home-page entry point to Know Your Candidates and the party pages. */
const KnowYourCandidatesHome = () => (
  <section id="know-your-candidates" className="py-20 md:py-28" aria-labelledby="kyc-title">
    <div className="section-container">
      <Reveal className="text-center max-w-2xl mx-auto mb-12">
        <span className="eyebrow">Elections 2027</span>
        <h2 id="kyc-title" className="text-3xl md:text-[2.75rem] font-bold text-foreground mb-3">Know Your Candidates</h2>
        <p className="text-muted-foreground text-lg">Every candidate on INEC's final lists, from president to State Assembly, with sources.</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {races.map((r, i) => (
          <Pop key={r.to} delay={i * 0.05}>
            <Link to={r.to} className="glass block h-full p-6 hover:bg-white/70 transition-colors">
              <span className="text-sm font-semibold text-olive">{r.sub}</span>
              <h3 className="mt-1 text-2xl font-bold text-foreground">{r.title}</h3>
              <p className="mt-2 text-muted-foreground text-[15px]">{r.n}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-olive">Open <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" /></span>
            </Link>
          </Pop>
        ))}
      </div>
    </div>
  </section>
);

export default KnowYourCandidatesHome;
