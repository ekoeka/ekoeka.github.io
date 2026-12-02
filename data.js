// Shared CSV and fetch helpers for the static portfolio pages.
const SHEET_BASE = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSc3E3Xzu3FiwgF-f-HBLtafqvZr60_yGffzZFrs4wt_GQZaMym4xVYl9Sil2bA5giQvDaYcvOuimwq/pub?gid=';
const SHEET_IDS = Object.freeze({projects: 0, education: 311794023, skills: 1750646490, experience: 749679957, achievements: 1658675797, courses: 1569371373});
function sheetURL(type) {
  if (!Object.hasOwn(SHEET_IDS, type)) throw new Error('Unknown sheet');
  return SHEET_BASE + SHEET_IDS[type] + '&single=true&output=csv';
}

function parseCSVWithHeader(input) {
  if (typeof input !== 'string') throw new Error('CSV input must be text');
  const source = input.replace(/^\uFEFF/, '');
  if (!source.trim()) return {header: [], rows: []};
  const rows = []; let row = [], field = '', quoted = false, closed = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') { quoted = false; closed = true; }
      else field += ch;
    } else if (closed && ch !== ',' && ch !== '\n' && ch !== '\r') throw new Error('Malformed CSV: text after quote');
    else if (ch === '"' && field === '') quoted = true;
    else if (ch === '"') throw new Error('Malformed CSV: unexpected quote');
    else if (ch === ',') { row.push(field); field = ''; closed = false; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && source[i + 1] === '\n') i++;
      row.push(field); field = ''; closed = false;
      if (row.some(value => value !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (quoted) throw new Error('Malformed CSV: unclosed quoted field');
  row.push(field); if (row.some(value => value !== '')) rows.push(row);
  if (!rows.length) return {header: [], rows: []};
  const width = rows[0].length;
  if (rows.some(value => value.length !== width)) throw new Error('Malformed CSV: inconsistent column count');
  return {header: rows[0], rows: rows.slice(1)};
}


function parseCSV(input) { return parseCSVWithHeader(input).rows; }

function optionalColumns(header, offset) {
  const names = header.slice(offset).map(name => name.trim().toLowerCase());
  return (row, name) => {
    const key = name.toLowerCase();
    const index = names.indexOf(key);
    return index < 0 || index !== names.lastIndexOf(key) ? "" : (row[offset + index] || "").trim();
  };
}

async function fetchSheet(url, timeout = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try { const response = await fetch(url, {signal: controller.signal}); if (!response.ok) throw new Error('HTTP ' + response.status); return parseCSVWithHeader(await response.text()); }
  finally { clearTimeout(timer); }
}
async function fetchCSV(url, timeout) { return (await fetchSheet(url, timeout)).rows; }

function safeURL(value) {
  if (!value || !value.trim()) return '';
  try { const url = new URL(value.trim()); return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : ''; } catch (_) { return ''; }
}
function projectIndex(id, length) {
  if (!/^(0|[1-9]\d*)$/.test(id || '')) return -1;
  const number = Number(id); return Number.isSafeInteger(number) && number < length ? number : -1;
}
// A title is the only existing project field usable as an identifier without
// changing the sheet schema. Ambiguous titles must never resolve silently.
function projectByTitle(title, rows) {
  if (!title || !title.trim()) return -1;
  const matches = rows.map((row, index) => row[0] === title ? index : -1).filter(index => index >= 0);
  return matches.length === 1 ? matches[0] : -1;
}
function validRow(type, row) {
  const required = type === 'skills' ? 1 : 0;
  return Array.isArray(row) && typeof row[required] === 'string' && !!row[required].trim();
}
if (typeof module !== 'undefined') module.exports = {parseCSV, parseCSVWithHeader, fetchCSV, fetchSheet, optionalColumns, safeURL, projectIndex, projectByTitle, validRow, sheetURL};

const PROJECT_STATUSES = ['Completed', 'In Progress', 'Prototype', 'Research', 'Concept', 'Archived'];
function projectRecords(header, rows) {
  const optional = optionalColumns(header, 9);
  return rows.map((row, index) => {
    const category = optional(row, 'Category');
    const status = optional(row, 'Status').toLowerCase();
    return {
      row, index, id: optional(row, 'Project ID'),
      images: (row[3] || '').split('|').map(safeURL).filter(Boolean),
      cover: safeURL(optional(row, 'Cover Image')),
      categories: (category || row[6] || '').split('|').map(value => value.trim()).filter(Boolean),
      technologies: optional(row, 'Technologies'),
      status: PROJECT_STATUSES.find(value => value.toLowerCase() === status) || '',
      optional: name => optional(row, name)
    };
  }).filter(project => validRow('projects', project.row));
}
function projectHref(project, projects, rows) {
  const {row, id, index} = project;
  if (id && projects.filter(item => item.id === id).length === 1) return 'detail.html?pid=' + encodeURIComponent(id);
  if (projectByTitle(row[0], rows) === index) return 'detail.html?project=' + encodeURIComponent(row[0]);
  return 'detail.html?id=' + index + '&title=' + encodeURIComponent(row[0]);
}
function resolveProject(params, projects, rows) {
  if (params.has('pid')) {
    const matches = projects.filter(project => project.id && project.id === params.get('pid'));
    return matches.length === 1 ? matches[0] : undefined;
  }
  const index = params.has('project') ? projectByTitle(params.get('project'), rows) : projectIndex(params.get('id'), rows.length);
  return projects.find(project => project.index === index && (!params.has('title') || project.row[0] === params.get('title')));
}
if (typeof module !== 'undefined') Object.assign(module.exports, {projectRecords, projectHref, resolveProject});
