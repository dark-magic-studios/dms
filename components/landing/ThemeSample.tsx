/** A few lines of TypeScript, coloured by the selected theme. */
const ThemeSample = () => (
  <pre className="sample" tabIndex={0} aria-label="Code sample in the selected theme">
    <code>
      <span className="line"><i className="t-comment">{"// summon.ts"}</i></span>
      <span className="line"><i className="t-keyword">import</i>{" { studio } "}<i className="t-keyword">from</i> <i className="t-text">{'"@/lib/studio"'}</i>;</span>
      <span className="line">{" "}</span>
      <span className="line"><i className="t-keyword">const</i> <i className="t-variable">circle</i>: <i className="t-type">Spell</i>{" = {"}</span>
      <span className="line">{"  candles: "}<i className="t-number">13</i>,</span>
      <span className="line">{"  silent: "}<i className="t-number">true</i>,</span>
      <span className="line">{"};"}</span>
      <span className="line">{" "}</span>
      <span className="line"><i className="t-keyword">export const</i> <i className="t-call">summon</i>{" = ("}<i className="t-variable">name</i>: <i className="t-type">string</i>{") => {"}</span>
      <span className="line">{"  "}<i className="t-keyword">const</i> <i className="t-variable">ghost</i>{" = studio."}<i className="t-call">find</i>(<i className="t-variable">name</i>, <i className="t-variable">circle</i>);</span>
      <span className="line">{"  "}<i className="t-keyword">return</i> <i className="t-variable">ghost</i> ?? <i className="t-text">{'"nobody\'s here"'}</i>;</span>
      <span className="line">{"};"}</span>
    </code>
  </pre>
);

export default ThemeSample;
