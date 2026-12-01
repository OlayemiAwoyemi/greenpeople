import { Link } from "react-router-dom";
import { partyByCode } from "@/data/kycParties";

/** Renders a party code as a link to its party page (plain text if the party is unknown). */
const PartyLink = ({ code, className = "", full = false }: { code: string; className?: string; full?: boolean }) => {
  const p = partyByCode(code);
  if (!p) return <span className={className}>{code}</span>;
  return (
    <Link to={`/parties/${p.slug}`} title={p.name} className={`${className} hover:underline underline-offset-2`}>
      {full ? `${p.code} · ${p.name}` : code}
    </Link>
  );
};

export default PartyLink;
