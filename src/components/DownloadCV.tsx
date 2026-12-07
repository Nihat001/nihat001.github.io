import { Download } from 'lucide-react';

const cvAssets = import.meta.glob<string>('../assets/cv/Nihat-Masimli-CV.pdf', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});
const [cvUrl] = Object.values(cvAssets);

export function DownloadCV() {
  if (!cvUrl) return null;
  return (
    <a
      className="button secondary-button"
      href={cvUrl}
      download="Nihat-Masimli-CV.pdf"
    >
      <Download /> Download CV
    </a>
  );
}
