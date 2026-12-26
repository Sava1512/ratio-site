import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pricesPath = path.join(rootDir, 'src/data/prices.json');
const avitoPath = path.resolve(rootDir, '../listing_ready_to_paste.md');
const journalDir = path.join(rootDir, 'src/content/journal');

function loadPrices() {
  return JSON.parse(fs.readFileSync(pricesPath, 'utf8'));
}

function savePrices(data) {
  fs.writeFileSync(pricesPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fmtNum(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function fmtEntry(item, { avito = false, noSuffix = false } = {}) {
  const cur = '₽';
  const suf = noSuffix ? '' : (item.suffix || '');
  if (item.mode === 'custom' || item.min == null) {
    return avito && item.avitoFallback ? item.avitoFallback : (item.customLabel || 'по смете');
  }
  if (item.mode === 'plus') return `+${fmtNum(item.min)} ${cur}${suf}`;
  if (item.mode === 'from') return `от ${fmtNum(item.min)} ${cur}${suf}`;
  if (item.mode === 'range' && item.max != null) {
    return avito ? `от ${fmtNum(item.min)} ${cur}` : `${fmtNum(item.min)} – ${fmtNum(item.max)} ${cur}${suf}`;
  }
  return `${fmtNum(item.min)} ${cur}${suf}`;
}

function parsePriceInput(raw, prev) {
  const s = raw.trim().toLowerCase().replace(/\s+/g, '');
  if (!s) return null;
  if (['custom', 'смета', 'посмете'].includes(s)) {
    return { ...prev, mode: 'custom', min: null, max: null, customLabel: 'по смете' };
  }
  let m = s.match(/^(от|from)(\d+)$/);
  if (m) return { ...prev, mode: 'from', min: Number(m[2]), max: null };
  m = s.match(/^\+(\d+)$/);
  if (m) return { ...prev, mode: 'plus', min: Number(m[1]), max: null };
  m = s.match(/^(\d+)[-–](\d+)$/);
  if (m) return { ...prev, mode: 'range', min: Number(m[1]), max: Number(m[2]) };
  m = s.match(/^(\d+)$/);
  if (m) return { ...prev, mode: prev.mode === 'from' ? 'from' : 'fixed', min: Number(m[1]), max: null };
  throw new Error('Формат: 4000 | от 3000 | 3500-5500 | +1000 | смета');
}

function syncAvitoAndCases(data) {
  const it = data.items;
  const f = (k, opts) => fmtEntry(it[k], { avito: true, noSuffix: true, ...opts });

  // 1. Update journal EXP-* costs (sync with upper bracket prices)
  const caseMap = {
    'exp-037-retroid-pocket-4-pro-setup.md': `${fmtNum(it.remoteAndroid.min)} ₽ (работа)`,
    'exp-041-steam-deck-lcd-ssd-to.md': `${fmtNum(it.caseSsdTo.min)} ₽ (работа)`,
    'exp-042-steam-deck-oled-dualboot.md': `${fmtNum(it.dualBoot.min)} ₽ (работа)`
  };
  let updatedCases = 0;
  for (const [file, costVal] of Object.entries(caseMap)) {
    const fp = path.join(journalDir, file);
    if (!fs.existsSync(fp)) continue;
    const before = fs.readFileSync(fp, 'utf8');
    const after = before.replace(/^cost:\s*".*"$/m, `cost: "${costVal}"`);
    if (after !== before) {
      fs.writeFileSync(fp, after, 'utf8');
      updatedCases++;
    }
  }

  // 2. Sync markers in listing_ready_to_paste.md
  let avitoUpdated = false;
  if (fs.existsSync(avitoPath)) {
    let md = fs.readFileSync(avitoPath, 'utf8');
    const tableBlock = [
      '<!-- PRICES_TABLE_START -->',
      '| Позиция в прайс-листе | Цена |',
      '|---|---:|',
      `| Диагностика портативной игровой консоли | ${f('diagnostics')} |`,
      `| Удалённая консультация и настройка консоли | ${f('remoteBase')} |`,
      `| Настройка ретро-консоли на Linux (Anbernic, Miyoo, Trimui, R36S) | ${f('remoteLinux')} |`,
      `| Настройка Android-консоли (Retroid Pocket, AYN Odin, Anbernic) | ${f('remoteAndroid')} |`,
      `| Настройка Windows / SteamOS / DualBoot на Steam Deck | ${f('remoteX86')} |`,
      `| Dual-boot SteamOS + Windows 11 под ключ | ${fmtNum(it.dualBoot.min)} ₽ |`,
      `| Настройка и обновление системного ПО Nintendo Switch / 3DS | ${f('remoteSwitch')} |`,
      `| Перенос данных, настройка карты памяти и эмуляторов | ${f('dataTransfer')} |`,
      `| Замена SSD NVMe 2230/2280 (работа, без диска) | ${f('ssdUpgrade')} |`,
      `| Замена стиков на магнитные (Hall Effect) | ${f('sticksHallEffect')} |`,
      `| Чистка от пыли и замена термопасты / PTM7950 | ${f('coolingService')} |`,
      `| Ремонт кнопок, бамперов, триггеров, Joy-Con | ${f('buttonsRepair')} |`,
      `| Замена аккумулятора (работа, без АКБ) | ${f('batteryReplacement')} |`,
      `| Срочная настройка / ремонт день в день (доплата) | ${f('urgentSurcharge')} |`,
      '<!-- PRICES_TABLE_END -->'
    ].join('\n');

    const descBlock = [
      'Ориентиры стоимости:',
      `• Диагностика без ремонта — ${f('diagnostics')} (при ремонте — 0 ₽) / перенос данных на карту — ${f('dataTransfer')}.`,
      `• Удалённая настройка и помощь (Steam Deck, русификаторы, эмуляторы) — ${f('remoteBase')}.`,
      `• Ретро-консоли на Linux (ArkOS, Rocknix, Knulli, AmberELEC, OnionOS, GarlicOS) — ${f('remoteLinux')}.`,
      `• Android-консоли (EmulationStation-DE, автономные эмуляторы, профили графики) — ${f('remoteAndroid')}.`,
      `• Steam Deck / ROG Ally / Legion Go / GPD / AYANEO (Windows, SteamOS, драйверы) — ${f('remoteX86')}.`,
      `• Dual-boot SteamOS + Windows 11 под ключ — ${fmtNum(it.dualBoot.min)} ₽.`,
      `• Nintendo Switch / 3DS / 2DS (обновление системного ПО, настройка оболочек, перенос данных) — ${f('remoteSwitch')}.`,
      `• Замена SSD NVMe (работа, без диска) — ${f('ssdUpgrade')}; ТО охлаждения / PTM7950 — ${f('coolingService')}; замена АКБ (работа) — ${f('batteryReplacement')}.`
    ].join('\n');

    if (md.includes('<!-- PRICES_TABLE_START -->') && md.includes('<!-- PRICES_TABLE_END -->')) {
      md = md.replace(/<!-- PRICES_TABLE_START -->[\s\S]*?<!-- PRICES_TABLE_END -->/, tableBlock);
    }
    md = md.replace(/Ориентиры стоимости:\r?\n(?:• .*\r?\n)+/, descBlock + '\n');
    // Sync Hall Effect bullet inside repair block as well
    md = md.replace(/^(• Устранение дрифта: замена стиков или установка магнитных Hall Effect — ).*$/m, `$1${f('sticksHallEffect')}.`);
    // Sync urgent line
    md = md.replace(/^(• Срочно день в день \/ за сутки: ).*$/m, `$1${f('urgentSurcharge')}.`);
    fs.writeFileSync(avitoPath, md, 'utf8');
    avitoUpdated = true;
  }

  console.log(`Synced: ${updatedCases} journal case(s), Avito draft updated = ${avitoUpdated}`);
}

function printList(data) {
  const keys = Object.keys(data.items);
  console.log('\n=== ТЕКУЩИЕ ЦЕНЫ RATIO (src/data/prices.json) ===');
  keys.forEach((k, i) => {
    const it = data.items[k];
    console.log(`${String(i + 1).padStart(2, ' ')}. [${k}] ${fmtEntry(it).padEnd(18)} — ${it.label}`);
  });
  console.log('');
  return keys;
}

async function interactive() {
  const rl = readline.createInterface({ input, output });
  try {
    let data = loadPrices();
    while (true) {
      const keys = printList(data);
      console.log('Команды: номер позиции для правки | "sync" для обновления Авито и кейсов | "q" выход');
      const ans = (await rl.question('> ')).trim();
      if (!ans || ans.toLowerCase() === 'q') break;
      if (ans.toLowerCase() === 'sync') {
        syncAvitoAndCases(data);
        continue;
      }
      const idx = Number(ans) - 1;
      if (Number.isNaN(idx) || idx < 0 || idx >= keys.length) {
        console.log('Нет такой позиции.');
        continue;
      }
      const key = keys[idx];
      const cur = data.items[key];
      console.log(`Меняем "${cur.label}" (сейчас: ${fmtEntry(cur)}).`);
      console.log('Введи: 4000 (фикс) | от 3000 | 3500-5500 | +1000 | смета');
      const rawVal = await rl.question('Новая цена> ');
      try {
        const next = parsePriceInput(rawVal, cur);
        if (next) {
          data.items[key] = next;
          savePrices(data);
          syncAvitoAndCases(data);
          console.log(`✓ Обновлено: ${key} -> ${fmtEntry(next)}`);
        }
      } catch (err) {
        console.log('Ошибка:', err.message);
      }
    }
  } finally {
    rl.close();
  }
}

const args = process.argv.slice(2);
const cmd = (args[0] || '').toLowerCase();

if (!cmd) {
  await interactive();
} else if (cmd === 'list') {
  printList(loadPrices());
} else if (cmd === 'sync') {
  syncAvitoAndCases(loadPrices());
} else if (cmd === 'set') {
  const key = args[1];
  const rawVal = args.slice(2).join(' ');
  const data = loadPrices();
  if (!key || !data.items[key]) {
    console.error('Неизвестный ключ:', key);
    process.exit(1);
  }
  data.items[key] = parsePriceInput(rawVal, data.items[key]);
  savePrices(data);
  syncAvitoAndCases(data);
  console.log(`✓ ${key} -> ${fmtEntry(data.items[key])}`);
} else {
  console.log('Использование:\n  npm run prices\n  npm run prices -- list\n  npm run prices -- sync\n  npm run prices -- set <key> "<значение>"');
}
