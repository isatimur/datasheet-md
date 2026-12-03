// Every fixed word on the page. A document can replace any of them with its
// own "labels" object, so a datasheet can speak any language.

export const DEFAULT_LABELS = {
  description: 'Description',
  features: 'Features',
  specs: 'Key specifications',
  dimensions: 'Dimensions',
  ordering: 'Ordering information',
  revisions: 'Revision history',
  parameter: 'Parameter',
  min: 'Min',
  typ: 'Typ',
  max: 'Max',
  unit: 'Unit',
  conditions: 'Conditions',
  partNumber: 'Part number',
  orderDescription: 'Description',
  notes: 'Notes',
  revision: 'Rev.',
  date: 'Date',
  changes: 'Changes',
  page: 'Page',
  of: 'of',
  width: 'Width',
  height: 'Height',
  depth: 'Depth',
  diameter: 'Diameter',
  weight: 'Weight',
  front: 'Front',
  side: 'Side',
  top: 'Top',
  continued: 'continued',
  document: 'Doc.',
};
export const LABEL_KEYS = Object.keys(DEFAULT_LABELS);

/** The labels for a document: defaults plus its own words. */
export function labelsFor(doc) {
  const out = { ...DEFAULT_LABELS };
  for (const [k, v] of Object.entries(doc.labels || {})) if (k in out && typeof v === 'string' && v.trim()) out[k] = v;
  return out;
}
