import { examples, type Family } from "./catalog";

function SymbolArt({ index }: { index: number }) {
  const paths = [
    "M16 29V15 M16 23Q3 22 4 10Q16 10 16 23 M16 17Q16 4 29 4Q29 17 16 17 M7 29H25",
    "M5 14V28H27V14 M3 12L6 4H26L29 12Q26 19 22 12Q19 19 16 12Q13 19 10 12Q6 19 3 12 M12 28V20H20V28",
    "M3 15L16 4L29 15 M7 13V28H25V13 M16 24L11 19C8 15 14 12 16 16C18 12 24 15 21 19Z",
    "M12 17a5 5 0 1 0 0-10 5 5 0 1 0 0 10 M3 28a9 9 0 0 1 18 0 M21 8a4 4 0 0 1 0 8 M23 19q6 1 6 8",
  ];
  return <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[index]} />
  </svg>;
}

export function Home({ start, size }: { start: (family?: Family) => void; size: number }) {
  return <>
    <section className="hero">
      <div className="intro">
        <div className="eyebrow">Volunteer toolkit · {size} Central schemes</div>
        <h1>Find schemes for<br/>the whole family.</h1>
        <p>Check up to 8 people, see which documents are missing and print one family action sheet.</p>
        <button className="primary" onClick={() => start()}>Start a new check <span aria-hidden="true">→</span></button>
      </div>
      <img src="/village.svg" alt="" width="620" height="420" fetchPriority="high" />
    </section>
    <section className="samples">
      <h2>Try a sample family</h2>
      <p>Explore an invented example. Change an answer to see how the results change.</p>
      <div className="examples">
        {examples.success ? examples.data.map((sample, i) =>
          <button key={sample.name} onClick={() => start(sample)}>
            <span className={"icon tone" + i}><SymbolArt index={i} /></span>
            <span><strong>{sample.name}</strong><small>{sample.hint}</small></span>
            <span className="arrow" aria-hidden="true">↗</span>
          </button>
        ) : <p role="alert">Samples are unavailable. Start a new check instead.</p>}
      </div>
    </section>
  </>;
}
