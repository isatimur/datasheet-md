// Validate a datasheet document. Zero dependencies: this mirrors
// schema/datasheet-md.schema.json, and test/engine.test.mjs keeps the two in step.
// Errors block rendering. Warnings tell the author about numbers that look wrong.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { charCount, toNumber } from './text.mjs';
import { LABEL_KEYS } from './labels.mjs';
import { checkUnit, isLengthUnit } from './units.mjs';

export const LIMITS = {
  company: 60,
  product: 80,
  partNumber: 40,
  subtitle: 160,
  category: 40,
  revision: 12,
  date: 24,
  docNumber: 40,
  status: 30,
  description: 700,
  notice: 500,
};
export const REQUIRED = ['company', 'product', 'partNumber', 'revision', 'date'];
export const LIST_LIMITS = { features: 12, specs: 60, ordering: 20, revisions: 20 };
export const ITEM_LIMITS = {
  feature: 140,
  parameter: 80,
  group: 60,
  value: 24,
  unit: 16,
  conditions: 120,
  orderPart: 40,
  orderDescription: 120,
  orderNotes: 80,
  revision: 12,
  revisionDate: 24,
  changes: 200,
  weight: 24,
  note: 120,
  label: 40,
};
const FIELDS = ['$schema', ...Object.keys(LIMITS), 'features', 'specs', 'dimensions', 'ordering', 'revisions', 'labels', 'theme', 'paper', 'lang'];
const SPEC_FIELDS = ['group', 'parameter', 'min', 'typ', 'max', 'unit', 'conditions'];
const DIM_FIELDS = ['width', 'height', 'depth', 'unit', 'shape', 'radius', 'weight', 'note'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DIM = 100000;

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Check a document. Returns { errors, warnings }. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!isObject(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  const text = (where, value, max, { required = false } = {}) => {
    if (value === undefined) {
      if (required) errors.push(`${where} is required`);
      return false;
    }
    if (typeof value !== 'string') {
      errors.push(`${where} must be text`);
      return false;
    }
    if (required && value.trim() === '') errors.push(`${where} is required and must be non-empty text`);
    if (charCount(value) > max) errors.push(`${where} has ${charCount(value)} characters; the limit is ${max}`);
    return true;
  };

  for (const key of Object.keys(doc)) {
    if (!FIELDS.includes(key)) errors.push(`unknown field "${key}" (allowed: ${FIELDS.slice(1).join(', ')})`);
  }
  if (doc.$schema !== undefined && typeof doc.$schema !== 'string') errors.push('"$schema" must be text');
  for (const [key, max] of Object.entries(LIMITS)) text(`"${key}"`, doc[key], max, { required: REQUIRED.includes(key) });

  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) {
    errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  } else if (doc.theme !== undefined && typeof doc.theme !== 'string') errors.push('"theme" must be text');
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) {
    errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  } else if (doc.paper !== undefined && typeof doc.paper !== 'string') errors.push('"paper" must be text');
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) {
    errors.push(`"lang" is "${doc.lang}"; use a language tag such as "en", "de" or "ar"`);
  } else if (doc.lang !== undefined && typeof doc.lang !== 'string') errors.push('"lang" must be text');
  if (typeof doc.date === 'string' && doc.date.trim() && !ISO_DATE.test(doc.date)) {
    warnings.push(`"date" is "${doc.date}"; engineers read 2026-03-14 without a doubt`);
  }

  // Lists.
  for (const key of ['features', 'specs', 'ordering', 'revisions']) {
    if (doc[key] === undefined) continue;
    if (!Array.isArray(doc[key])) errors.push(`"${key}" must be a list`);
    else if (doc[key].length > LIST_LIMITS[key]) errors.push(`"${key}" has ${doc[key].length} items; the limit is ${LIST_LIMITS[key]}`);
  }

  if (Array.isArray(doc.features)) {
    doc.features.forEach((f, i) => text(`features[${i}]`, f, ITEM_LIMITS.feature, { required: true }));
  }

  if (Array.isArray(doc.specs)) doc.specs.forEach((row, i) => checkSpecRow(row, i, errors, warnings, text));
  if (Array.isArray(doc.ordering)) checkOrdering(doc.ordering, errors, warnings, text);
  if (Array.isArray(doc.revisions)) checkRevisions(doc, errors, warnings, text);
  if (doc.dimensions !== undefined) checkDimensions(doc.dimensions, errors, text);

  if (doc.labels !== undefined) {
    if (!isObject(doc.labels)) errors.push('"labels" must be an object');
    else {
      for (const [k, v] of Object.entries(doc.labels)) {
        if (!LABEL_KEYS.includes(k)) errors.push(`labels: unknown key "${k}" (allowed: ${LABEL_KEYS.join(', ')})`);
        else text(`labels.${k}`, v, ITEM_LIMITS.label, { required: true });
      }
    }
  }
  return { errors, warnings };
}

