#!/usr/bin/env node
// NAI 画师串体检：查名 / 权重 / 结构 / 压制位。支持组权重（1.5::artist:a, artist:b::）。
// 用法：node check-string.mjs "<整条画风串或画师串>"
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const names = new Set(
  readFileSync(join(here, 'artist_names_n5.txt'), 'utf8')
    .split(/\r?\n/).map(s => s.trim().toLowerCase()).filter(Boolean)
);

const raw = process.argv.slice(2).join(' ');
if (!raw.trim()) {
  console.log('usage: node check-string.mjs "<artist string>"');
  process.exit(2);
}

// 拆顶层逗号：花括号与 :: 权重对都算嵌套，组权重里的逗号不拆
function splitTop(s) {
  const out = []; let depth = 0, inWeight = false, cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '{') depth++;
    else if (c === '}') depth = Math.max(0, depth - 1);
    else if (c === ':' && s[i + 1] === ':') {
      if (depth === 0) inWeight = !inWeight;
      cur += '::'; i++; continue;
    }
    if (c === ',' && depth === 0 && !inWeight) { out.push(cur); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

const issues = [];
const artists = [];   // {name, w, explicit}
const suppress = [];  // {inner, w}
const other = [];

const pcs = raw.match(/::/g) || [];
if (pcs.length % 2) issues.push('`::` 个数为奇数，有未闭合的权重');

for (const t0 of splitTop(raw)) {
  const t = t0.trim();
  if (!t) continue;

  let w = null, inner = t, closed = true;
  const m = t.match(/^(-?\d+(?:\.\d+)?)?\s*::\s*([\s\S]*?)\s*::\s*$/);
  if (m) {
    if (m[1] !== undefined) w = parseFloat(m[1]);
    inner = m[2];
  } else if (/^-?\d+(?:\.\d+)?\s*::/.test(t)) {
    const mt = t.match(/^(-?\d+(?:\.\d+)?)\s*::\s*/);
    w = parseFloat(mt[1]);
    inner = t.slice(mt[0].length);
    closed = false;
    issues.push(`权重未闭合: ${t.slice(0, 70)}`);
  }

  const isNeg = w !== null && w < 0;
  const isCollaboration = /artist\s*collaboration/i.test(inner);
  if (isNeg || isCollaboration) {
    suppress.push({ inner: inner.replace(/\s+/g, ' ').trim(), w });
    continue;
  }

  let foundAny = false;
  for (const piece of inner.split(',')) {
    const p0 = piece.trim();
    if (!p0) continue;
    const prefixed = /^artist\s*:/i.test(p0);
    const p = p0.replace(/^artist\s*:\s*/i, '').trim();
    const key = p.toLowerCase();
    if (p && names.has(key)) {
      artists.push({ name: p, w: w ?? 1, explicit: w !== null });
      foundAny = true;
    } else if (prefixed) {
      issues.push(`artist: 后不在 n5 名单（拼写/空格/括号照词典）: ${p}`);
      foundAny = true;
    }
  }
  if (!foundAny && inner.trim()) other.push(t.replace(/\s+/g, ' ').trim());
}

const sumW = artists.reduce((a, b) => a + (b.explicit ? b.w : 1), 0);
const explicitN = artists.filter(a => a.explicit).length;
const dup = new Map();
for (const a of artists) dup.set(a.name.toLowerCase(), (dup.get(a.name.toLowerCase()) || 0) + 1);
for (const [k, c] of dup) if (c > 1) issues.push(`重复画师: ${k}`);
for (const a of artists) if (a.w > 2.5) issues.push(`权重过高 ${a.w}: ${a.name}（社区主锚 1.0–2.0，>2.5 少见）`);

console.log(`画师位: ${artists.length} | 带权重: ${explicitN} | 权重和: ${sumW.toFixed(2)} | 压制位: ${suppress.length} | 其他 tag: ${other.length}`);

if (artists.length >= 2 && sumW > 12) issues.push(`权重和 ${sumW.toFixed(1)} > 12（实测 p75 = 8.5），容易糊`);
if (artists.length > 10) issues.push(`画师位 ${artists.length} > 10，手搭噪声风险高（社区多画师串多为 4–9 位）`);
if (artists.length >= 3 && !suppress.some(s => /artist\s*collaboration/i.test(s.inner))) {
  issues.push('多画师建议单独一行 -2::artist collaboration::（社区常见 -1~-3）');
}
if (!suppress.some(s => /flat color/i.test(s.inner)) && artists.length >= 4) {
  console.log('提示：多画师常配 -1::flat color:: 防被拉平');
}

if (issues.length) {
  console.log('\n问题：');
  for (const i of issues) console.log(' - ' + i);
  process.exit(1);
}
console.log('\nOK：名字、权重、结构通过');
