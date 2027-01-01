/**
 * NAI 法典检索：查画师风格归属、查画法/构图/光影 tag、查法典条目。
 *
 * 用法：
 *   node query.mjs style <画师名>            # 该画师所属子风格 + 实测串统计
 *   node query.mjs stylegroup <子风格关键词>  # 某子风格下的实测画师池
 *   node query.mjs tag <关键词> [--limit 20] # 在渡鸦构图鉴里查 tag（中文/英文均可）
 *   node query.mjs codex <关键词> [--limit 10] # 在所长 N5 法典条目里查
 *   node query.mjs pack <关键词> [--limit 5]  # 在社区 4096 条图包里查
 *   node query.mjs strings <关键词>          # 在 1564 条实测画师串里查（按画师名或条目 id）
 *   node query.mjs groups <关键词>          # 在画风组词典 1659 条复合画师串里查
 *
 * 数据都在 ../data/ 下，首次加载会读 JSON（pack 约 11MB，稍慢）。
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, '..', 'data');
const load = (f) => JSON.parse(readFileSync(join(dataDir, f), 'utf8'));

const args = process.argv.slice(2);
const cmd = args[0];
const kw = args[1] ?? '';
const limitArg = args.indexOf('--limit');
const limit = limitArg >= 0 ? Number(args[limitArg + 1]) || 10 : 10;

if (!cmd) {
  console.log('usage: node query.mjs <style|stylegroup|tag|codex|pack|strings|groups> <keyword> [--limit N]');
  process.exit(2);
}

const norm = (s) => String(s ?? '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
const hit = (text, k) => norm(text).includes(norm(k));

function statLine(st) {
  const p = (v) => Math.round(v * 100) / 100;
  return `出现 ${st.count} 次｜平均权重 ${p(st.avgW)}｜最高权重 ${st.maxW}｜在 n5 名册: ${st.inN5 ? '是' : '否 ⚠'}`;
}

function artistIndex() {
  const raw = load('artist_index_n5.json');
  const byNorm = new Map();
  for (const [k, v] of Object.entries(raw)) byNorm.set(k, v);
  return { raw, byNorm };
}

function cmdStyle() {
  const { raw, byNorm } = artistIndex();
  let found = null;
  for (const [k, v] of byNorm) if (k === norm(kw)) found = v;
  if (!found) {
    // 模糊前缀
    const near = [...byNorm.entries()].filter(([k]) => k.includes(norm(kw))).slice(0, 12);
    if (!near.length) { console.log(`名册里没找到画师「${kw}」（用 artist_names_n5.txt 确认拼写）。`); return; }
    console.log(`没找到精确匹配「${kw}」，接近的有：`);
    for (const [k, v] of near) console.log(`  ${v.name} — ${v.groups.join(' / ')}｜${statLine(v)}`);
    return;
  }
  console.log(`## ${found.name}`);
  console.log('子风格：' + (found.groups.length ? found.groups.join(' / ') : '（无标注）'));
  console.log(statLine(found));
  console.log('查名用全名（空格/括号照抄）：' + JSON.stringify(found.name));
}

function cmdStyleGroup() {
  const tax = load('style_taxonomy.json');
  const k = norm(kw);
  const subs = tax.substyles.filter((s) => norm(s.name).includes(k) || norm(s.parent).includes(k));
  if (!subs.length) { console.log('没有匹配的子风格：' + kw); return; }
  for (const s of subs) {
    console.log(`## ${s.name}（${s.parent}｜${s.size} 人）`);
    console.log(s.desc);
    console.log(s.top.map((t) => `  ${t.name}｜出现 ${t.count}｜均权 ${t.avgW}｜最高 ${t.maxW}${t.inN5 ? '' : ' ⚠名册无'}`).join('\n') || '  （该组无实测画师）');
    console.log('');
  }
}

function cmdTag() {
  const raven = load('raven_curated.json');
  const pool = raven.filter((e) => hit(e.t + ' ' + (e.p || []).join(' ') + ' ' + e.tags + ' ' + (e.note || ''), kw)).slice(0, limit);
  if (!pool.length) { console.log('渡鸦构图鉴里没查到：' + kw); return; }
  for (const e of pool) {
    console.log(`- ${e.t}｜\`${e.tags}\`｜${(e.p || []).join('/')}${e.note ? '｜' + e.note : ''}`);
  }
}

function cmdCodex() {
  const s = load('suozhang_nai5.json');
  const pool = s.filter((e) => hit(e.title + ' ' + (e.path || []).join(' ') + ' ' + e.tags + ' ' + (e.negative || ''), kw)).slice(0, limit);
  if (!pool.length) { console.log('所长 N5 法典 433 条里没查到：' + kw); return; }
  for (const e of pool) {
    console.log(`## ${e.title}（${(e.path || []).join('/')}）`);
    console.log(String(e.tags || '').slice(0, 700));
    if ((e.characterPrompts || []).length) {
      console.log('  角色栏：' + e.characterPrompts.map((c) => `[${c.label}] ${String(c.prompt || '').slice(0, 200)}`).join(' | '));
    }
    if (e.negative) console.log('  negative：' + String(e.negative).slice(0, 200));
  }
}

function cmdPack() {
  const p = load('nai5_community_pack.json');
  const pool = p.filter((e) => hit(e.title + ' ' + (e.path || []).join(' ') + ' ' + e.tags + ' ' + (e.characterPrompts || []).map((c) => c.prompt).join(' '), kw)).slice(0, limit);
  if (!pool.length) { console.log('社区图包里没查到：' + kw); return; }
  for (const e of pool) {
    console.log(`## ${e.title}（${(e.path || []).join('/')}｜${e.rating || ''}）`);
    console.log(String(e.tags || '').replace(/\s+/g, ' ').slice(0, 600));
    for (const c of e.characterPrompts || []) console.log(`  [${c.label}] ${String(c.prompt || '').replace(/\s+/g, ' ').slice(0, 250)}`);
  }
}

function cmdStrings() {
  const strs = load('artist_strings_n5_compact.json');
  const k = norm(kw);
  const pool = strs.filter((s) => norm(s.id).includes(k) || s.items.some((it) => norm(it[0]) === k)).slice(0, limit || 10);
  if (!pool.length) { console.log('实测画师串里没查到：' + kw); return; }
  for (const s of pool) {
    console.log(`## ${s.id}`);
    console.log(s.items.map((it) => `${it[1]}::artist:${it[0]}::`).join(', '));
  }
}

function cmdGroups() {
  const g = load('style_groups_1659.json');
  const pool = g.filter((e) => hit(e.title + ' ' + (e.path || []).join(' ') + ' ' + e.tags, kw)).slice(0, limit || 10);
  if (!pool.length) { console.log('画风组词典 1659 条里没查到：' + kw); return; }
  for (const e of pool) {
    console.log(`## ${e.title}（${(e.path || []).join('/')}）`);
    console.log(String(e.tags || '').replace(/\s+/g, ' ').slice(0, 700));
  }
}

switch (cmd) {
  case 'style': cmdStyle(); break;
  case 'stylegroup': cmdStyleGroup(); break;
  case 'tag': cmdTag(); break;
  case 'codex': cmdCodex(); break;
  case 'pack': cmdPack(); break;
  case 'strings': cmdStrings(); break;
  case 'groups': cmdGroups(); break;
  default: console.log('unknown command: ' + cmd);
}
