export default function Home() {
  return (
    <div className="container-wide" style={{ padding: '4rem 0' }}>
      <h1 style={{ marginTop: 0 }}>Stepan Khukharev</h1>
      <p style={{ fontSize: '1.15rem', maxWidth: '640px' }}>
        I build and operate regulated financial products across borders. AI is
        now doing work that used to require a licensed person's judgment — risk
        scoring, identity checks, transaction monitoring — and the regulators
        haven't lowered the bar to match it: someone still has to answer for what
        the system decided. I've run that accountability end to end, from
        product to team to a central bank's scrutiny, for a decade with a clean
        record. I'm now applying the same discipline to systems where the
        decision-maker is a model instead of a person.
      </p>
      <div style={{ marginTop: '2rem' }}>
        <a href="/field" className="btn">Read the field statement</a>
      </div>
    </div>
  );
}