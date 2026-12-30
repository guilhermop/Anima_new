import './style.css';
import ic_menu from 'lucide-static/icons/menu.svg?raw';
import ic_x from 'lucide-static/icons/x.svg?raw';
import ic_ghost from 'lucide-static/icons/ghost.svg?raw';
import ic_chevron_left from 'lucide-static/icons/chevron-left.svg?raw';
import ic_chevron_right from 'lucide-static/icons/chevron-right.svg?raw';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/cinzel/700.css';
import ic_scroll_text from 'lucide-static/icons/scroll-text.svg?raw';
import ic_dumbbell from 'lucide-static/icons/dumbbell.svg?raw';
import ic_users from 'lucide-static/icons/users.svg?raw';
import ic_swords from 'lucide-static/icons/swords.svg?raw';
import ic_flame from 'lucide-static/icons/flame.svg?raw';
import ic_sparkles from 'lucide-static/icons/sparkles.svg?raw';
import ic_route from 'lucide-static/icons/route.svg?raw';
import ic_brain from 'lucide-static/icons/brain.svg?raw';
import ic_badge_plus from 'lucide-static/icons/badge-plus.svg?raw';
import ic_backpack from 'lucide-static/icons/backpack.svg?raw';
import ic_graduation_cap from 'lucide-static/icons/graduation-cap.svg?raw';
import ic_moon_star from 'lucide-static/icons/moon-star.svg?raw';
import ic_user from 'lucide-static/icons/user.svg?raw';
import ic_sun from 'lucide-static/icons/sun.svg?raw';
import ic_moon from 'lucide-static/icons/moon.svg?raw';
import ic_printer from 'lucide-static/icons/printer.svg?raw';
import ic_download from 'lucide-static/icons/download.svg?raw';
import ic_upload from 'lucide-static/icons/upload.svg?raw';
import ic_rotate_ccw from 'lucide-static/icons/rotate-ccw.svg?raw';
import ic_coins from 'lucide-static/icons/coins.svg?raw';
import ic_shield from 'lucide-static/icons/shield.svg?raw';
import ic_scale from 'lucide-static/icons/scale.svg?raw';
import ic_package_open from 'lucide-static/icons/package-open.svg?raw';
import classes from './classes.json';
import vantagens from './vantagens.json';
import habs from './habilidades.json';
import racas from './racas.json';
import elanData from './elan.json';
import magia from './magia.json';
import equip from './equip.json';
import legado from './legacy.json';
import elanfx from './elanfx.json';
import kiabil from './kiabil.json';
import meta from './metamagia.json';
const SKS = habs as { id: string; nome: string; g: string; a: string }[];

const ICONS: Record<string, string> = { menu: ic_menu, x: ic_x, ghost: ic_ghost, 'chevron-left': ic_chevron_left, 'chevron-right': ic_chevron_right, 'scroll-text': ic_scroll_text, 'dumbbell': ic_dumbbell, 'users': ic_users, 'swords': ic_swords, 'flame': ic_flame, 'sparkles': ic_sparkles, 'route': ic_route, 'brain': ic_brain, 'badge-plus': ic_badge_plus, 'backpack': ic_backpack, 'graduation-cap': ic_graduation_cap, 'moon-star': ic_moon_star, 'user': ic_user, 'sun': ic_sun, 'moon': ic_moon, 'printer': ic_printer, 'download': ic_download, 'upload': ic_upload, 'rotate-ccw': ic_rotate_ccw, 'coins': ic_coins, 'shield': ic_shield, 'scale': ic_scale, 'package-open': ic_package_open };
const ico = (n: string, cls = 'h-4 w-4') => (ICONS[n] ?? '').replace(/<!--[\s\S]*?-->/, '').replace(/class="[^"]*"/, `class="${cls}" aria-hidden="true"`);
const TAB_ICON: Record<string, string> = { inv: 'ghost', sheet: 'scroll-text', atr: 'dumbbell', raca: 'users', cmb: 'swords', ki: 'flame', mag: 'sparkles', via: 'route', sob: 'brain', vant: 'badge-plus', eq: 'backpack', sec: 'graduation-cap', elan: 'moon-star' };
const BONUS = [0, -30, -20, -10, -5, 0, 5, 5, 10, 10, 15, 20, 20, 25, 25, 30, 35, 35, 40, 40, 45];
const bonus = (v: number) => BONUS[Math.min(20, Math.max(1, v))];
const ATTRS: [string, string][] = [['agi', 'Agility'], ['con', 'Constitution'], ['des', 'Dexterity'], ['for', 'Strength'], ['int', 'Intelligence'], ['per', 'Perception'], ['pod', 'Power'], ['von', 'Willpower']];
const COMBATE: [string, string, string][] = [['atk', 'Attack', 'des'], ['par', 'Block', 'des'], ['esq', 'Dodge', 'agi'], ['arm', 'Wear Armor', 'for']];
const SOBRE: [string, string][] = [['psi', 'Psychic Projection']];
const ZEON = [5, 20, 40, 55, 70, 85, 95, 110, 120, 135, 150, 160, 175, 185, 200, 215, 225, 240, 250, 265];
const zeonBase = (v: number) => ZEON[clampN(v) - 1];
const actBase = (v: number) => (v <= 4 ? 0 : v <= 7 ? 5 : v <= 11 ? 10 : v <= 14 ? 15 : v === 15 ? 20 : v <= 17 ? 25 : v <= 19 ? 30 : 35);
const ABR = (k: string) => ({ agi: 'AGI', con: 'CON', des: 'DEX', for: 'STR', int: 'INT', per: 'PER', pod: 'POW', von: 'WIL' } as Record<string, string>)[k] ?? k.toUpperCase();
const clampN = (v: number) => Math.min(20, Math.max(1, v));
// [key, name, step, bonus attribute]
const MAG: [string, string, number, string][] = [['zeon', 'Zeon', 5, ''], ['act', 'ACT (Zeon Accumulation)', 1, ''], ['reg', 'Zeon Regeneration', 1, ''], ['via', 'Magic Level', 1, ''], ['mag', 'Magic Projection', 5, 'des'], ['conv', 'Summon', 5, 'pod'], ['dom', 'Dominate', 5, 'von'], ['ata', 'Bind', 5, 'pod'], ['des', 'Banish', 5, 'von']];
const MAGK = MAG.map(m => m[0]);
const SEC: [string, string][] = [['atl', 'Athletic'], ['soc', 'Social'], ['per', 'Perceptive'], ['int', 'Intellectual'], ['vig', 'Vigor'], ['sub', 'Subterfuge'], ['cre', 'Creative']];
const DEUSES: Record<string, string[]> = { Beryl: ['Azrael', 'Barakiel', 'Edamiel', 'Gabriel', 'Rafael', 'Mikael', 'Uriel'], Shajad: ['Abbadon', 'Erebus', 'Eriol', 'Meseguis', 'Jedah', 'Noah', 'Zemial'] };
const KIA = ATTRS.filter(([k]) => ['agi', 'con', 'des', 'for', 'pod', 'von'].includes(k));
const kiBase = (v: number) => (v <= 10 ? v : 10 + 2 * (v - 10));
const acuBase = (v: number) => (v <= 9 ? 1 : v <= 12 ? 2 : v <= 15 ? 3 : 4);
const TABS: [string, string][] = [['sheet', 'Sheet'], ['atr', 'Attributes'], ['raca', 'Race'], ['cmb', 'Combat'], ['ki', 'Ki'], ['mag', 'Magic'], ['via', 'Paths'], ['sob', 'Psychic'], ['inv', 'Invocations'], ['vant', 'Advantages'], ['eq', 'Equipment'], ['sec', 'Secondary'], ['elan', 'Elan']];

