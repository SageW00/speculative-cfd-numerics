<nav ws:style={css`
  position: sticky; top: 0; z-index: 50;
  background: rgba(250,250,247,0.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--hairline, #E3E1DA);
  font-family: var(--font-sans, Inter, system-ui, sans-serif);
`}>
  <div ws:style={css`
    max-width: 1160px; margin: 0 auto; padding: 14px 24px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  `}>
    <a href="/" ws:style={css`display: flex; align-items: center; gap: 12px; text-decoration: none;`}>
      <span ws:style={css`width: 14px; height: 14px; background: #D9480F; border-radius: 3px; display: inline-block;`}></span>
      <span ws:style={css`font-weight: 800; letter-spacing: 0.02em; font-size: 19px; color: #10161C;`}>CFD NUMERICS</span>
    </a>
    <span ws:style={css`font-family: var(--font-mono, monospace); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #56646F;`}>Flow · Heat · Combustion</span>
    <a href="mailto:cfd@cfd-numerics.com?subject=Results%20consultation" ws:style={css`
      background: #D9480F; color: #FFFFFF; text-decoration: none;
      font-weight: 600; font-size: 14px; padding: 11px 20px; border-radius: 10px;
      white-space: nowrap;
    `}>Get a results consultation</a>
  </div>
</nav>
