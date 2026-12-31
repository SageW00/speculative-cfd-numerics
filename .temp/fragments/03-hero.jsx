<section ws:style={css`
  background: var(--paper, #FAFAF7);
  background-image: radial-gradient(circle at 1px 1px, #E7E5DF 1.1px, transparent 0);
  background-size: 22px 22px;
  font-family: var(--font-sans, Inter, system-ui, sans-serif);
  border-bottom: 1px solid var(--hairline, #E3E1DA);
`}>
  <div ws:style={css`
    max-width: 1160px; margin: 0 auto; padding: 72px 24px 80px;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(min(430px, 100%), 1fr)); gap: 56px; align-items: center;
  `}>
    <div>
      <p ws:style={css`
        font-family: var(--font-mono, monospace); font-size: 11px; letter-spacing: 0.16em;
        text-transform: uppercase; color: #D9480F; margin: 0 0 22px 0;
      `}>CFD · Heat transfer · Combustion — since 2008</p>
      <h1 ws:style={css`
        font-size: clamp(2.4rem, 5vw, 3.6rem); line-height: 1.04; letter-spacing: -0.02em;
        font-weight: 800; color: #10161C; margin: 0 0 24px 0;
      `}>CFD simulation that reduces drag, cuts costs, and gets results.</h1>
      <p ws:style={css`
        font-size: 1.125rem; line-height: 1.6; color: #3B454F; margin: 0 0 32px 0; max-width: 34ch;
      `}>We define the result upfront, run the simulation, and deliver a mesh + results package. If the Cd does not meet the guaranteed range, we re-work at no extra cost.</p>
      <div ws:style={css`display: flex; gap: 14px; flex-wrap: wrap; align-items: center; margin-bottom: 26px;`}>
        <a href="mailto:cfd@cfd-numerics.com?subject=Results%20consultation" ws:style={css`
          background: #D9480F; color: #FFFFFF; text-decoration: none; font-weight: 700;
          font-size: 15px; padding: 14px 26px; border-radius: 10px; display: inline-block;
        `}>Get a results consultation</a>
        <a href="mailto:cfd@cfd-numerics.com?subject=SmartOptim" ws:style={css`
          color: #0F4C5C; text-decoration: none; font-weight: 600; font-size: 15px;
          padding: 14px 4px; border-bottom: 2px solid #D9480F;
        `}>How SmartOptim works →</a>
      </div>
      <p ws:style={css`
        font-family: var(--font-mono, monospace); font-size: 11.5px; letter-spacing: 0.06em;
        color: #56646F; margin: 0; text-transform: uppercase;
      `}>ISO 9001 · 200+ projects · Fixed-fee, fixed-result</p>
    </div>
    <div aria-hidden="true" ws:style={css`
      background: #0B3B47; border-radius: 18px; padding: 28px;
      min-height: 340px; display: flex; flex-direction: column; justify-content: space-between;
      box-shadow: 0 24px 60px rgba(16,22,28,0.18);
    `}>
      <div ws:style={css`display: flex; justify-content: space-between; align-items: baseline;`}>
        <span ws:style={css`font-family: var(--font-mono, monospace); font-size: 10px; letter-spacing: 0.18em; color: #E8E4D8; opacity: 0.75;`}>EXTERNAL AERODYNAMICS</span>
        <span ws:style={css`font-family: var(--font-mono, monospace); font-size: 10px; letter-spacing: 0.18em; color: #E8E4D8; opacity: 0.45;`}>CASE 001</span>
      </div>
      <div ws:style={css`position: relative; height: 170px;`}>
        <div ws:style={css`position: absolute; left: 0; right: 0; top: 18px; height: 1px; background: rgba(250,250,247,0.35);`}></div>
        <div ws:style={css`position: absolute; left: 0; right: 0; top: 58px; height: 1px; background: rgba(250,250,247,0.5);`}></div>
        <div ws:style={css`position: absolute; left: 0; right: 0; top: 98px; height: 1px; background: rgba(250,250,247,0.5);`}></div>
        <div ws:style={css`position: absolute; left: 0; right: 0; top: 138px; height: 1px; background: rgba(250,250,247,0.35);`}></div>
        <div ws:style={css`
          position: absolute; left: 18%; top: 38px; width: 62%; height: 92px;
          background: linear-gradient(180deg, #164E5E 0%, #0F4C5C 45%, #082E38 100%);
          border-radius: 78% 62% 55% 45% / 62% 70% 34% 38%;
          transform: rotate(-4deg);
          box-shadow: inset -18px -10px 30px rgba(0,0,0,0.35);
        `}></div>
      </div>
      <div ws:style={css`display: flex; justify-content: space-between; align-items: flex-end; gap: 12px;`}>
        <span ws:style={css`font-family: var(--font-mono, monospace); font-size: 11px; line-height: 1.7; color: #E8E4D8;`}>attached flow<br/><span ws:style={css`color: #D9480F;`}>target: Cd ≤ range</span></span>
        <span ws:style={css`font-family: var(--font-mono, monospace); font-size: 10px; color: rgba(250,250,247,0.5); text-align: right;`}>mesh → solve<br/>→ validate → ship</span>
      </div>
    </div>
  </div>
</section>
