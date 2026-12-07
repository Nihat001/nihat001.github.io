import { Award, ArrowUpRight } from 'lucide-react';
import type { CertificationEntry } from '../types/portfolio';

export function Certification({
  credential,
}: {
  credential: CertificationEntry;
}) {
  return (
    <article className="credential">
      <Award size={28} strokeWidth={1.4} aria-hidden="true" />
      <div>
        <p className="record-meta">
          {credential.issuer} · <time>{credential.year}</time>
        </p>
        <h4>{credential.name}</h4>
        {credential.credentialUrl && (
          <a className="case-reference" href={credential.credentialUrl}>
            View credential <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
