import { profile } from '../data/portfolio';

export function Hero() {
  const interests = new Intl.ListFormat('en', { type: 'conjunction' }).format(
    profile.interests,
  );

  return (
    <section id="hero" aria-labelledby="name" className="space-y-2 py-8">
      <h1 id="name" className="text-3xl font-semibold">
        {profile.name}
      </h1>
      <p>{profile.introduction}</p>
      <p className="text-muted">Professional interests include {interests}.</p>
    </section>
  );
}
