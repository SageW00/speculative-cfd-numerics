import json

cards = [
    ("01", "Aeronautics", "Drag reduction for aircraft components", "zo0lYCUn4kamB0eFzoZTN",
     "rgba(27,79,110,0.62)", "Aeronautics%20project"),
    ("02", "Automotive", "Fuel-consumption optimisation for engine systems", "CeCt1OxuGLRePD7MsfXfd",
     "rgba(194,65,12,0.62)", "Automotive%20project"),
    ("03", "Building services", "HVAC system performance optimisation", "rl9wX-gyOrTe5xcsgOAzh",
     "rgba(15,118,110,0.60)", "Building%20services%20project"),
    ("04", "Process & chemistry", "Reactor flow and mixing optimisation", "cfWqjh762Wc-G1SXThON1",
     "rgba(107,33,168,0.55)", "Process%20and%20chemistry%20project"),
    ("05", "Industrial equipment", "Pump and compressor performance optimisation", "bUctYa0cVjBX_DoPVP0Nu",
     "rgba(62,76,94,0.62)", "Industrial%20equipment%20project"),
    ("06", "Energy", "Turbine efficiency and emissions optimisation", "WgjXsMHPnEPzv2put66Ub",
     "rgba(180,83,9,0.60)", "Energy%20project"),
    ("07", "Marine & offshore", "Resistance and propulsion optimisation", "Pz6ipTzFO9KB437cVNg8E",
     "rgba(11,59,92,0.62)", "Marine%20and%20offshore%20project"),
    ("08", "Medical & pharmacy", "Drug-delivery device flow optimisation", "CsFV3GJaoXjSw3pQQ2vZJ",
     "rgba(176,48,90,0.58)", "Medical%20and%20pharmacy%20project"),
]

card_jsx = []
for num, name, desc, asset, overlay, subject in cards:
    c = f'''<a href="mailto:cfd@cfd-numerics.com?subject={subject}" ws:style={{css`position: relative; flex-shrink: 0; width: 236px; aspect-ratio: 0.62; border-radius: 16px; overflow: hidden; text-decoration: none; scroll-snap-align: start; display: block; box-shadow: 0 12px 30px rgba(16,22,28,0.20); transition: transform 0.35s ease, box-shadow 0.35s ease;`}}>
      <Image src={{new AssetValue("{asset}")}} alt="{name}" loading="eager" ws:style={{css`position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: filter 0.4s ease, transform 0.4s ease;`}} />
      <div ws:style={{css`position: absolute; inset: 0; background: {overlay}; transition: opacity 0.45s ease;`}} />
      <div ws:style={{css`position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 16px 14px; display: flex; flex-direction: column; gap: 5px; background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.42) 100%);`}}>
        <span ws:style={{css`font-family: var(--font-mono, monospace); font-size: 11px; letter-spacing: 0.14em; color: rgba(255,255,255,0.85); text-shadow: 0 0 6px rgba(0,0,0,0.85);`}}>{num}</span>
        <span ws:style={{css`font-family: var(--font-sans, Inter, system-ui, sans-serif); font-size: 1.18rem; font-weight: 750; line-height: 1.18; color: #FFFFFF; -webkit-text-stroke: 0.8px rgba(0,0,0,0.75); text-shadow: 0 0 8px rgba(0,0,0,0.9), 0 2px 4px rgba(0,0,0,0.8);`}}>{name}</span>
        <span ws:style={{css`font-family: var(--font-sans, Inter, system-ui, sans-serif); font-size: 0.8rem; line-height: 1.35; color: rgba(255,255,255,0.92); text-shadow: 0 0 6px rgba(0,0,0,0.9), 0 1px 3px rgba(0,0,0,0.8);`}}>{desc}</span>
      </div>
    </a>'''
    card_jsx.append(c)

fragment = '''<div ws:style={css`display: flex; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; padding: 8px 4px 22px 4px; scrollbar-width: thin;`}>
''' + "\n".join(card_jsx) + "\n</div>"

payload = {"parentInstanceId": "qMJdk4fkMyYMKuEeT1UfG", "fragment": fragment}
with open(".temp/sectors-stack.input.json", "w") as f:
    json.dump(payload, f, indent=2)
print("written .temp/sectors-stack.input.json")
print("fragment chars:", len(fragment))