interface Efeito { nome: string; dif: string; custo: string; atk: string; def: string; acao: string; efeito: string; dur: string; desc: string }
interface Invoc { nome: string; resumo: string; pacto: string; aparencia: string; difInicial: string; custoInicial: string; efeitos: Efeito[] }
interface Vent { id: string; c: number; o?: string }
interface State { nome: string; nivel: number; classe: string; at: Record<string, number>; pts: Record<string, number>; vida: number; elan: Record<string, number>; vent: Vent[]; nat: Record<string, number>; raca: string; sexo: string; dons: string[]; vias: { id: string; n: number }[]; livres: Record<string, string>; ouro: number[]; eq: { t: string; id: string; w?: boolean }[]; custom: { nome: string; tipo: string; bonus: number; desc: string }[]; invoc: Invoc[]; avatar: string; pcExtra: number; donOpt: Record<string, string>; natAb: string[][]; novel: string[][]; kiHab: string[]; esf: number[] }
const novo = (): State => ({ nome: '', nivel: 1, classe: 'guerrero', at: Object.fromEntries(ATTRS.map(([k]) => [k, 5])), pts: {}, vida: 0, elan: {}, vent: [], nat: {}, raca: 'RAZA_HUMANO', sexo: 'h', dons: [], vias: [], livres: {}, ouro: [0, 0, 0], eq: [], custom: [], invoc: [], avatar: '', pcExtra: 0, donOpt: {}, natAb: [], novel: [], kiHab: [], esf: [] });
const KEY = 'anima-forge';
let s: State = { ...novo(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
let tab = 'sheet', lastTab = '', menuOpen = false, vsub = 'v', busca = '', esub = 'a';
const open = new Set<string>();
type V = (typeof vantagens)[number];
const vById = (id: string) => vantagens.find(v => v.id === id) as V;
const pool = (v: V) => (v.grupo === 'GRUPO_DON' ? 'd' : v.grupo === 'GRUPO_PSIQUICAS' ? 'p' : v.grupo === 'GRUPO_TRASFONDO' ? 't' : 'g');
function pcs(l: Vent[]) {
  const P: Record<string, number> = { g: 3 + s.pcExtra, d: 0, p: 0, t: 0 };
  for (const x of l) { const v = vById(x.id); if (v.dis) P[pool(v)] -= x.c; }
  for (const x of l) {
    const v = vById(x.id); if (v.dis) continue;
    const k = pool(v), tomar = Math.min(x.c, Math.max(0, P[k]));
    P[k] -= tomar; P.g -= x.c - tomar;
  }
  return P;
}
function motivo(v: V, c: number): string {
  const l = [...s.vent, { id: v.id, c }], tem = (id: string) => s.vent.some(x => x.id === id);
  if (v.rep === 'no' && tem(v.id)) return 'Already acquired';
  if (v.inc.some(tem) || s.vent.some(x => vById(x.id).inc.includes(v.id))) return 'Incompatible with something already chosen';
  if (v.dis && s.vent.filter(x => vById(x.id).dis).length >= 3) return 'Maximum of 3 disadvantages';
  if (!v.dis && pcs(l).g < 0) return 'Not enough CP';
  return '';
}

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const C = () => classes.find(c => c.id === s.classe) ?? classes[0];
const K = () => C() as unknown as Record<string, number>;
const total = () => 600 + 100 * (s.nivel - 1);
const PRECO: Record<string, () => number> = { cm: () => 1, zeon: () => K().zeon / 5, act: () => K().costeACT, reg: () => K().costeACT / 2, via: () => 1 };
const preco = (k: string) => (PRECO[k]?.() ?? (k.startsWith('HB_') ? precoSk(skById(k)) : k.startsWith('ki_') ? K().ki : k.startsWith('acu_') ? K().acum : K()[k] ?? 0));
const custo = (k: string) => preco(k) * (s.pts[k] || 0);
const gasto = (ks: string[]) => ks.reduce((a, k) => a + custo(k), 0);
const KIK = KIA.flatMap(([k]) => ['ki_' + k, 'acu_' + k]);
const CMBK = [...COMBATE.map(c => c[0]), ...KIK, 'cm'];
const todas = [...CMBK, ...MAGK, ...SOBRE.map(c => c[0]), ...SKS.map(h => h.id)];
const dpGasto = () => gasto(todas) + s.vida * K().vidaMult;
const dpLivre = () => total() - dpGasto();
const limCmb = () => Math.floor(K().limCombate * total());
const final = (k: string, atr: string) => (s.pts[k] || 0) + bonus(A(atr)) + inato(k);
const kiTotal = () => KIA.reduce((a, [k]) => a + kiBase(A(k)) + (s.pts['ki_' + k] || 0), 0);
const acuTotal = () => KIA.reduce((a, [k]) => a + acuBase(A(k)) + (s.pts['acu_' + k] || 0), 0);
const ventInato = (k: string) => s.vent.reduce((a, x) => a + (ef(x) === 'usoDeArmadura' && k === 'arm' ? 5 * x.c * s.nivel : ef(x) === 'sentidoDelCombate' && x.o === k ? 5 * s.nivel : ef(x) === 'naturalezaMagica' && k === 'zeon' ? 50 * x.c * s.nivel : ef(x) === 'aprendizajeMagicoGradual' && k === 'via' ? 5 * s.nivel : 0), 0);
const inato = (k: string) => ((C().inato as Record<string, number>)[k] ?? 0) * s.nivel + ventInato(k);
const riqueza = () => s.vent.reduce((a, x) => a + (ef(x) === 'fondosIniciales' ? ({ 1: 2000, 2: 5000, 3: 10000 } as Record<number, number>)[x.c] * 100 : 0), 0);
const natTA = (k: number) => (k === 6 ? 2 * kiFx('energy2') : 0) + s.vent.reduce((a, x) => a + (ef(x) === 'armaduraNatural' ? [2, 2, 2, 2, 2, 2, 0][k] : ef(x) === 'armaduraMistica' ? [0, 0, 0, 0, 0, 0, 4][k] : 0), 0);
const actFinal = () => actBase(A('pod')) + (s.pts.act || 0) + inato('act');
const finalMag = (k: string, atr: string) => {
  const p = s.pts[k] || 0;
  if (k === 'zeon') return zeonBase(A('pod')) + p + inato('zeon');
  if (k === 'act') return actFinal();
  if (k === 'reg') return actBase(A('pod')) + p + inato('reg') + actFinal() + 10 * s.esf.filter(q => nodo(q).s === 'ESFERA_REGENERACION_ZEONICA_AVANZADA').length;
  if (k === 'via') return p + inato('via');
  return p + bonus(A(atr)) + inato(k);
};
const A = (k: string) => {
  let v = s.at[k] + rAt(k) + fxAt(k);
  for (const x of s.vent) {
    if (x.o !== k) continue;
    const e = vById(x.id).ef;
    if (e === 'sumarUnoAUnaCaracteristica') v += 1;
    else if (e === 'restarDosAUnaCaracteristica') v -= 2;
    else if (e === 'cambiarUnaCaracteristicaPorNueve') v = 9;
  }
  if (s.dons.some(d => FX[d]?.divinity)) v = Math.max(v, 10 + rAt(k));
  return clampN(v);
};
const REST: [string, string, string][] = [['RF', 'Physical', 'con'], ['RE', 'Disease', 'con'], ['RV', 'Poison', 'con'], ['RM', 'Magic', 'pod'], ['RP', 'Psychic', 'von']];
const EXC: Record<string, string[]> = { resistenciaFisicaExcepcional: ['RF', 'RE', 'RV'], resistenciaMagicaExcepcional: ['RM'], resistenciaPsiquicaExcepcional: ['RP'] };
const HALF: Record<string, string> = { saludEnfermiza: 'RE', vulnerabilidadMagia: 'RM', debilidadFisica: 'RF', vulnerabilidadVenenos: 'RV' };
const REGEN = [0, 0, 1, 1, 1, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12];
const resist = (r: string, a: string) => {
  const v = 30 + 5 * (s.nivel - 1) + bonus(A(a)) + rRes(r) + fxRes(r) + 20 * kiFx('res20') + s.vent.reduce((t, x) => t + (EXC[vById(x.id).ef]?.includes(r) ? 25 * x.c : 0), 0);
  return s.vent.some(x => HALF[vById(x.id).ef] === r) ? Math.floor(v / 2) : v;
};
const regen = () => REGEN[A('con') - 1] + rReg() + s.vent.reduce((t, x) => t + (vById(x.id).ef === 'aumentaRegeneracion' ? vById(x.id).efv : 0), 0);
const APLICA = new Set(['sumarUnoAUnaCaracteristica', 'restarDosAUnaCaracteristica', 'cambiarUnaCaracteristicaPorNueve', 'aumentaRegeneracion', ...Object.keys(EXC), ...Object.keys(HALF), 'reflejosRapidos', 'reaccionLenta', 'dificilDeMatar', 'usoDeArmadura', 'sentidoDelCombate', 'naturalezaMagica', 'aprendizajeMagicoGradual', 'sentidosAgudos', 'fondosIniciales', 'armaduraNatural', 'armaduraMistica', 'aprendizajeInnato', 'aprendizajeInnatoCampo', 'conocedorTodasMaterias', 'habilidoso', 'aptoEnUnCampo', 'aptoEnUnaMateria', 'sinBonificadorNatural', 'bonificadorNaturalIncrementado']);
const RZ = () => racas.find(r => r.id === s.raca);
const sum = (f: (x: (typeof racas)[number]['tr'][number]) => number) => RZ()?.tr.reduce((a, x) => a + f(x), 0) ?? 0;
const rAt = (k: string) => sum(x => (x.at as unknown as Record<string, number>)[k] || 0);
const rRes = (r: string) => sum(x => (x.res as unknown as Record<string, number>)[r] || 0) + (s.raca === 'RAZA_DUKZARIST' ? ((s.sexo === 'm' ? { RF: 15, RM: 20 } : { RF: 20, RM: 15 }) as Record<string, number>)[r] || 0 : 0);
const rReg = () => sum(x => x.reg);
type EG = (typeof elanData)[number];
type ED = EG['dons'][number];
const elSpent = (g: EG) => g.dons.filter(d => s.dons.includes(d.id)).reduce((a, d) => a + d.c, 0);
const elMotivo = (g: EG, d: ED) => {
  const sync = s.elan[g.nome] || 0, falta = d.req.find(r => !s.dons.includes(r));
  if (sync < d.min) return `Requires synchronization ${d.min}`;
  if (sync - elSpent(g) < d.c) return 'Not enough free synchronization';
  return falta ? 'Requires: ' + (g.dons.find(x => x.id === falta)?.nome ?? falta) : '';
};
const rmDon = (id: string) => {
  s.dons = s.dons.filter(x => x !== id);
  delete s.donOpt[id];
  for (const g of elanData) for (const d of g.dons) if (d.req.includes(id) && s.dons.includes(d.id)) rmDon(d.id);
};
const nodo = (p: number) => meta.nodes.find(n => n.p === p)!;
const temEsf = (id: string) => s.esf.some(p => nodo(p).s === id);
const metaGasto = () => s.esf.reduce((a, p) => a + nodo(p).c, 0);
const nmax = () => (temEsf('ESFERA_ALTA_MAGIA') ? 90 : 80);
const temDon = () => s.vent.some(x => ['don', 'donIncompleto'].includes(ef(x)));
const viaPool = () => (temDon() ? finalMag('via', '') : 0);
const viaOf = (id: string) => magia.vias.find(v => v.id === id)!;
const viaCoste = (i: number) => {
  if (s.vent.some(x => ef(x) === 'magiaOpuesta')) return 1;
  const v = viaOf(s.vias[i].id);
  for (let j = 0; j < i; j++) { const o = viaOf(s.vias[j].id).opp; if (o === v.id || o === 'TODAS_VIAS') return 2; }
  return v.nome === 'Necromancy' && i > 0 ? 2 : 1;
};
const viaGasto = () => s.vias.reduce((a, v, i) => a + v.n * viaCoste(i), 0) + metaGasto();
const limpaLivres = (id: string) => { const n = s.vias.find(v => v.id === id)?.n ?? 0; for (const k of Object.keys(s.livres)) { const [vid, slot] = k.split(':'); if (vid === id && Number(slot) > n) delete s.livres[k]; } };
type Item = { id: string; n: string; p: number[]; w: number; d: string; [k: string]: any };
const catalogo = (t: string) => (t === 'a' ? equip.armas : t === 'r' ? equip.armaduras : equip.equipos) as unknown as Item[];
const itemDe = (x: { t: string; id: string }) => catalogo(x.t).find(i => i.id === x.id)!;
const cobre = (p: number[]) => p[0] * 100 + p[1] * 10 + p[2];
const saldo = () => cobre(s.ouro) + riqueza() - s.eq.reduce((a, x) => a + cobre(itemDe(x).p), 0);
const fmt = (c: number) => `${c < 0 ? '-' : ''}${Math.floor(Math.abs(c) / 100)}g ${Math.floor((Math.abs(c) % 100) / 10)}s ${Math.abs(c) % 10}c`;
const TIPOS = ['Cut', 'Impact', 'Thrust', 'Heat', 'Electricity', 'Cold', 'Energy'];
const GRUPOS_EQ: Record<string, string> = { animales: 'Animals', calzado: 'Footwear', decoracion: 'Decoration', embarcaciones: 'Boats', orfebreria: 'Goldsmithing', raciones: 'Rations', transporte: 'Transport', varios: 'Miscellaneous', venenos: 'Poisons', vestimenta: 'Clothing', vivienda: 'Housing' };
const infoEq = (t: string, i: Item) => (t === 'a' ? `damage ${i.dm}${i.b || fxDano() ? ` +${(i.b ? bonus(A(i.b)) : 0) + fxDano()}` : ''}, speed ${i.v >= 0 ? '+' : ''}${i.v}, STR ${i.fu}${i.f2 ? '/' + i.f2 : ''}, critical ${i.k.filter(Boolean).join('/')}${i.e.length ? ', ' + i.e.join(', ') : ''}` : t === 'r' ? `${i.l}, ${i.cl}, TA ${i.ta.join('/')}, requires armor ${i.rq}` : i.w ? `${i.w} kg` : '');
const esc = (x: string) => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const TIPOS_MAG = ['Weapon', 'Armor', 'Shield', 'Staff', 'Wand', 'Ring', 'Amulet', 'Cloak', 'Boots', 'Gloves', 'Helm', 'Belt', 'Orb', 'Tome', 'Other'];
const FIELD = 'field';
const novoEf = (): Efeito => ({ nome: '', dif: '', custo: '', atk: '', def: '', acao: 'Active', efeito: '', dur: '', desc: '' });
const iField = (i: number, k: string, label: string, v: string, o: { j?: number; area?: boolean; ph?: string; cls?: string; list?: string } = {}) => {
  const at = `data-f="inv" data-i="${i}" ${o.j !== undefined ? `data-j="${o.j}"` : ''} data-k="${k}" aria-label="${label}"`;
  const ctrl = o.area ? `<textarea ${at} rows="3" placeholder="${o.ph ?? ''}" class="${FIELD} w-full">${esc(v)}</textarea>` : `<input ${at} ${o.list ? `list="${o.list}"` : ''} value="${esc(v)}" placeholder="${o.ph ?? ''}" class="${FIELD} w-full">`;
  return `<label class="block ${o.cls ?? ''}"><span class="label">${label}</span>${ctrl}</label>`;
};
const invUI = () => `<datalist id="acoes-inv"><option value="Active"><option value="Passive"><option value="Free"></datalist>
  <div class="flex flex-wrap items-center justify-between gap-2"><p class="text-sm text-slate-400">Register the invocations your character can summon. Add one or more effects to each, with their own difficulty, cost and action.</p><button data-act="iadd" class="rounded bg-amber-500 px-4 py-2 text-slate-950">New invocation</button></div>` +
  (s.invoc.length ? s.invoc.map((v, i) => {
    const key = `inv:${i}`;
    const efs = v.efeitos.map((e, j) => `<div class="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
      <div class="mb-2 flex items-center justify-between gap-2"><span class="text-sm font-semibold text-amber-300">Effect ${j + 1}${e.nome ? ': ' + esc(e.nome) : ''}</span><button data-act="ifxdel" data-k="${i}:${j}" class="text-xs text-slate-500 underline hover:text-red-400">Remove effect</button></div>
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-6">${iField(i, 'nome', 'Effect name', e.nome, { j, cls: 'col-span-2 sm:col-span-6' })}${iField(i, 'dif', 'Difficulty', e.dif, { j, ph: '150', cls: 'sm:col-span-1' })}${iField(i, 'custo', 'Cost', e.custo, { j, ph: '200', cls: 'sm:col-span-1' })}${iField(i, 'atk', 'Atk. ability', e.atk, { j, ph: 'N/A', cls: 'sm:col-span-1' })}${iField(i, 'def', 'Def. ability', e.def, { j, ph: 'N/A', cls: 'sm:col-span-1' })}${iField(i, 'acao', 'Action', e.acao, { j, list: 'acoes-inv', cls: 'col-span-2 sm:col-span-2' })}</div>
      <div class="mt-2 space-y-2">${iField(i, 'efeito', 'Effect', e.efeito, { j, area: true })}${iField(i, 'dur', 'Duration', e.dur, { j })}${iField(i, 'desc', 'Description of the effect', e.desc, { j, area: true })}</div></div>`).join('<div class="h-2"></div>');
    return `<details data-g="${key}" class="rounded-xl border border-slate-800 bg-slate-900/60 px-4 shadow-lg shadow-black/20" ${open.has(key) ? 'open' : ''}><summary class="flex cursor-pointer items-center justify-between gap-2 py-3"><span class="font-serif text-lg font-bold text-amber-400">${esc(v.nome) || 'Unnamed invocation'}</span><span class="text-xs text-slate-500">${v.efeitos.length} effect${v.efeitos.length === 1 ? '' : 's'}</span></summary>
      <div class="space-y-2 pb-4">${iField(i, 'nome', 'Name', v.nome)}${iField(i, 'resumo', 'Description', v.resumo, { area: true })}${iField(i, 'pacto', 'Pact', v.pacto, { area: true })}${iField(i, 'aparencia', 'Usual appearance', v.aparencia, { area: true })}
        <div class="grid grid-cols-2 gap-2">${iField(i, 'difInicial', 'Initial invocation difficulty', v.difInicial, { ph: 'optional' })}${iField(i, 'custoInicial', 'Initial cost', v.custoInicial, { ph: 'optional' })}</div>
        <h3 class="pt-2 text-sm font-bold uppercase tracking-wider text-amber-400">Effects</h3>${efs || '<p class="text-sm text-slate-500">No effects yet.</p>'}
        <div class="flex items-center justify-between pt-2"><button data-act="ifxadd" data-k="${i}" class="rounded bg-slate-800 px-3 py-1.5 text-sm text-amber-300 hover:bg-amber-500 hover:text-slate-950">Add effect</button><button data-act="idel" data-k="${i}" class="text-xs text-slate-500 underline hover:text-red-400">Delete invocation</button></div></div></details>`;
  }).join('<div class="h-3"></div>') : '<p class="text-sm text-slate-500">No invocations yet.</p>');
const customUI = () => `<datalist id="tipos-mag">${TIPOS_MAG.map(x => `<option value="${x}">`).join('')}</datalist>
  <div class="flex flex-wrap items-center justify-between gap-2"><p class="text-sm text-slate-400">Create your own magic items: name, type, quality bonus and a description of their abilities.</p><button data-act="cadd" class="rounded bg-amber-500 px-4 py-2 text-slate-950">New item</button></div>` +
  (s.custom.length ? s.custom.map((c, i) => `<section class="rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-black/20">
    <div class="flex items-center gap-2"><input data-f="cust" data-i="${i}" data-k="nome" value="${esc(c.nome)}" placeholder="Item name" class="${FIELD} min-w-0 flex-1 font-serif text-base! text-amber-300"><button data-act="cdel" data-k="${i}" class="${BT}" title="Delete item" aria-label="Delete item">×</button></div>
    <div class="mt-2 flex flex-wrap gap-2"><input data-f="cust" data-i="${i}" data-k="tipo" list="tipos-mag" value="${esc(c.tipo)}" placeholder="Type (weapon, staff...)" class="${FIELD} min-w-0 flex-1"><label class="flex items-center gap-2 text-sm text-slate-400">Quality<select data-f="cust" data-i="${i}" data-k="bonus" class="${FIELD}">${[0, 5, 10, 15].map(b => `<option value="${b}" ${b === c.bonus ? 'selected' : ''}>${b ? '+' + b : '0'}</option>`).join('')}</select></label></div>
    <textarea data-f="cust" data-i="${i}" data-k="desc" rows="4" placeholder="Abilities of the item..." class="${FIELD} mt-2 w-full">${esc(c.desc)}</textarea></section>`).join('') : '<p class="text-sm text-slate-500">No magic items yet.</p>');
type Fx = { god: string; sk?: { id: string; div: number }[]; res?: { r: string; div: number }[]; dmg?: number; at?: Record<string, number>; divinity?: boolean; opt?: number; note?: string };
const FX = elanfx as unknown as Record<string, Fx>;
const donsFx = () => s.dons.filter(d => FX[d]);
const syncDe = (godId: string) => s.elan[elanData.find(g => g.id === godId)?.nome ?? ''] || 0;
const fxSkill = (h: { id: string; g: string }) => donsFx().reduce((a, d) => a + (FX[d].sk ?? []).reduce((b, x) => b + (x.id === h.id || (x.id === 'INT_ALL' && h.g === 'int') ? Math.floor(syncDe(FX[d].god) / x.div) : 0), 0), 0);
const fxRes = (r: string) => donsFx().reduce((a, d) => a + (FX[d].res ?? []).reduce((b, x) => b + (x.r === r ? Math.floor(syncDe(FX[d].god) / x.div) : 0), 0), 0);
const kiById = (id: string) => kiabil.find(k => k.id === id)!;
const kiFx = (fx: string) => s.kiHab.filter(id => kiById(id)?.fx === fx).length;
const mkTotal = () => (s.pts.cm || 0) + inato('cm');
const mkGasto = () => s.kiHab.reduce((a, id) => a + (kiById(id)?.mk ?? 0), 0);
const mkLivre = () => mkTotal() - mkGasto();
const fxDano = () => 10 * kiFx('dmg10') + donsFx().reduce((a, d) => a + (FX[d].dmg ? Math.floor(syncDe(FX[d].god) / FX[d].dmg!) : 0), 0);
const fxAt = (k: string) => donsFx().reduce((a, d) => a + (FX[d].at?.[k] ?? 0) + (FX[d].opt && s.donOpt[d] === k ? FX[d].opt! : 0), 0);
const fxInfo = (id: string, tem: boolean) => {
  const f = FX[id]; if (!f) return '';
  const sync = syncDe(f.god), p: string[] = [];
  for (const x of f.sk ?? []) p.push(`${x.id === 'INT_ALL' ? 'All intellectual skills' : SKN[x.id]} +${Math.floor(sync / x.div)}`);
  for (const x of f.res ?? []) p.push(`${REST.find(r => r[0] === x.r)?.[1]} resistance +${Math.floor(sync / x.div)}`);
  if (f.dmg) p.push(`Damage +${Math.floor(sync / f.dmg)}`);
  for (const [k, n] of Object.entries(f.at ?? {})) p.push(`${ATTRS.find(a => a[0] === k)?.[1]} +${n}`);
  if (f.divinity) p.push('All attributes raised to 10 + racial bonus');
  const sel = f.opt ? (tem ? `<select data-f="donopt" data-k="${id}" class="${FIELD} mt-1"><option value="">Choose an attribute (+${f.opt})</option>${ATTRS.map(([k, n]) => `<option value="${k}" ${s.donOpt[id] === k ? 'selected' : ''}>${n}</option>`).join('')}</select>` : '') : '';
  if (f.opt && !tem) p.push(`+${f.opt} to one attribute of your choice`);
  return `${p.length ? `<div class="text-xs text-emerald-400">On sheet: ${p.join(', ')}</div>` : ''}${f.note ? `<div class="text-xs text-amber-400">${f.note}</div>` : ''}${sel}`;
};
type KA = (typeof kiabil)[number];
const kiMotivo = (k: KA) => { const f = k.req.find(r => !s.kiHab.includes(r)); if (f) return 'Requires: ' + kiById(f).nome; return mkLivre() < k.mk ? 'Not enough free MK' : ''; };
const rmKi = (id: string) => { s.kiHab = s.kiHab.filter(x => x !== id); for (const k of kiabil) if (k.req.includes(id) && s.kiHab.includes(k.id)) rmKi(k.id); };
const KIFX: Record<string, string> = { dmg10: 'Damage +10', turno10: 'Initiative +10', energy2: 'Energy protection +2', res20: 'All resistances +20' };
const mkCard = () => card('Martial Knowledge (MK)', row('MK points bought', step('pt', 'cm', s.pts.cm || 0, 5), '1 DP per point, counts toward the combat limit') + `<div class="mt-3 grid grid-cols-3 gap-2">${box('Total MK', mkTotal())}${box('Spent', mkGasto())}${box('Free', mkLivre())}</div><p class="mt-2 text-xs text-slate-400">The class gives ${(C().inato as Record<string, number>).cm} MK per level (${(C().inato as Record<string, number>).cm * s.nivel} at level ${s.nivel}).</p>`, 'swords');
const kiHabCard = () => { const q = busca.toLowerCase(); return card('Ki abilities', `<p class="mb-2 text-sm text-slate-400">Free MK: <b class="${mkLivre() < 0 ? 'text-red-400' : 'text-amber-300'}">${mkLivre()}</b> of ${mkTotal()}. Each ability costs MK and needs its prerequisite.</p><input data-q value="${esc(busca)}" placeholder="Search..." aria-label="Search Ki abilities" class="field mb-2 w-full">` + kiabil.map(k => { const tem = s.kiHab.includes(k.id), m = tem ? '' : kiMotivo(k); return `<div data-n="${k.nome.toLowerCase()}" class="flex items-center justify-between gap-3 border-t border-slate-800 py-2 ${q && !k.nome.toLowerCase().includes(q) ? 'hidden' : ''}"><div><div class="text-sm ${tem ? 'text-amber-300' : ''}">${k.nome}</div><div class="text-xs text-slate-400">${k.mk} MK${k.req.length ? ', requires ' + k.req.map(r => kiById(r).nome).join(', ') : ''}</div>${k.fx ? `<div class="text-xs text-emerald-400">On sheet: ${KIFX[k.fx]}</div>` : ''}</div><button data-act="kihab" data-k="${k.id}" class="btn h-8 px-3 ${tem ? 'bg-amber-500 text-slate-950' : 'text-amber-300'} disabled:opacity-40" ${m ? `disabled title="${m}"` : ''}>${tem ? 'Remove' : 'Acquire'}</button></div>`; }).join(''), 'flame'); };
const ARCH: Record<string, string> = { BELLUM_DOMINI_ARCHANUM: 'Bellum Domini', POTESTAS_ARCHANUM: 'Potestas', ESOTEROS_ARCHANUM: 'Esoteros', COGNOS_ARCHANUM: 'Cognos' };
const esfDe = (id: string) => meta.sph.find(x => x.id === id)!;
const esfMotivo = (n: (typeof meta.nodes)[number]) => {
  if (s.nivel < n.min) return `Requires character level ${n.min}`;
  if (viaPool() - viaGasto() < n.c) return 'Not enough free magic levels';
  if (s.esf.some(p => nodo(p).con.includes(n.p))) return '';
  const tipos = new Set(s.esf.map(p => nodo(p).s)).size;
  if ((tipos === 0 || (tipos === 1 && s.vent.some(x => ef(x) === 'versatibilidadMetamagica'))) && n.min === 0) return '';
  return 'Not connected to an acquired arcana';
};
const POS: [number, number][] = [[450,20],[400,50],[500,50],[450,70],[70,90],[250,90],[400,90],[500,90],[650,90],[830,90],[150,110],[450,110],[750,110],[70,130],[250,130],[450,130],[650,130],[830,130],[400,150],[500,150],[450,160],[70,180],[150,180],[300,180],[400,190],[500,190],[600,180],[750,180],[830,180],[30,200],[100,200],[200,200],[250,200],[350,200],[550,200],[650,200],[700,200],[800,200],[870,200],[70,220],[150,220],[300,220],[400,210],[500,210],[600,220],[750,220],[830,220],[450,240],[70,280],[250,280],[400,260],[450,280],[500,260],[650,280],[830,280],[150,300],[450,300],[750,300],[70,320],[250,320],[400,320],[500,320],[650,320],[830,320],[450,340],[400,360],[500,360],[450,380]];
const px = (x: number) => 450 + (x - 450) * 0.8, py = (y: number) => y * 1.5;
const ARCH_FILL: Record<string, string> = { BELLUM_DOMINI_ARCHANUM: 'fill-rose-300', COGNOS_ARCHANUM: 'fill-sky-300', ESOTEROS_ARCHANUM: 'fill-emerald-300', POTESTAS_ARCHANUM: 'fill-violet-300' };
const metaTree = () => {
  const links = meta.nodes.flatMap(n => n.con.filter(c => c > n.p).map(c => { const a = POS[n.p], b = POS[c], ambos = s.esf.includes(n.p) && s.esf.includes(c); return `<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" class="${ambos ? 'stroke-amber-400' : 'stroke-slate-600'}" stroke-width="${ambos ? 2 : 1}"/>`; }));
  const nodes = meta.nodes.map(n => {
    const own = s.esf.includes(n.p), m = own ? '' : esfMotivo(n), st = own ? 'own' : m ? 'blocked' : 'avail', es = esfDe(n.s), x = px(POS[n.p][0]), y = py(POS[n.p][1]);
    const nome = es.nome.length > 17 ? es.nome.slice(0, 16) + '…' : es.nome;
    const tip = `#${n.p} ${es.nome} (cost ${n.c}${n.min ? ', min. level ' + n.min : ''}). ${own ? 'Acquired. Click to remove.' : m || 'Available. Click to acquire.'}`;
    return `<g data-act="esf" data-k="${n.p}" role="button" tabindex="0" aria-label="${esc(tip)}" aria-disabled="${st === 'blocked'}" class="sx ${st === 'blocked' ? 'cursor-not-allowed' : 'cursor-pointer'}"><title>${esc(tip)}</title><circle cx="${x}" cy="${y}" r="14" fill="transparent"/><circle cx="${x}" cy="${y}" r="${own ? 7 : 6}" class="sx-dot ${st === 'own' ? 'fill-amber-400 stroke-amber-200' : st === 'avail' ? 'fill-emerald-400 stroke-emerald-200' : 'fill-slate-800 stroke-wine-400'}" stroke-width="2"/><text x="${x}" y="${y - 11}" text-anchor="middle" font-size="8" class="${ARCH_FILL[es.arch]} pointer-events-none">${esc(nome)}</text></g>`;
  });
  return `<div class="overflow-x-auto rounded-xl bg-slate-950 p-2 ring-1 ring-slate-700/70"><svg viewBox="40 5 820 590" class="mx-auto h-auto w-full min-w-[860px]" role="group" aria-label="Arcana Sephirah tree">${links.join('')}${nodes.join('')}</svg></div>`;
};
const metaLegend = `<div class="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400"><span class="inline-flex items-center gap-1.5"><i class="h-2.5 w-2.5 rounded-full bg-amber-400"></i>Acquired</span><span class="inline-flex items-center gap-1.5"><i class="h-2.5 w-2.5 rounded-full bg-emerald-400"></i>Available</span><span class="inline-flex items-center gap-1.5"><i class="h-2.5 w-2.5 rounded-full bg-slate-800 ring-2 ring-wine-400"></i>Blocked</span><span class="text-rose-300">Bellum Domini</span><span class="text-sky-300">Cognos</span><span class="text-emerald-300">Esoteros</span><span class="text-violet-300">Potestas</span></div>`;
const metaCard = () => card('Metamagic spheres (Arcana Sephirah)', `<p class="mb-2 text-sm text-slate-400">${temDon() ? `Free magic levels: <b class="${viaPool() - viaGasto() < 0 ? 'text-red-400' : 'text-amber-300'}">${viaPool() - viaGasto()}</b> of ${viaPool()}. Spheres share this pool with your path levels. Start from an arcana of minimum level 0, then follow the connections (a second sphere type as a starting point needs Metamagic Versatility).` : 'You need "The Gift" and Magic Level points to buy spheres.'}</p>` + metaLegend + '<p class="mb-1 text-xs text-slate-400 sm:hidden">Scroll sideways to see the whole tree.</p>' + metaTree() + `<details data-g="meta:list" class="mt-3 rounded-lg bg-slate-950/40 px-3" ${open.has('meta:list') ? 'open' : ''}><summary class="cursor-pointer py-2 text-amber-300">List view</summary>` + Object.entries(ARCH).map(([a, nome]) => {
  const ns = meta.nodes.filter(n => esfDe(n.s).arch === a), key = `meta:${a}`, tem = ns.filter(n => s.esf.includes(n.p)).length;
  return `<details data-g="${key}" class="mb-2 rounded-lg bg-slate-950/40 px-3" ${open.has(key) ? 'open' : ''}><summary class="flex cursor-pointer items-center justify-between py-2"><span class="text-amber-300">${nome}</span><span class="text-xs text-slate-400">${tem}/${ns.length} acquired</span></summary>${ns.map(n => { const es = esfDe(n.s), own = s.esf.includes(n.p), m = own ? '' : esfMotivo(n);
    return `<div class="flex items-center justify-between gap-3 border-t border-slate-800 py-2"><div><div class="text-sm ${own ? 'text-amber-300' : ''}">#${n.p} ${es.nome}</div><div class="text-xs text-slate-400">cost ${n.c}, min. level ${n.min}${n.con.length ? ', connects to ' + n.con.map(c => '#' + c).join(', ') : ''}</div>${es.fx ? `<div class="text-xs text-emerald-400">On sheet: ${es.fx === 'high' ? 'Maximum path level 90' : 'Zeon regeneration +10 per acquired node'}</div>` : ''}</div><button data-act="esf" data-k="${n.p}" class="btn h-8 px-3 ${own ? 'bg-amber-500 text-slate-950' : 'text-amber-300'} disabled:opacity-40" ${m ? `disabled title="${m}"` : ''}>${own ? 'Remove' : 'Acquire'}</button></div>`; }).join('')}</details>`; }).join('') + '</details>', 'sparkles');
const skById = (id: string) => SKS.find(h => h.id === id)!;
const SKN: Record<string, string> = Object.fromEntries(SKS.map(h => [h.id, h.nome]));
const CATN: Record<string, string> = Object.fromEntries(SEC);
const OPC = (l: string): [string, string][] | null => (l === 'LISTA_CARACTERISTICAS' ? ATTRS : l === 'LISTA_HABILIDADES_SECUNDARIAS' ? SKS.map(h => [h.id, h.nome]) : l === 'LISTA_TIPOS_SECUNDARIAS' ? SEC : l === 'LISTA_HABILIDAD_COMBATE' ? [['atk', 'Attack'], ['par', 'Block'], ['esq', 'Dodge']] : null);
const ef = (x: Vent) => vById(x.id).ef;
const semNat = () => s.vent.some(x => ef(x) === 'sinBonificadorNatural');
const extraNat = () => s.vent.some(x => ef(x) === 'bonificadorNaturalIncrementado');
const bonusVant = (h: (typeof SKS)[number]) => fxSkill(h) + s.vent.reduce((t, x) => t + (ef(x) === 'aprendizajeInnato' && x.o === h.id ? 10 * x.c * s.nivel : ef(x) === 'aprendizajeInnatoCampo' && x.o === h.g ? (x.c === 2 ? 5 : 10) * s.nivel : ef(x) === 'conocedorTodasMaterias' ? 10 : ef(x) === 'habilidoso' && h.id === 'HB_TRUCOS_MANOS' ? 30 * s.nivel : ef(x) === 'sentidosAgudos' && (h.id === 'HB_ADVERTIR' || h.id === 'HB_BUSCAR') ? (s.raca === 'RAZA_TUAN_DALYR' ? 40 : 30) : 0), 0);
const reducao = (h: (typeof SKS)[number]) => s.vent.reduce((t, x) => t + (ef(x) === 'aptoEnUnCampo' && x.o === h.g ? 1 : ef(x) === 'aptoEnUnaMateria' && x.o === h.id ? x.c : 0), 0);
const precoSk = (h: (typeof SKS)[number]) => Math.max(1, K()[h.g] - reducao(h));
const fisico = (h: (typeof SKS)[number]) => ['agi', 'con', 'des', 'for'].includes(h.a);
const natUso = () => { let f = 0, m = 0; for (const h of SKS) { const c = s.nat[h.id] || 0; if (fisico(h)) f += c; else m += c; } return { f, m, sobra: Math.max(0, f - s.nivel) + Math.max(0, m - s.nivel) }; };
const natOk = () => natUso().sobra <= (extraNat() ? s.nivel : 0);
const ehNovel = () => (C() as { cat?: string }).cat === 'CAT_NOVEL';
const natAbBonus = (h: (typeof SKS)[number]) => { let c = 0; for (let l = 0; l < s.nivel; l++) { c += (s.natAb[l] ?? []).filter(x => x === h.id).length; if (ehNovel()) c += (s.novel[l] ?? []).filter(x => x === h.id).length; } return 10 * c; };
const skFinal = (h: (typeof SKS)[number]) => (s.pts[h.id] || 0) + bonus(A(h.a)) * (1 + (semNat() ? 0 : s.nat[h.id] || 0)) + bonusVant(h) + natAbBonus(h);
const naCard = (tp: 'na' | 'nv', titulo: string, ajuda: string) => {
  const arr = tp === 'na' ? s.natAb : s.novel;
  return card(titulo, `<p class="mb-2 text-sm text-slate-400">${ajuda}</p>` + Array.from({ length: s.nivel }, (_, l) => {
    const cur = arr[l] ?? [], key = `${tp}:${l + 1}`;
    const sels = [0, 1, 2, 3, 4].map(i => `<select data-f="natab" data-t="${tp}" data-l="${l}" data-i="${i}" class="${FIELD} min-w-0" aria-label="${titulo}, level ${l + 1}, choice ${i + 1}"><option value="">-</option>${SKS.map(h => `<option value="${h.id}" ${cur[i] === h.id ? 'selected' : ''} ${cur.some((x, j) => x === h.id && j !== i) ? 'disabled' : ''}>${h.nome}</option>`).join('')}</select>`).join('');
    return `<details data-g="${key}" class="rounded-lg bg-slate-900/50 px-3" ${open.has(key) ? 'open' : ''}><summary class="cursor-pointer py-2 text-amber-300">Level ${l + 1} <span class="text-xs text-slate-500">${cur.filter(Boolean).length}/5</span></summary><div class="grid grid-cols-1 gap-2 pb-2 sm:grid-cols-2">${sels}</div></details>`;
  }).join('<div class="h-2"></div>'), 'sparkles');
};
const pcLivres = () => pcs(s.vent).g;
const pv = () => 20 + 10 * A('con') + bonus(A('con')) + s.nivel * K().vidaNivel + s.vida * A('con') + s.vent.reduce((a, x) => a + (ef(x) === 'dificilDeMatar' ? 10 * x.c * s.nivel : 0), 0);
const turnoVent = () => 10 * kiFx('turno10') + s.vent.reduce((a, x) => a + (ef(x) === 'reflejosRapidos' ? (x.c === 1 ? 25 : x.c === 2 ? 45 : 60) : ef(x) === 'reaccionLenta' ? 30 * x.c : 0), 0);
const ini = () => 20 + bonus(A('agi')) + bonus(A('des')) + s.nivel * K().turnoNivel + turnoVent();

const BT = 'btn h-8 w-8 px-0 text-amber-300 hover:bg-amber-500 hover:text-slate-950';
const step = (act: string, k: string, v: string | number, d = 1) =>
  `<div class="flex items-center gap-2"><button data-act="${act}" data-k="${k}" data-d="-${d}" class="${BT}">−</button><span class="w-12 text-center text-base font-semibold tabular-nums">${v}</span><button data-act="${act}" data-k="${k}" data-d="${d}" class="${BT}">+</button></div>`;
const row = (label: string, right: string, hint = '') =>
  `<div class="-mx-2 flex items-center justify-between gap-3 rounded-lg border-b border-slate-800/60 px-2 py-2 transition-colors last:border-0 hover:bg-slate-800/30"><div class="min-w-0"><div class="truncate sm:whitespace-normal">${label}</div>${hint ? `<div class="text-xs text-slate-400">${hint}</div>` : ''}</div><div class="flex shrink-0 items-center gap-3">${right}</div></div>`;
const card = (t: string, body: string, icon = '') => `<section class="card"><h2 class="card-title">${icon ? ico(icon, 'h-4 w-4 shrink-0') : ''}${t}</h2>${body}</section>`;

const TIP_ATTR: Record<string, string> = {
  agi: 'Adds to Dodge, Initiative and Ki (Agility).',
  con: 'Adds to Life and Regeneration, to the Physical, Disease and Poison resistances, and to Ki (Constitution).',
  des: 'Adds to Attack, Block, Initiative, Magic Projection and Ki (Dexterity).',
  for: 'Adds to Wear Armor, to weapon damage and to Ki (Strength).',
  int: 'Adds to the intellectual secondary abilities that use Intelligence.',
  per: 'Adds to the secondary abilities that use Perception (Notice, Search and others).',
  pod: 'Sets the base Zeon and ACT, adds to the Magic resistance, to Summon and Bind, and to Ki (Power).',
  von: 'Adds to the Psychic resistance, to Dominate and Banish, and to Ki (Willpower).',
};
const TIP_HUD: Record<string, string> = {
  'Free DP': 'Development points left to spend. The total is 600 at level 1, plus 100 per level.',
  CP: 'Creation points left for advantages. Disadvantages give points back (up to 3 of them).',
  Life: 'Life points: 20 + 10 x Constitution, plus the Constitution bonus, class life per level and bought multiples.',
  Initiative: 'Base 20, plus Agility and Dexterity bonuses, class initiative per level and advantage modifiers.',
  Ki: 'Total Ki points from the six Ki attributes (base plus bought points).',
  Zeon: 'Total Zeon: base from Power, plus points bought, class bonus per level and advantages.',
  'Total DP': 'All the development points the character has at this level.',
};
const tipEq = (tp: string, i: Item) => tp === 'a'
  ? `Damage ${i.dm}, speed ${i.v >= 0 ? '+' : ''}${i.v}. Fortitude ${i.en}, breaking ${i.ro}. Strength ${i.fu}${i.f2 ? '/' + i.f2 : ''}, presence ${i.pr}. Critical ${i.k.filter(Boolean).join('/')}.${i.e.length ? ' ' + i.e.join(', ') + '.' : ''} ${i.d}. ${i.w} kg, ${fmt(cobre(i.p))}.`
  : tp === 'r'
  ? `Protection (Cut/Impact/Thrust/Heat/Electricity/Cold/Energy): ${i.ta.join('/')}. Requires Wear Armor ${i.rq}, natural penalty ${i.pn}, movement restriction ${i.rm}. Fortitude ${i.en}, presence ${i.pr}. ${i.l}, ${i.cl}. ${i.d}. ${i.w} kg, ${fmt(cobre(i.p))}.`
  : `${i.d}. ${i.w} kg, ${fmt(cobre(i.p))}.`;
const box = (l: string, v: string | number, cor = 'text-amber-300') => `<div class="stat py-2"><div class="stat-label">${l}</div><div class="text-lg font-semibold tabular-nums ${cor}">${v}</div></div>`;
const attrCard = (k: string, n: string, edit: boolean) => {
  const v = A(k), b = bonus(v), mod = v !== s.at[k];
  return `<div class="rounded-xl border border-slate-700/70 bg-slate-950/40 p-3 text-center transition hover:border-amber-400/50"><div class="stat-label cursor-help" data-tip="${TIP_ATTR[k] ?? ''}" tabindex="0">${n}</div><div class="my-1 font-serif text-4xl font-bold leading-none text-amber-300">${v}</div><span class="pill ${b < 0 ? 'pill-neg' : ''}">${b >= 0 ? '+' : ''}${b}</span>${mod ? `<div class="mt-1 text-[11px] text-slate-400" title="Base value, before race, advantages and gifts">base ${s.at[k]}</div>` : ''}${edit ? `<div class="mt-2 flex justify-center gap-2">${[['−', -1], ['+', 1]].map(([l, d]) => `<button data-act="at" data-k="${k}" data-d="${d}" class="${BT}" aria-label="${l === '+' ? 'Increase' : 'Decrease'} ${n}">${l}</button>`).join('')}</div>` : ''}</div>`;
};
const gridAttrs = (edit: boolean) => `<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">${ATTRS.map(([k, n]) => attrCard(k, n, edit)).join('')}</div>`;
const vazio = (txt: string) => `<p class="text-sm text-slate-500">${txt}</p>`;
const optLabel = (o?: string) => (o ? ` (${ATTRS.find(a => a[0] === o)?.[1] ?? SKN[o] ?? CATN[o] ?? ({ atk: 'Attack', par: 'Block', esq: 'Dodge' } as Record<string, string>)[o] ?? o})` : '');
function folha(): string {
  const raca = RZ()?.nome ?? '-';
  const cab = `<div class="flex flex-col items-center gap-4 sm:flex-row"><div class="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-slate-800 ring-2 ring-amber-400/70 ring-offset-2 ring-offset-slate-900">${s.avatar ? `<img src="${s.avatar}" class="h-full w-full object-cover" alt="Character portrait">` : `<div class="flex h-full w-full items-center justify-center text-slate-500">${ico('user', 'h-10 w-10')}</div>`}</div><div class="min-w-0 text-center sm:text-left"><div class="font-serif text-xl font-bold leading-tight text-amber-300">${esc(s.nome) || 'Unnamed character'}</div><div class="mt-2 flex flex-wrap justify-center gap-1.5 sm:justify-start"><span class="pill">${raca}</span><span class="pill">${C().nome}</span><span class="pill">Level ${s.nivel}</span></div><div class="mt-3 flex justify-center gap-2 sm:justify-start print:hidden"><button data-act="avatar" class="btn h-8 px-3 text-xs">${ico('upload', 'h-3.5 w-3.5')}${s.avatar ? 'Change portrait' : 'Add portrait'}</button>${s.avatar ? '<button data-act="avatardel" class="btn h-8 px-3 text-xs">Remove</button>' : ''}</div></div></div>`;
  const hab = SKS.filter(h => (s.pts[h.id] || 0) > 0 || (s.nat[h.id] || 0) > 0 || natAbBonus(h) > 0).sort((a, b) => skFinal(b) - skFinal(a)).slice(0, 12);
  const chips = (xs: string[], cls = '') => (xs.length ? `<div class="flex flex-wrap gap-1.5">${xs.map(x => `<span class="rounded-full bg-slate-900 px-2.5 py-1 text-xs ring-1 ring-slate-700 ${cls}">${x}</span>`).join('')}</div>` : vazio('None'));
  const mon = s.eq.map(x => ({ x, it: itemDe(x) }));
  const elanLista = elanData.map(g => ({ g, sync: s.elan[g.nome] || 0 })).filter(e => e.sync > 0);
  return card('Character', cab, 'user') +
    card('Attributes', gridAttrs(false), 'dumbbell') +
    card('Vitals', `<div class="grid grid-cols-4 gap-2">${box('Life', pv(), 'text-rose-300')}${box('Initiative', ini())}${box('Regeneration', regen())}${box('Ki', kiTotal(), 'text-sky-300')}${box('Zeon', finalMag('zeon', ''), 'text-violet-300')}${box('MK', mkTotal())}${box('Free MK', mkLivre())}${box('Free DP', dpLivre())}</div>`, 'flame') +
    card('Combat and resistances', `<div class="grid grid-cols-4 gap-2">${COMBATE.map(([k, n, a]) => box(n, final(k, a))).join('')}</div><div class="mt-2 grid grid-cols-5 gap-2">${REST.map(([r, n, a]) => box(n, resist(r, a))).join('')}</div>`, 'swords') +
    card('Secondary abilities', hab.length ? hab.map(h => row(h.nome, `<span class="val">${skFinal(h)}</span>`)).join('') : vazio('No secondary abilities trained yet.'), 'graduation-cap') +
    card('Advantages and disadvantages', chips(s.vent.map(x => vById(x.id).nome + optLabel(x.o))), 'badge-plus') +
    card('Ki abilities', chips(s.kiHab.map(id => kiById(id).nome)), 'flame') +
    card('Metamagic spheres', chips([...new Set(s.esf.map(p => nodo(p).s))].map(id => `${esfDe(id).nome}${s.esf.filter(p => nodo(p).s === id).length > 1 ? ' x' + s.esf.filter(p => nodo(p).s === id).length : ''}`)), 'sparkles') +
    card('Magic paths and Elan', chips([...s.vias.map(v => `${viaOf(v.id).nome} ${v.n}`), ...elanLista.map(e => `${e.g.nome} ${e.sync}${s.dons.some(d => e.g.dons.some(x => x.id === d)) ? ' · gifts' : ''}`)]), 'sparkles') +
    card('Invocations', s.invoc.length ? s.invoc.map(v => `<div class="border-b border-slate-800/60 py-1.5 last:border-0"><div class="font-medium">${esc(v.nome) || 'Unnamed invocation'}</div><div class="text-xs text-slate-500">${v.efeitos.map(e => `${esc(e.nome) || 'Effect'}${e.dif || e.custo ? ` (Diff ${esc(e.dif) || '-'} / Cost ${esc(e.custo) || '-'})` : ''}`).join(' · ') || 'No effects'}</div></div>`).join('') : vazio('No invocations yet.'), 'ghost') +
    card('Equipment', `${chips(mon.map(m => m.it.n + (m.x.t === 'r' && m.x.w ? ' (worn)' : '')))}<p class="mt-2 text-sm text-slate-400">Balance: ${fmt(saldo())}</p>`, 'backpack') +
    card('Magic items', s.custom.length ? s.custom.map(c => row(esc(c.nome) || 'Unnamed item', `<span class="val">${c.bonus ? '+' + c.bonus : '0'}</span>`, `${esc(c.tipo)}${c.desc ? ' · ' + esc(c.desc).slice(0, 90) : ''}`)).join('') : vazio('No magic items yet.'), 'sparkles');
}
function painel(): string {
  if (tab === 'sheet') return folha();
  if (tab === 'atr') return card('Attributes', gridAttrs(true), 'dumbbell') +
    card('Resistances and regeneration', REST.map(([r, n, a]) => row(n, `<span class="val">${resist(r, a)}</span>`, `presence ${30 + 5 * (s.nivel - 1)} + ${ABR(a)} bonus${s.vent.some(x => HALF[vById(x.id).ef] === r) ? ', halved' : ''}`)).join('') + row('Regeneration', `<span class="val">${regen()}</span>`, 'CON base + advantages'));
  if (tab === 'cmb') {
    const g = gasto(CMBK);
    return card('Combat abilities', COMBATE.map(([k, n, a]) => row(n, step('pt', k, s.pts[k] || 0, 5) + `<div class="val">${final(k, a)}</div>`, `${K()[k]} DP per point, base ${ABR(a)}`)).join('') +
      `<p class="mt-3 text-sm ${g > limCmb() ? 'text-red-400' : 'text-slate-400'}">Combat: ${g}/${limCmb()} DP (class limit, includes Ki and MK)</p>`) +
      card('Life', row('Life multiples', step('vida', '', s.vida), `${K().vidaMult} DP each, adds CON per multiple`));
  }
  if (tab === 'ki') return mkCard() + kiHabCard() + card('Ki', KIA.map(([k, n]) => row(n,
      `<div class="flex items-center gap-4"><div class="text-center"><div class="text-[10px] text-slate-500">Ki</div>${step('pt', 'ki_' + k, kiBase(A(k)) + (s.pts['ki_' + k] || 0))}</div><div class="text-center"><div class="text-[10px] text-slate-500">Accumulation</div>${step('pt', 'acu_' + k, acuBase(A(k)) + (s.pts['acu_' + k] || 0))}</div></div>`,
      `base ${kiBase(A(k))} Ki and ${acuBase(A(k))} accum.; ${K().ki} DP per Ki, ${K().acum} DP per accum.`)).join('') +
      `<p class="mt-3 text-sm text-slate-400">Total: ${kiTotal()} Ki, ${acuTotal()} of accumulation. Counts toward the combat limit.</p>`);
  if (tab === 'raca') {
    const r = RZ();
    const tr = (r?.tr ?? []).map(x => {
      const aplica = Object.keys(x.at).length || Object.keys(x.res).length || x.reg;
      const badge = aplica ? '<span class="rounded bg-emerald-900/60 px-1.5 text-[10px] text-emerald-300">on sheet</span>' : x.obs ? '<span class="rounded bg-amber-900/60 px-1.5 text-[10px] text-amber-300">manual</span>' : '';
      return `<div class="border-b border-slate-800/70 py-2"><div class="flex items-center justify-between gap-2"><span class="${x.dis ? 'text-rose-300' : ''}">${x.nome}</span>${badge}</div><div class="text-xs text-slate-500">${x.desc}</div></div>`;
    }).join('');
    return card('Race', `<div class="flex flex-wrap items-center gap-3"><select data-f="raca" class="field">${racas.map(x => `<option value="${x.id}" ${x.id === s.raca ? 'selected' : ''}>${x.nome}</option>`).join('')}</select>${s.raca === 'RAZA_DUKZARIST' ? `<select data-f="sexo" class="field"><option value="h" ${s.sexo === 'h' ? 'selected' : ''}>Male</option><option value="m" ${s.sexo === 'm' ? 'selected' : ''}>Female</option></select>` : ''}${r && r.mod ? `<span class="text-sm text-slate-400">Level modifier (XP): +${r.mod}</span>` : ''}${r && (r as { gnosis?: number }).gnosis ? `<span class="text-sm text-slate-400">Base Gnosis: ${(r as { gnosis?: number }).gnosis}</span>` : ''}</div>`) +
      (tr ? card('Racial traits', tr + '<p class="mt-2 text-xs text-slate-500">Attributes, resistances and regeneration are applied to the sheet. Traits marked "manual" are narrative or depend on choices.</p>') : '');
  }
  if (tab === 'via') {
    const pool = viaPool(), gasto = viaGasto(), livre = pool - gasto, disp = magia.vias.filter(v => !s.vias.some(x => x.id === v.id));
    const BTN = (a: string, k: string, d: number, l: string) => `<button data-act="${a}" data-k="${k}" data-d="${d}" class="rounded bg-slate-800 px-2 py-1 text-sm text-amber-300 hover:bg-amber-500 hover:text-slate-950">${l}</button>`;
    const lista = s.vias.map((x, i) => {
      const v = viaOf(x.id), key = 'via:' + v.id;
      const slots = v.livres.filter(l => l <= x.n).map(l => {
        const k = `${v.id}:${l}`, lim = (Math.floor(l / 10) + 1) * 10, atual = s.livres[k] || '';
        const ops = magia.libre.filter(c => c.l <= lim && !c.x.includes(v.nome) && (!Object.values(s.livres).includes(c.n) || c.n === atual));
        return row(`Free spell (level ${l})`, `<select data-f="livre" data-k="${k}" class="field max-w-44 py-1"><option value="">-</option>${ops.map(c => `<option value="${c.n}" ${c.n === atual ? 'selected' : ''}>${c.n} (${c.l})</option>`).join('')}</select>`, `up to level ${lim}`);
      }).join('');
      const feit = v.c.map(c => `<div class="flex justify-between py-0.5 text-sm ${c.l <= x.n ? 'text-amber-200' : 'text-slate-600'}"><span>${c.n}</span><span class="tabular-nums">${c.l}</span></div>`).join('');
      return `<details data-g="${key}" class="rounded-lg bg-slate-900/50 px-3" ${open.has(key) ? 'open' : ''}><summary class="flex cursor-pointer items-center justify-between py-2"><span class="text-amber-300">${v.nome}</span><span class="tabular-nums text-xs text-slate-400">level ${x.n}, cost ${viaCoste(i)} per level</span></summary><div class="flex flex-wrap items-center gap-2 pb-2">${BTN('via', v.id, -10, '−10')}${BTN('via', v.id, -2, '−2')}${BTN('via', v.id, 2, '+2')}${BTN('via', v.id, 10, '+10')}<span class="flex-1"></span>${BTN('viadel', String(i), 0, 'Remove path')}</div>${slots}<div class="mt-2 border-t border-slate-800 pt-2">${feit}</div></details>`;
    }).join('<div class="h-2"></div>');
    return card('Magic paths', temDon() ? `<p class="text-sm ${livre < 0 ? 'text-red-400' : 'text-slate-400'}">Path levels: ${gasto}/${pool} (free ${livre}). Maximum of ${nmax()} per path. A path opposite to one you already chose costs double, and so does Necromancy unless it is the first.</p>` : '<p class="text-sm text-amber-300">To use paths you need the "The Gift" advantage (Advantages tab) and points in Magic Level (Magic tab).</p>') +
      (disp.length && temDon() ? `<div class="flex gap-2"><select data-vsel class="field">${disp.map(v => `<option value="${v.id}">${v.nome} (opposite: ${v.oppn})</option>`).join('')}</select><button data-act="viaadd" class="rounded bg-amber-500 px-4 py-2 text-slate-950">Add path</button></div>` : '') + `<div class="space-y-1">${lista}</div>` + metaCard();
  }
  if (tab === 'eq') {
    const q = busca.toLowerCase(), mon = s.eq.map((x, i) => ({ x, i, it: itemDe(x) }));
    const vest = mon.filter(m => m.x.t === 'r' && m.x.w).map(m => m.it), ta = TIPOS.map((_, k) => vest.reduce((a, v) => a + (v.ta[k] || 0), 0) + natTA(k));
    const armaEf = final('arm', 'for');
    const dono = mon.map(({ x, i, it }) => row(`<span data-tip="${esc(tipEq(x.t, it))}" tabindex="0">${it.n}</span>${x.t === 'r' && x.w ? ' <span class="rounded bg-emerald-900/60 px-1.5 text-[10px] text-emerald-300">worn</span>' : ''}`,
      `<div class="flex items-center gap-2">${x.t === 'r' ? `<button data-act="ewear" data-k="${i}" class="rounded bg-slate-800 px-2 py-1 text-xs text-amber-300">${x.w ? 'Take off' : 'Wear'}</button>` : ''}<button data-act="edel" data-k="${i}" class="${BT}">×</button></div>`,
      `${infoEq(x.t, it)}${x.t === 'r' && armaEf < it.rq ? ' <span class="text-red-400">(your Wear Armor skill is too low)</span>' : ''}`)).join('');
    const sub: [string, string][] = [['a', 'Weapons'], ['r', 'Armors'], ['e', 'Items'], ['c', 'Magic items']];
    const cat = catalogo(esub), gname = (i: Item) => (esub === 'a' ? i.c[0] : esub === 'r' ? i.cl : GRUPOS_EQ[i.g] ?? i.g) as string;
    const grupos = [...new Set(cat.map(gname))].sort();
    const lista = grupos.map(g => `<details data-g="eq:${esub}:${g}" class="rounded-lg bg-slate-900/50 px-3" ${open.has(`eq:${esub}:${g}`) || q ? 'open' : ''}><summary class="cursor-pointer py-2 text-amber-300">${g}</summary>${cat.filter(i => gname(i) === g).map(i => `<div data-n="${i.n.toLowerCase()}" class="flex items-center justify-between gap-3 border-t border-slate-800 py-2 ${q && !i.n.toLowerCase().includes(q) ? 'hidden' : ''}"><div><div class="text-sm" data-tip="${esc(tipEq(esub, i))}" tabindex="0">${i.n}</div><div class="text-xs text-slate-500">${fmt(cobre(i.p))}, ${i.w} kg${infoEq(esub, i) ? ', ' + infoEq(esub, i) : ''}</div></div><button data-act="eadd" data-k="${esub}:${i.id}" class="rounded bg-slate-800 px-3 py-1 text-sm text-amber-300 hover:bg-amber-500 hover:text-slate-950">Buy</button></div>`).join('')}</details>`).join('');
    const kg = mon.reduce((a, m) => a + m.it.w, 0);
    return card('Money', `<div class="flex flex-wrap items-center gap-3 text-sm">${['gold', 'silver', 'copper'].map((n, k) => `<label class="flex items-center gap-1">${n}<input type="number" min="0" data-f="ouro" data-k="${k}" value="${s.ouro[k]}" class="field w-20 text-right"></label>`).join('')}<span class="${saldo() < 0 ? 'text-red-400' : 'text-amber-300'}">Balance: <b class="tabular-nums">${fmt(saldo())}</b></span><span class="text-slate-500">1 gold = 10 silver = 100 copper</span>${riqueza() ? `<span class="text-emerald-400">+${fmt(riqueza())} from Starting Wealth</span>` : ''}</div>`) +
      card('Your items', (dono || vazio('Nothing bought yet.')) + (mon.length || TIPOS.some((_, k) => natTA(k)) ? `<p class="mt-2 text-sm text-slate-400">Total weight: ${Math.round(kg * 10) / 10} kg${vest.length || TIPOS.some((_, k) => natTA(k)) ? `. Worn protection: ${TIPOS.map((n, k) => `${n} ${ta[k]}`).join(', ')}. Natural penalty ${vest.reduce((a, v) => a + v.pn, 0)}, movement restriction ${vest.reduce((a, v) => a + v.rm, 0)}.` : ''}</p>` : '')) +
      `<div class="flex gap-2">${sub.map(([k, n]) => `<button data-act="esub" data-k="${k}" class="rounded-full px-4 py-1.5 text-sm ${esub === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 hover:bg-slate-800'}">${n}</button>`).join('')}${esub === 'c' ? '' : `<input data-q value="${busca}" placeholder="Search..." class="field min-w-0 flex-1">`}</div>${esub === 'c' ? `<div class="space-y-4">${customUI()}</div>` : `<div class="space-y-2">${lista}</div>`}`;
  }
  if (tab === 'inv') return `<div class="space-y-4">${invUI()}</div>`;
  if (tab === 'vant') {
    const dis = vsub === 'd', P = pcs(s.vent), q = busca.toLowerCase();
    const sel = s.vent.map((x, i) => ({ x, i, v: vById(x.id) })).map(({ x, i, v }) => row(`<span ${v.desc ? `data-tip="${esc(v.desc)}" tabindex="0"` : ''}>${v.nome}</span>` + (x.o ? ` (${ATTRS.find(a => a[0] === x.o)?.[1] ?? SKN[x.o] ?? CATN[x.o]})` : ''), `<div class="flex items-center gap-3"><span class="tabular-nums ${v.dis ? 'text-emerald-400' : 'text-amber-300'}">${v.dis ? '+' + -x.c : '-' + x.c} CP</span><button data-act="vdel" data-k="${i}" class="${BT}">×</button></div>`, v.gn)).join('');
    const grupos = [...new Set(vantagens.filter(v => v.dis === dis).map(v => v.gn))].sort();
    const lista = grupos.map(g => `<details data-g="${g}" class="rounded-lg bg-slate-900/50 px-3" ${open.has(g) || q ? 'open' : ''}><summary class="cursor-pointer py-2 text-amber-300">${g}</summary>${vantagens.filter(v => v.dis === dis && v.gn === g).map(v => {
      const c = v.custos[0], m = motivo(v, c);
      const sl = v.custos.length > 1 ? `<select data-vc="${v.id}" class="field py-1">${v.custos.map(k => `<option>${k}</option>`).join('')}</select>` : `<span class="w-8 text-center tabular-nums text-sm">${c}</span>`;
      return `<div data-n="${v.nome.toLowerCase()}" class="flex items-center justify-between gap-3 border-t border-slate-800 py-2 ${q && !v.nome.toLowerCase().includes(q) ? 'hidden' : ''}">
        <span class="text-sm" ${v.desc ? `data-tip="${esc(v.desc)}" tabindex="0"` : ''}>${v.nome}${APLICA.has(v.ef) ? ' <span class="rounded bg-emerald-900/60 px-1.5 text-[10px] text-emerald-300">on sheet</span>' : ''}</span><div class="flex items-center gap-2">${OPC(v.lista) ? `<select data-vo="${v.id}" class="field max-w-40 py-1">${OPC(v.lista)!.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select>` : ''}${sl}<button data-act="vadd" data-k="${v.id}" class="rounded bg-slate-800 px-3 py-1 text-sm text-amber-300 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-40" ${m ? `disabled title="${m}"` : ''}>Add</button></div></div>`;
    }).join('')}</details>`).join('');
    return card('Creation points', `<p class="text-sm text-slate-300">Free: <b class="tabular-nums ${P.g < 0 ? 'text-red-400' : 'text-amber-300'}">${P.g}</b>${P.d ? ` | Gift: ${P.d}` : ''}${P.p ? ` | Psychic: ${P.p}` : ''}${P.t ? ` | Background: ${P.t}` : ''}. Up to 3 disadvantages, each gives CP back.</p>${row('Extra CP', step('pcx', '', s.pcExtra), 'From level-ups: characteristic increases exchanged for CP')}${sel}`) +
      `<div class="flex gap-2">${[['v', 'Advantages'], ['d', 'Disadvantages']].map(([k, n]) => `<button data-act="vsub" data-k="${k}" class="rounded-full px-4 py-1.5 text-sm ${vsub === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 hover:bg-slate-800'}">${n}</button>`).join('')}<input data-q value="${busca}" placeholder="Search..." class="field min-w-0 flex-1"></div>` +
      `<div class="space-y-2">${lista}</div>`;
  }
  if (tab === 'mag') {
    const lim = Math.floor(K().limSob * total()), g = gasto(MAGK), viaMax = Math.floor(total() / 10);
    return card('Magic', MAG.map(([k, n, st, a]) => row(n, step('pt', k, s.pts[k] || 0, st) + `<div class="val">${finalMag(k, a)}</div>`,
      k === 'zeon' ? `${K().zeon} DP per 5 Zeon, base ${zeonBase(A('pod'))} (Power)` : k === 'via' ? `1 DP per level, maximum ${viaMax} DP` : `${preco(k)} DP per point`)).join('') +
      `<p class="mt-3 text-sm ${g > lim || (s.pts.via || 0) > viaMax ? 'text-red-400' : 'text-slate-400'}">Supernatural: ${g}/${lim} DP (class limit)</p>`);
  }
  if (tab === 'sob') return card('Psychic', SOBRE.map(([k, n]) => row(n, step('pt', k, s.pts[k] || 0, 5), `${K()[k]} DP per point`)).join('') +
      `<p class="mt-3 text-sm ${gasto(['psi']) > Math.floor(K().limPsi * total()) ? 'text-red-400' : 'text-slate-400'}">Psychic: ${gasto(['psi'])}/${Math.floor(K().limPsi * total())} DP (class limit)</p>`);
  if (tab === 'sec') {
    const u = natUso();
    return card('Natural bonus', `<p class="text-sm ${natOk() ? 'text-slate-400' : 'text-red-400'}">${semNat() ? 'No natural bonus (disadvantage).' : `Physical ${u.f}/${s.nivel}, mental ${u.m}/${s.nivel}${extraNat() ? `, extra ${u.sobra}/${s.nivel}` : ''}. Each point adds the skill's attribute bonus again.`}</p>`) +
      naCard('na', 'Natural Ability (+10)', 'Choose 5 different secondary abilities at each level. Each choice adds +10.') + (ehNovel() ? naCard('nv', 'Freelancer innate bonus (+10)', 'The Freelancer gets 5 more choices at each level, also +10 each.') : '') +
      SEC.map(([g, n]) => card(`${n} <span class="text-sm text-slate-500">${K()[g]} DP per point</span>`, SKS.filter(h => h.g === g).map(h => row(h.nome,
        `<div class="flex items-center gap-3"><div class="text-center"><div class="text-[10px] text-slate-500">pts</div>${step('pt', h.id, s.pts[h.id] || 0, 5)}</div>${semNat() ? '' : `<div class="text-center"><div class="text-[10px] text-slate-500">nat</div>${step('nat', h.id, s.nat[h.id] || 0)}</div>`}<span class="val">${skFinal(h)}</span></div>`,
        `${ABR(h.a)} ${bonus(A(h.a)) >= 0 ? '+' : ''}${bonus(A(h.a))}${reducao(h) ? `, cost ${precoSk(h)} DP (reduced)` : ''}${bonusVant(h) ? `, advantages +${bonusVant(h)}` : ''}${natAbBonus(h) ? `, natural ability +${natAbBonus(h)}` : ''}`)).join(''))).join('');
  }
  const soma = Object.values(s.elan).reduce((a, b) => a + b, 0);
  const col = (tipo: string) => card(tipo, elanData.filter(g => g.tipo === tipo).map(g => {
    const sync = s.elan[g.nome] || 0, gasto = elSpent(g);
    const dons = g.dons.map(d => {
      const tem = s.dons.includes(d.id), m = tem ? '' : elMotivo(g, d);
      return `<div class="flex items-center justify-between gap-2 border-t border-slate-800 py-1.5 text-sm"><div><span class="${tem ? 'text-amber-300' : ''}">${d.nome}</span><div class="text-xs text-slate-500">cost ${d.c}, min. ${d.min}${d.req.length ? `, requires ${d.req.map(r => g.dons.find(x => x.id === r)?.nome ?? r).join(', ')}` : ''}</div>${fxInfo(d.id, tem)}</div><button data-act="edon" data-k="${d.id}" class="rounded px-3 py-1 ${tem ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-amber-300 hover:bg-amber-500 hover:text-slate-950'} disabled:opacity-40" ${m ? `disabled title="${m}"` : ''}>${tem ? 'Remove' : 'Acquire'}</button></div>`;
    }).join('');
    return `<details data-g="elan:${g.nome}" class="rounded-lg bg-slate-900/50 px-3" ${open.has('elan:' + g.nome) ? 'open' : ''}><summary class="flex cursor-pointer items-center justify-between py-2"><span class="text-amber-300">${g.nome}</span><span class="tabular-nums text-xs text-slate-400">${sync ? `${sync - gasto}/${sync} free` : 'no Elan'}</span></summary>${row('Synchronization', `<div class="flex items-center gap-2"><button data-act="elan" data-k="${g.nome}" data-d="-1" class="${BT}" aria-label="Decrease ${g.nome} synchronization">−</button><input type="number" inputmode="numeric" min="${gasto}" max="100" step="1" data-f="elansync" data-k="${g.nome}" value="${sync}" class="${FIELD} w-20 text-center" aria-label="${g.nome} synchronization"><button data-act="elan" data-k="${g.nome}" data-d="1" class="${BT}" aria-label="Increase ${g.nome} synchronization">+</button></div>`, `type a value from ${gasto} to 100 (the minimum is what you already spent on gifts)`)}${dons}</details>`;
  }).join('<div class="h-2"></div>'));
  return `<div class="grid gap-4 md:grid-cols-2">${col('Beryl')}${col('Shajad')}</div><p class="mt-3 text-sm text-slate-400">Total synchronization: ${soma}. Gifts acquired: ${s.dons.length}.</p>`;
}

const GRUPOS_NAV: [string, string[]][] = [['Overview', ['sheet']], ['Character', ['atr', 'raca', 'cmb', 'sec']], ['Powers', ['ki', 'mag', 'via', 'sob', 'inv', 'elan']], ['Build', ['vant', 'eq']]];
function render() {
  const pct = clamp((dpGasto() / total()) * 100, 0, 100), duas = ['sheet', 'cmb', 'sec'].includes(tab), anim = tab !== lastTab;
  lastTab = tab;
  const claro = document.documentElement.classList.contains('light'), ruim = dpLivre() < 0;
  const acoes: [string, string, string][] = [['tema', ico(claro ? 'moon' : 'sun'), 'Theme'], ['print', ico('printer'), 'Print'], ['export', ico('download'), 'Export'], ['import', ico('upload'), 'Import'], ['reset', ico('rotate-ccw'), 'New']];
  const tile = (l: string, v: string | number, cor = 'text-amber-300', bad = false, extra = '') => `<div class="stat cursor-help ${bad ? 'ring-red-400/70' : ''}" data-tip="${TIP_HUD[l] ?? ''}" tabindex="0"><div class="stat-label">${l}</div><div class="text-base font-semibold tabular-nums ${bad ? 'text-red-400' : cor}">${v}</div>${extra}</div>`;
  hideTip();
  document.getElementById('app')!.innerHTML = `
  <div class="min-h-screen lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] print:block">
    ${menuOpen ? '<div data-act="menu" class="fixed inset-0 z-30 bg-black/60 lg:hidden print:hidden"></div>' : ''}
    <aside id="side" aria-label="Main navigation" class="fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-y-auto border-r border-slate-700/70 bg-slate-900 p-4 transition-[transform,visibility] duration-200 print:hidden lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-auto lg:translate-x-0 lg:visible ${menuOpen ? 'translate-x-0' : 'max-lg:invisible max-lg:-translate-x-full'}">
      <div class="mb-5 flex items-center gap-3 px-2"><span class="text-amber-400">${ico('scroll-text', 'h-7 w-7')}</span><div class="min-w-0 flex-1"><div class="whitespace-nowrap font-serif text-base font-bold leading-tight tracking-wide text-amber-300 lg:text-lg">Anima Forge</div><div class="stat-label">Character builder</div></div><button data-act="menu" class="btn h-8 w-8 px-0 lg:hidden" aria-label="Close menu">${ico('x')}</button></div>
      <nav class="space-y-4">${GRUPOS_NAV.map(([g, ks]) => `<div><div class="stat-label mb-1 px-3">${g}</div><div class="space-y-0.5">${ks.map(k => `<button data-act="tab" data-k="${k}" class="nav-item" ${tab === k ? 'aria-current="page"' : ''}>${ico(TAB_ICON[k], 'h-4 w-4 shrink-0')}<span>${TABS.find(x => x[0] === k)![1]}</span></button>`).join('')}</div></div>`).join('')}</nav>
      <div class="mt-4 space-y-0.5 border-t border-slate-700/70 pt-3 sm:hidden"><div class="stat-label mb-1 px-3">Tools</div>${acoes.map(([a, ic, n]) => `<button data-act="${a}" class="nav-item">${ic}<span>${n}</span></button>`).join('')}</div>
      <p class="mt-auto px-3 pt-6 text-[10px] text-slate-500">Unofficial fan tool</p>
    </aside>
    <div class="min-w-0">
      <header class="sticky top-0 z-20 border-b border-slate-700/70 bg-slate-950/90 backdrop-blur print:hidden">
        <div class="mx-auto flex h-14 max-w-6xl items-center gap-2 px-3">
          <button data-act="menu" class="btn h-9 w-9 shrink-0 px-0 lg:hidden" aria-label="Open menu" aria-expanded="${menuOpen}" aria-controls="side">${ico('menu', 'h-5 w-5')}</button>
          <button data-act="avatar" title="Change portrait" aria-label="Change portrait" class="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-slate-900 text-slate-500 ring-1 ring-slate-700 outline-none transition hover:ring-amber-400 focus-visible:ring-2 focus-visible:ring-amber-400">${s.avatar ? `<img src="${s.avatar}" class="h-full w-full object-cover" alt="">` : ico('user', 'mx-auto h-5 w-5')}</button>
          <input data-f="nome" value="${esc(s.nome)}" placeholder="Character name" aria-label="Character name" class="field h-9 min-w-0 flex-1 font-serif text-base text-amber-300">
          <div class="hidden gap-1 sm:flex">${acoes.map(([a, ic, n]) => `<button data-act="${a}" title="${n}" aria-label="${n}" class="btn h-9 px-2.5">${ic}<span class="hidden xl:inline">${n}</span></button>`).join('')}</div>
        </div>
      </header>
      <section aria-label="Character status" class="border-b border-slate-700/70 bg-slate-950/90 backdrop-blur lg:sticky lg:top-14 lg:z-10 print:hidden">
        <div class="mx-auto flex max-w-6xl flex-col gap-2 px-3 py-2.5 lg:flex-row lg:items-center">
          <div class="flex items-center gap-2">
            <select data-f="classe" aria-label="Class" class="field min-w-0 flex-1 lg:w-44 lg:flex-none">${classes.map(c => `<option value="${c.id}" ${c.id === s.classe ? 'selected' : ''}>${c.nome}</option>`).join('')}</select>
            <div class="flex items-center gap-2"><span class="stat-label">Level</span>${step('lvl', '', s.nivel)}</div>
          </div>
          <div class="grid flex-1 grid-cols-4 gap-2 sm:grid-cols-7">${tile('Free DP', dpLivre(), 'text-amber-300', ruim, `<div class="mt-1 h-1 overflow-hidden rounded bg-slate-800" role="progressbar" aria-label="Development points spent" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><div class="h-full ${ruim ? 'bg-red-400' : 'bg-amber-400'} transition-all" style="width:${pct}%"></div></div>`)}${tile('CP', pcLivres(), 'text-emerald-300', pcLivres() < 0)}${tile('Life', pv(), 'text-rose-300')}${tile('Initiative', ini())}${tile('Ki', kiTotal(), 'text-sky-300')}${tile('Zeon', finalMag('zeon', ''), 'text-violet-300')}${tile('Total DP', total(), 'text-slate-300')}</div>
        </div>
      </section>
      <main class="mx-auto max-w-6xl px-3 py-5 pb-16 print:p-0 ${anim ? 'fade-in' : ''} ${duas ? 'lg:columns-2 lg:gap-4 [&>*]:mb-4 [&>*]:break-inside-avoid [&>:only-child]:[column-span:all]' : 'space-y-4'}">${painel()}</main>
    </div>
  </div>`;
}

const ESP: Record<string, string> = { HB_CM: 'cm', 'Habilidad de Ataque': 'atk', 'Habilidad de Parada': 'par', 'Habilidad de Esquiva': 'esq', 'Llevar Armadura': 'arm', 'Proyección Mágica': 'mag', 'Proyección Psíquica': 'psi', Zeon: 'zeon', ACT: 'act', HB_REGENERACION_ZEONICA: 'reg', HB_NIVEL_DE_VIA: 'via', Convocar: 'conv', Dominar: 'dom', Atar: 'ata', Desconvocar: 'des' };
for (const [k, n] of [['Agilidad', 'agi'], ['Constitución', 'con'], ['Destreza', 'des'], ['Fuerza', 'for'], ['Poder', 'pod'], ['Voluntad', 'von']]) { ESP['Ki ' + k] = 'ki_' + n; ESP['Acumulación Ki ' + k] = 'acu_' + n; }
const ATK: Record<string, string> = { AGI: 'agi', CON: 'con', DES: 'des', FUE: 'for', INT: 'int', PER: 'per', POD: 'pod', VOL: 'von' };
/* eslint-disable @typescript-eslint/no-explicit-any */
function importarAntigo(o: any): string[] {
  const av: string[] = [], n = novo(), L = legado as unknown as Record<string, Record<string, string>>, OPC = (legado as unknown as { origenPC: string[] }).origenPC, dadosElan: string[] = [], opcoesElan: Record<string, string> = {};
  const cl = classes.find(c => (c as { cat?: string }).cat === o.categoria);
  if (cl) n.classe = cl.id; else av.push(`Class not recognized (${o.categoria}); using ${C().nome}.`);
  n.pcExtra = (o.aumentosCaracteristicas ?? []).filter((a: any) => a.estado === 'gastado' && a.uso === 'PC').length;
  n.nome = o.nombre || ''; n.nivel = clamp(Number(o.nivel) || 1, 1, 30); n.sexo = o.sexo === 'Mujer' ? 'm' : 'h';
  if (racas.some(r => r.id === o.raza)) n.raca = o.raza; else av.push(`Race not recognized (${o.raza}).`);
  for (const x of [...(o.ventajas ?? []), ...(o.desventajas ?? [])]) {
    if (typeof x.ventaja === 'string' && x.ventaja.startsWith('ELAN_VENTAJA_')) { dadosElan.push(L.elanGrant[x.ventaja] ?? x.ventaja); if (ATK[x.opcion]) opcoesElan[L.elanGrant[x.ventaja] ?? x.ventaja] = ATK[x.opcion]; continue; }
    if (!OPC.includes(x.origen)) continue;
    const v = vantagens.find(y => y.id === (L.vent[x.ventaja] ?? x.ventaja));
    if (!v) { av.push(`Advantage/disadvantage not found: ${x.ventaja}.`); continue; }
    const c = v.custos.includes(x.pc) ? x.pc : v.custos.includes(-x.pc) ? -x.pc : v.custos[0];
    const godOp = elanData.find(g => g.id === x.opcion)?.nome;
    const op = godOp ?? (v.lista === 'LISTA_CARACTERISTICAS' ? ATK[x.opcion] : v.lista === 'LISTA_HABILIDAD_COMBATE' ? ESP[x.opcion] : v.lista === 'LISTA_HABILIDADES_SECUNDARIAS' ? L.sk[x.opcion] : v.lista === 'LISTA_TIPOS_SECUNDARIAS' ? L.tipos[x.opcion] : undefined);
    if (v.lista && !op) av.push(`Option not recognized in "${v.nome}" (${x.opcion}).`);
    n.vent.push(op ? { id: v.id, c, o: op } : { id: v.id, c });
  }
  s = n;
  ATTRS.forEach(([k], i) => {
    const d = n.vent.reduce((a, x) => a + (x.o === k ? (ef(x) === 'sumarUnoAUnaCaracteristica' ? 1 : ef(x) === 'restarDosAUnaCaracteristica' ? -2 : 0) : 0), 0);
    n.at[k] = clamp((o.caracteristicas?.[i] ?? 5) - rAt(k) - d, 1, 20);
  });
  for (const h of o.allHabilidades ?? []) {
    const k = ESP[h.habilidad] ?? L.sk[h.habilidad], pd = (Number(h.PDinvertidos) || 0) + (Number(h.PDinvertidosPrevios) || 0);
    const st = ['act', 'reg', 'via'].includes(k) || k?.startsWith('ki_') || k?.startsWith('acu_') ? 1 : 5;
    if (k && pd && preco(k) > 0) n.pts[k] = Math.round(pd / preco(k) / st) * st;
  }
  const vm = (o['Múltiplos de vida']?.PDinvertidos || 0) + (o['Múltiplos de vida']?.PDinvertidosPrevios || 0); if (vm && K().vidaMult) n.vida = Math.round(vm / K().vidaMult);
  for (const b of o.bonificadoresNaturales ?? []) for (const f of ['fisico', 'mental', 'extra']) { const id = L.sk[b?.[f]]; if (id) n.nat[id] = (n.nat[id] || 0) + 1; }
  for (const b of o.bonos ?? []) if (b.origen === 'ORIGEN_HABILIDAD_NATURAL' && b.nivel && L.sk[b.item]) { while (n.natAb.length < b.nivel) n.natAb.push(['', '', '', '', '']); n.natAb[b.nivel - 1][b.indice] = L.sk[b.item]; }
  (o.bonoNovel ?? []).forEach((arr: string[] | null, lvl: number) => { if (!arr || lvl < 1) return; while (n.novel.length < lvl) n.novel.push(['', '', '', '', '']); arr.forEach((nm, i) => { if (L.sk[nm]) n.novel[lvl - 1][i] = L.sk[nm]; }); });
  for (const x of o.esferasMetamagicas ?? []) for (const q of x?.arcanaSephirah ?? []) { if (meta.nodes.some(nn => nn.p === q)) { if (!n.esf.includes(q)) n.esf.push(q); } else av.push(`Arcana Sephirah position not recognized: ${q}.`); }
  for (const x of o.habilidadesKi ?? []) { const nm = typeof x === 'string' ? x : x?.nombre; if (kiabil.some(k => k.id === nm)) n.kiHab.push(nm); else av.push(`Ki ability not recognized: ${nm}.`); }
  for (const e of o.elan ?? []) {
    const g = elanData.find(x => x.id === e.nombre);
    if (!g) { av.push(`Elan not recognized: ${e.nombre}.`); continue; }
    n.elan[g.nome] = Number(e.sincronizacion) || 0;
    for (const d of e.dones ?? []) { const id = typeof d === 'string' ? d : d.nombre; if (g.dons.some(x => x.id === id)) n.dons.push(id); else av.push(`Elan gift not recognized: ${id}.`); }
  }
  for (const id of dadosElan) {
    const g = elanData.find(x => x.dons.some(d => d.id === id));
    if (g && !n.dons.includes(id)) n.dons.push(id); else if (!g) av.push(`Elan gift/power not found: ${id}.`);
  }
  n.donOpt = opcoesElan;
  for (const v of o.viasMagia ?? []) {
    const id = L.vias[v.via] ?? v.via;
    if (magia.vias.some(x => x.id === id)) n.vias.push({ id, n: Number(v.nivel) || 0 }); else av.push(`Path not recognized: ${v.via}.`);
    if (v.conjurosLibres?.length) av.push('The free spells you chose were not imported; choose them again in the Paths tab.');
  }
  const add = (t: string, lista: any[], campo: string, vest = false) => { for (const x of lista ?? []) { const id = x[campo]; if (catalogo(t).some(i => i.id === id)) n.eq.push({ t, id, ...(vest && x.equipado ? { w: true } : {}) }); else av.push(`Item not found: ${id}.`); } };
  add('a', o.armas, 'arma'); add('r', o.armaduras, 'armadura', true); add('e', o.equipoComprado, 'equipoComprado');
  const rest = ((o.dinero?.oro || 0) * 100) + ((o.dinero?.plata || 0) * 10) + (o.dinero?.cobre || 0), tot = Math.max(0, rest + n.eq.reduce((a, x) => a + cobre(itemDe(x).p), 0) - riqueza());
  n.ouro = [Math.floor(tot / 100), Math.floor((tot % 100) / 10), tot % 10];
  for (const k of ['tecnicasKi', 'artesMarciales', 'disciplinasPsiquicas', 'arsMagnus', 'conjurosSueltos', 'esferasMetamagicas']) if (o[k]?.length) av.push(`Not imported (does not exist in the new system yet): ${k}.`);
  s = n;
  return av;
}
const save = () => localStorage.setItem(KEY, JSON.stringify(s));
const app = document.getElementById('app')!;
app.addEventListener('click', e => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
  if (!t) return;
  const { act, k = '', d = '0' } = t.dataset, n = Number(d);
  if (act === 'tab') { tab = k; busca = ''; menuOpen = false; }
  else if (act === 'lvl') s.nivel = clamp(s.nivel + n, 1, 30);
  else if (act === 'at') s.at[k] = clamp(s.at[k] + n, 1, 20);
  else if (act === 'pt') { if (k === 'cm' && n < 0 && mkTotal() + n < mkGasto()) return; s.pts[k] = Math.max(0, (s.pts[k] || 0) + n); }
  else if (act === 'esf') { const q = Number(k); if (s.esf.includes(q)) s.esf = s.esf.filter(x => x !== q); else if (!esfMotivo(nodo(q))) s.esf.push(q); else return; }
  else if (act === 'kihab') { if (s.kiHab.includes(k)) rmKi(k); else if (!kiMotivo(kiById(k))) s.kiHab.push(k); else return; }
  else if (act === 'vida') s.vida = Math.max(0, s.vida + n);
  else if (act === 'elan') s.elan[k] = clamp((s.elan[k] || 0) + n, elSpent(elanData.find(g => g.nome === k)!), 100);
  else if (act === 'edon') {
    const g = elanData.find(x => x.dons.some(d => d.id === k))!, d = g.dons.find(x => x.id === k)!;
    if (s.dons.includes(k)) rmDon(k);
    else if (!elMotivo(g, d)) s.dons.push(k);
    else return;
  }
  else if (act === 'nat') {
    const antes = s.nat[k] || 0;
    s.nat[k] = Math.max(0, antes + n);
    if (n > 0 && !natOk()) { s.nat[k] = antes; return; }
  }
  else if (act === 'viaadd') {
    const sel = app.querySelector<HTMLSelectElement>('select[data-vsel]');
    if (!sel?.value || s.vias.some(v => v.id === sel.value)) return;
    s.vias.push({ id: sel.value, n: 0 });
  }
  else if (act === 'viadel') { const v = s.vias.splice(Number(k), 1)[0]; if (v) { s.vias.push(v); s.vias.pop(); for (const key of Object.keys(s.livres)) if (key.startsWith(v.id + ':')) delete s.livres[key]; } }
  else if (act === 'via') {
    const i = s.vias.findIndex(v => v.id === k), nv = s.vias[i].n + n;
    if (nv < 0 || nv > nmax() || (n > 0 && viaGasto() + n * viaCoste(i) > viaPool())) return;
    s.vias[i].n = nv; limpaLivres(k);
  }
  else if (act === 'esub') esub = k;
  else if (act === 'iadd') s.invoc.push({ nome: '', resumo: '', pacto: '', aparencia: '', difInicial: '', custoInicial: '', efeitos: [novoEf()] }), open.add('inv:' + (s.invoc.length - 1));
  else if (act === 'idel') { if (!confirm('Delete this invocation and all its effects?')) return; s.invoc.splice(Number(k), 1); }
  else if (act === 'ifxadd') s.invoc[Number(k)]?.efeitos.push(novoEf());
  else if (act === 'ifxdel') { const [a, b] = k.split(':').map(Number); s.invoc[a]?.efeitos.splice(b, 1); }
  else if (act === 'cadd') s.custom.push({ nome: '', tipo: 'Weapon', bonus: 0, desc: '' });
  else if (act === 'cdel') { if (!confirm('Delete this magic item?')) return; s.custom.splice(Number(k), 1); }
  else if (act === 'eadd') { const [tp, id] = k.split(':'); s.eq.push({ t: tp, id }); }
  else if (act === 'edel') s.eq.splice(Number(k), 1);
  else if (act === 'ewear') s.eq[Number(k)].w = !s.eq[Number(k)].w;
  else if (act === 'pcx') s.pcExtra = clamp(s.pcExtra + n, 0, 20);
  else if (act === 'vsub') vsub = k;
  else if (act === 'vdel') s.vent.splice(n === 0 ? Number(k) : 0, 1);
  else if (act === 'vadd') {
    const v = vById(k), sel = app.querySelector<HTMLSelectElement>(`select[data-vc="${k}"]`), c = sel ? Number(sel.value) : v.custos[0];
    if (motivo(v, c)) return;
    const so = app.querySelector<HTMLSelectElement>(`select[data-vo="${k}"]`);
    s.vent.push(so ? { id: k, c, o: so.value } : { id: k, c });
  }
  else if (act === 'tema') { const l = document.documentElement.classList.toggle('light'); localStorage.setItem('anima-tema', l ? 'light' : 'dark'); }
  else if (act === 'menu') menuOpen = !menuOpen;
  else if (act === 'avatar') { document.getElementById('avt')!.click(); return; }
  else if (act === 'avatardel') s.avatar = '';
  else if (act === 'print') { tab = 'sheet'; busca = ''; menuOpen = false; render(); window.print(); return; }
  else if (act === 'reset') { if (!confirm('Start a new character?')) return; s = novo(); }
  else if (act === 'import') { document.getElementById('imp')!.click(); return; }
  else if (act === 'export') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }));
    a.download = `${s.nome || 'personagem'}.anima.json`; a.click(); return;
  }
  save(); render();
});
app.addEventListener('change', e => {
  const t = e.target as HTMLInputElement;
  if (t.dataset.f === 'nome') s.nome = t.value;
  else if (t.dataset.f === 'classe') s.classe = t.value;
  else if (t.dataset.f === 'raca') s.raca = t.value;
  else if (t.dataset.f === 'sexo') s.sexo = t.value;
  else if (t.dataset.f === 'natab') {
    const arr = t.dataset.t === 'na' ? s.natAb : s.novel, l = Number(t.dataset.l), i = Number(t.dataset.i);
    while (arr.length <= l) arr.push(['', '', '', '', '']);
    arr[l][i] = t.value;
  }
  else if (t.dataset.f === 'elansync') {
    const k = t.dataset.k!, g = elanData.find(x => x.nome === k)!;
    s.elan[k] = clamp(Math.floor(Number(t.value)) || 0, elSpent(g), 100);
  }
  else if (t.dataset.f === 'donopt') { if (t.value) s.donOpt[t.dataset.k!] = t.value; else delete s.donOpt[t.dataset.k!]; }
  else if (t.dataset.f === 'inv') {
    const inv = s.invoc[Number(t.dataset.i)], k = t.dataset.k!;
    if (inv) { const alvo = (t.dataset.j !== undefined ? inv.efeitos[Number(t.dataset.j)] : inv) as unknown as Record<string, string> | undefined; if (alvo) alvo[k] = t.value; save(); }
    return;
  }
  else if (t.dataset.f === 'cust') {
    const c = s.custom[Number(t.dataset.i)], k = t.dataset.k as 'nome' | 'tipo' | 'bonus' | 'desc';
    if (c) { if (k === 'bonus') c.bonus = Number(t.value); else c[k] = t.value; save(); }
    return;
  }
  else if (t.dataset.f === 'ouro') s.ouro[Number(t.dataset.k)] = Math.max(0, Math.floor(Number(t.value)) || 0);
  else if (t.dataset.f === 'livre') { if (t.value) s.livres[t.dataset.k!] = t.value; else delete s.livres[t.dataset.k!]; }
  else return;
  save(); render();
});
app.addEventListener('input', e => {
  const t = e.target as HTMLInputElement;
  if (!('q' in t.dataset)) return;
  busca = t.value;
  const q = busca.toLowerCase();
  app.querySelectorAll<HTMLElement>('[data-n]').forEach(r => r.classList.toggle('hidden', !!q && !r.dataset.n!.includes(q)));
  app.querySelectorAll<HTMLDetailsElement>('details[data-g]').forEach(d => { d.open = !!q || open.has(d.dataset.g!); });
});
app.addEventListener('toggle', e => {
  const d = e.target as HTMLDetailsElement;
  if (d.dataset.g && (tab !== 'vant' || !busca)) d.open ? open.add(d.dataset.g) : open.delete(d.dataset.g);
}, true);
document.getElementById('avt')!.addEventListener('change', e => {
  const f = (e.target as HTMLInputElement).files?.[0];
  if (!f) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => {
    const c = document.createElement('canvas'), z = Math.min(img.width, img.height);
    c.width = c.height = 128;
    c.getContext('2d')!.drawImage(img, (img.width - z) / 2, (img.height - z) / 2, z, z, 0, 0, 128, 128);
    s.avatar = c.toDataURL('image/jpeg', 0.8); URL.revokeObjectURL(url); save(); render();
  };
  img.src = url;
});
document.getElementById('imp')!.addEventListener('change', async e => {
  const f = (e.target as HTMLInputElement).files?.[0];
  if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    if (j && j.allHabilidades) { const av = importarAntigo(j); save(); render(); alert('Character imported from the old system.' + (av.length ? '\n\nWarnings:\n- ' + [...new Set(av)].join('\n- ') : '')); }
    else { s = { ...novo(), ...j }; save(); render(); }
  } catch { alert('Invalid file.'); }
});
/* Tooltip acessível: um único elemento flutuante, aberto por mouse, foco (teclado e toque) e fechado por Esc */
const tipEl = document.createElement('div');
tipEl.id = 'tip'; tipEl.setAttribute('role', 'tooltip');
tipEl.className = 'pointer-events-none fixed left-0 top-0 z-50 hidden max-w-xs rounded-lg bg-slate-800 px-3 py-2 text-xs leading-relaxed text-slate-200 shadow-xl ring-1 ring-slate-600';
document.body.appendChild(tipEl);
let tipAlvo: HTMLElement | null = null;
const hideTip = () => { tipEl.classList.add('hidden'); tipAlvo?.removeAttribute('aria-describedby'); tipAlvo = null; };
const showTip = (el: HTMLElement) => {
  const txt = el.dataset.tip; if (!txt) return;
  hideTip(); tipAlvo = el; tipEl.textContent = txt; tipEl.classList.remove('hidden'); el.setAttribute('aria-describedby', 'tip');
  const r = el.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  const x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)), y = r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8;
  tipEl.style.transform = `translate(${x}px, ${y}px)`;
};
const tipDe = (e: Event) => (e.target as Element).closest?.('[data-tip]') as HTMLElement | null;
document.addEventListener('pointerover', e => { if ((e as PointerEvent).pointerType === 'mouse') { const el = tipDe(e); if (el) showTip(el); } });
document.addEventListener('pointerout', e => { if ((e as PointerEvent).pointerType === 'mouse' && tipDe(e)) hideTip(); });
document.addEventListener('focusin', e => { const el = tipDe(e); if (el) showTip(el); });
document.addEventListener('focusout', e => { if (tipDe(e)) hideTip(); });
window.addEventListener('scroll', hideTip, { passive: true, capture: true });

/* Impressão: força o tema claro (papel) em qualquer caminho, inclusive Ctrl+P, e restaura depois */
let claroAntes: boolean | null = null;
window.addEventListener('beforeprint', () => { const h = document.documentElement.classList; if (claroAntes === null) claroAntes = h.contains('light'); h.add('light'); });
window.addEventListener('afterprint', () => { if (claroAntes === false) document.documentElement.classList.remove('light'); claroAntes = null; render(); });

render();

document.addEventListener('keydown', e => { if (e.key === 'Escape') { hideTip(); if (menuOpen) { menuOpen = false; render(); } } });

app.addEventListener('keydown', e => {
  const alvo = (e.target as Element).closest?.('[data-act="esf"][role="button"]');
  if (alvo && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); (alvo as unknown as HTMLElement).dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
