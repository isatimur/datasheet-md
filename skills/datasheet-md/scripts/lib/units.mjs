// A list of units that engineers use in datasheets. validate() warns about a
// unit it does not know, and suggests the usual spelling for common slips.

const WORDS = `
V mV µV kV A mA µA nA kA W mW µW kW MW VA var Wh kWh mAh Ah J mJ µJ
Hz kHz MHz GHz THz rpm RPM
dB dBA dBu dBV dBm dBFS dBc SPL dBi
Ω mΩ kΩ MΩ S mS F pF nF µF mF H nH µH mH
% %RH RH ppm ppb ‰ ° °C °F K
m mm µm nm km cm in ft mil
g mg µg kg lb oz t N mN kN Nm N·m
s ms µs ns ps min h d wk yr
lm lx cd cd/m² nits
Pa kPa MPa hPa mbar bar psi mmHg
L mL µL l ml cc
bit bits B kB MB GB TB bps kbps Mbps Gbps kb Mb Gb LSB ENOB
rms RMS pk pp p-p pk-pk typ max min avg
cycles shots cups pcs units steps counts pixels px px/mm dpi
IP rad deg
`.split(/\s+/).filter(Boolean);

export const KNOWN_UNITS = new Set(WORDS);

const SLIPS = {
  uV: 'µV', uA: 'µA', uW: 'µW', uF: 'µF', uH: 'µH', us: 'µs', um: 'µm', ug: 'µg', uL: 'µL', uJ: 'µJ',
  ohm: 'Ω', ohms: 'Ω', Ohm: 'Ω', kohm: 'kΩ', Mohm: 'MΩ', degC: '°C', degF: '°F', C: '°C', hz: 'Hz', khz: 'kHz',
  mhz: 'MHz', ghz: 'GHz', db: 'dB', DB: 'dB', KG: 'kg', Kg: 'kg', MM: 'mm', Mm: 'mm', mah: 'mAh', MAH: 'mAh',
  wh: 'Wh', WH: 'Wh', v: 'V', a: 'A', w: 'W', ma: 'mA', mv: 'mV', mw: 'mW', sec: 's', secs: 's', hr: 'h', hrs: 'h',
};

const LENGTH_UNITS = new Set(['mm', 'cm', 'm', 'in', 'µm', 'ft']);
export const isLengthUnit = (u) => LENGTH_UNITS.has(u);

/** Check one unit string. Returns null when fine, or { suggestion } when not. */
export function checkUnit(unit) {
  const u = String(unit).trim();
  if (u === '' || /^[-–—]$/.test(u)) return null;
  if (KNOWN_UNITS.has(u)) return null;
  // Split a compound unit such as "mV/V" or "µV/√Hz" into its parts, keeping the separators.
  const parts = u.split(/([/·*⋅ ×]+)/);
  let bad = false;
  const fixed = parts.map((t, i) => {
    if (i % 2 === 1) return t;
    const bare = t.replace(/^√/, '').replace(/\^?[²³⁻\d]+$/u, '') || t;
    if (KNOWN_UNITS.has(t) || KNOWN_UNITS.has(bare)) return t;
    bad = true;
    return SLIPS[bare] ? t.replace(bare, SLIPS[bare]) : t;
  });
  if (!bad) return null;
  const suggestion = fixed.join('');
  return { suggestion: suggestion !== u ? suggestion : null };
}
