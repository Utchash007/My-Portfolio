const results = [
  ['ICPC Asia Dhaka Regional', 'Honorable mentions in 2023 and 2024', 'https://icpc.global/ICPCID/VRAXMHLVC062'],
  ['MIST Independence Day', '8th place in 2023'],
  ['Other contests', 'BUET IUPC, IUT ICT Fest'],
  ['Codeforces', 'Pupil, peak rating 1201', 'https://codeforces.com/profile/Shariar67'],
  ['CodeChef', '2 stars, peak rating 1453', 'https://www.codechef.com/users/utchash_007'],
  ['LeetCode', '100+ problems solved', 'https://leetcode.com/u/shariarhasan872/'],
];

export default function Achievements() {
  return (
    <section id="achievements" className="band">
      <div className="wrap split">
        <div>
          <h2>Competitive programming</h2>
          <p className="total"><strong>1,000+</strong> problems solved across platforms</p>
        </div>
        <dl className="results">
          {results.map(([name, result, href]) => (
            <div key={name}>
              <dt>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{name}</a> : name}</dt>
              <dd>{result}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