function checkSpecRow(row, i, errors, warnings, text) {
  const at = `specs[${i}]`;
  if (!isObject(row)) return void errors.push(`${at} must be an object`);
  for (const key of Object.keys(row)) {
    if (!SPEC_FIELDS.includes(key)) errors.push(`${at}: unknown field "${key}" (allowed: ${SPEC_FIELDS.join(', ')})`);
  }
  if (row.group !== undefined) {
    text(`${at}.group`, row.group, ITEM_LIMITS.group, { required: true });
    if (Object.keys(row).some((k) => k !== 'group')) errors.push(`${at}: a group row holds only "group"; put the other fields in their own row`);
    return;
  }
  text(`${at}.parameter`, row.parameter, ITEM_LIMITS.parameter, { required: true });
  text(`${at}.unit`, row.unit, ITEM_LIMITS.unit);
  text(`${at}.conditions`, row.conditions, ITEM_LIMITS.conditions);
  const name = typeof row.parameter === 'string' && row.parameter ? `${at} "${row.parameter}"` : at;
  let any = false;
  for (const key of ['min', 'typ', 'max']) {
    const v = row[key];
    if (v === undefined) continue;
    any = true;
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) errors.push(`${at}.${key} must be a finite number or text`);
    } else if (typeof v !== 'string' || v.trim() === '') errors.push(`${at}.${key} must be a number or non-empty text`);
    else if (charCount(v) > ITEM_LIMITS.value) errors.push(`${at}.${key} has ${charCount(v)} characters; the limit is ${ITEM_LIMITS.value}`);
  }
  if (!any) warnings.push(`${name} has no min, typ or max value`);
  const [min, typ, max] = ['min', 'typ', 'max'].map((k) => toNumber(row[k]));
  if (min !== null && max !== null && min > max) warnings.push(`${name}: min ${row.min} is larger than max ${row.max}`);
  else {
    if (typ !== null && min !== null && typ < min) warnings.push(`${name}: typ ${row.typ} is below min ${row.min}`);
    if (typ !== null && max !== null && typ > max) warnings.push(`${name}: typ ${row.typ} is above max ${row.max}`);
  }
  const numeric = [min, typ, max].some((n) => n !== null);
  if (typeof row.unit === 'string') {
    const bad = checkUnit(row.unit);
    if (bad) warnings.push(`${name}: unit "${row.unit}" is not one I know${bad.suggestion ? `; did you mean "${bad.suggestion}"?` : ''}`);
  } else if (numeric && row.unit === undefined) {
    warnings.push(`${name} has numbers but no unit; add "unit", or set it to "" when the value has none`);
  }
}

function checkOrdering(rows, errors, warnings, text) {
  const seen = new Set();
  rows.forEach((row, i) => {
    const at = `ordering[${i}]`;
    if (!isObject(row)) return void errors.push(`${at} must be an object`);
    for (const key of Object.keys(row)) {
      if (!['partNumber', 'description', 'notes'].includes(key)) errors.push(`${at}: unknown field "${key}" (allowed: partNumber, description, notes)`);
    }
    text(`${at}.partNumber`, row.partNumber, ITEM_LIMITS.orderPart, { required: true });
    text(`${at}.description`, row.description, ITEM_LIMITS.orderDescription, { required: true });
    text(`${at}.notes`, row.notes, ITEM_LIMITS.orderNotes);
    if (typeof row.partNumber === 'string') {
      if (seen.has(row.partNumber)) warnings.push(`ordering: part number "${row.partNumber}" appears twice`);
      seen.add(row.partNumber);
    }
  });
}

function checkRevisions(doc, errors, warnings, text) {
  doc.revisions.forEach((row, i) => {
    const at = `revisions[${i}]`;
    if (!isObject(row)) return void errors.push(`${at} must be an object`);
    for (const key of Object.keys(row)) {
      if (!['revision', 'date', 'changes'].includes(key)) errors.push(`${at}: unknown field "${key}" (allowed: revision, date, changes)`);
    }
    text(`${at}.revision`, row.revision, ITEM_LIMITS.revision, { required: true });
    text(`${at}.date`, row.date, ITEM_LIMITS.revisionDate, { required: true });
    text(`${at}.changes`, row.changes, ITEM_LIMITS.changes, { required: true });
  });
  if (doc.revisions.length && typeof doc.revision === 'string' && !doc.revisions.some((r) => isObject(r) && r.revision === doc.revision)) {
    warnings.push(`the revision history has no entry for the current revision "${doc.revision}"`);
  }
}

function checkDimensions(d, errors, text) {
  if (!isObject(d)) return void errors.push('"dimensions" must be an object');
  for (const key of Object.keys(d)) {
    if (!DIM_FIELDS.includes(key)) errors.push(`dimensions: unknown field "${key}" (allowed: ${DIM_FIELDS.join(', ')})`);
  }
  if (d.shape !== undefined && !['box', 'cylinder'].includes(d.shape)) errors.push('dimensions.shape must be "box" or "cylinder"');
  const cylinder = d.shape === 'cylinder';
  const need = cylinder ? ['width', 'height'] : ['width', 'height', 'depth'];
  for (const key of need.concat(d.radius === undefined ? [] : ['radius'])) {
    const v = d[key];
    const min = key === 'radius' ? 0 : Number.MIN_VALUE;
    if (typeof v !== 'number' || !Number.isFinite(v) || v < min || v > MAX_DIM) {
      errors.push(`dimensions.${key} must be a number ${key === 'radius' ? 'from 0' : 'above 0'} up to ${MAX_DIM}${v === undefined ? ' (it is missing)' : ''}`);
    }
  }
  if (cylinder && d.depth !== undefined) errors.push('dimensions.depth does not apply to a cylinder; width is its diameter');
  if (d.unit !== undefined && (typeof d.unit !== 'string' || !isLengthUnit(d.unit))) errors.push('dimensions.unit must be one of: mm, cm, m, in, µm, ft');
  text('dimensions.weight', d.weight, ITEM_LIMITS.weight);
  text('dimensions.note', d.note, ITEM_LIMITS.note);
}
