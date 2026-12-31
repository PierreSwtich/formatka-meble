/** Zdjęcie z public/img/w/ w dwóch rozmiarach. To wizualizacje: podpis na stronie jest obowiązkowy. */
export function Wiz({ n, alt, sizes = "(max-width: 60rem) 100vw, 50vw", eager, pion }: { n: string; alt: string; sizes?: string; eager?: boolean; pion?: boolean }) {
  return (
    <span className="photo" style={pion ? { aspectRatio: "3 / 4" } : undefined}>
      <img src={`/img/w/${n}-800.webp`} srcSet={`/img/w/${n}-800.webp 800w, /img/w/${n}-1600.webp 1600w`} sizes={sizes} width={1600} height={pion ? 2133 : 1200} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
      <span className="photo__ai">Wizualizacja AI</span>
    </span>
  );
}
export const PODPIS = "Obrazy z podpisem „Wizualizacja AI” wygenerował komputer. To nie są nasze realizacje.";
