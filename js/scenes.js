const SVG_OPEN =
  '<svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const GROUND = '<path class="sc-ground" d="M12 54h96"/>';

const dot = (cx, cy, r = 0.9) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;
const eyes = (x1, x2, y) => dot(x1, y) + dot(x2, y);
const spark = (x, y, mod = '') =>
  `<path class="sc-a sc-twinkle${mod}" d="M${x} ${y}l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z"/>`;

function fox(x, y, s = 1, variant = '') {
  const face =
    variant === 'smile' ? '<path d="M10 14Q13 17 16 14"/>' : '<path d="M11 14 13 16 15 14"/>';
  const headAttrs =
    variant === 'away'
      ? ' class="sc-shy"'
      : variant === 'up'
        ? ' transform="rotate(-8 13 12)"'
        : '';
  const eyeY = variant === 'up' ? 9.5 : 11;
  return (
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    '<path class="sc-sway" d="M21 31Q29 32 30 24Q30.5 19 26 17Q28 23 24 27Q22 29 21 29Z"/>' +
    '<path d="M8 19Q4 27 5 33L21 33Q22 27 18 19"/><path d="M11 25V33M15 25V33"/>' +
    `<g${headAttrs}><path d="M4 10 6 1 11 8"/><path d="M22 10 20 1 15 8"/>` +
    '<path d="M4 9Q4 18 13 19Q22 18 22 9Q18 5 13 5Q8 5 4 9Z"/>' +
    eyes(9.5, 16.5, eyeY) +
    face +
    '</g></g>'
  );
}

function wolf(x, y, s = 1) {
  return (
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    '<path d="M6 33Q-2 34 -3 27"/>' +
    '<path d="M9 20Q4 28 6 36L22 36Q24 28 19 20"/><path d="M11 27V36M17 27V36"/>' +
    '<path d="M4 11 5 0 12 8"/><path d="M24 11 23 0 16 8"/>' +
    '<path d="M4 10Q4 20 14 20Q24 20 24 10Q19 5 14 5Q9 5 4 10Z"/>' +
    eyes(10, 18, 12) +
    dot(14, 16) +
    '</g>'
  );
}

const SCENES = {
  // День 1: Лис улыбается, муравей с фотоаппаратом, вспышка-звёздочка
  1:
    SVG_OPEN +
    GROUND +
    fox(34, 21, 1, 'smile') +
    '<g><circle cx="94" cy="50" r="1.6"/><circle cx="98" cy="49.5" r="1.2"/><circle cx="101" cy="49" r="1"/>' +
    '<path d="M94 51.5 93 54M96 51 96 54M98 50.5 99 54"/><path d="M101.5 48 103 46M102 48.5 104 47.5"/></g>' +
    '<rect x="104" y="46" width="6" height="4.5" rx="1"/><circle cx="107" cy="48.2" r="1.1"/>' +
    '<path class="sc-a sc-flash" d="M107 38l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1Z"/>' +
    '</svg>',

  // День 2: Волк и Лис ставят последний кубик на крышу домика
  2:
    SVG_OPEN +
    GROUND +
    '<path d="M46 36H74V54H46Z"/><path d="M43 36 60 22 77 36"/><path d="M56 54V45H64V54"/>' +
    '<rect class="sc-drop" x="57" y="16" width="6" height="6" rx="1"/>' +
    '<path class="sc-a sc-flash sc-flash--late" d="M60 8l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>' +
    wolf(12, 18) +
    fox(84, 21) +
    '</svg>',

  // День 3: Лис смотрит на падающую звезду, из-за ёлки выглядывает леший
  3:
    SVG_OPEN +
    GROUND +
    '<path d="M96 12 88 26H104Z"/><path d="M96 22 86 38H106Z"/><path d="M96 34 84 50H108Z"/><path d="M96 50V54"/>' +
    '<g class="sc-peek"><path d="M80 40Q79 30 85 27"/>' +
    dot(82.5, 33) +
    '<path d="M84 27 82 21M82.5 23 79 21"/></g>' +
    fox(24, 21, 1, 'up') +
    '<g class="sc-shoot"><path class="sc-a" d="M46 10l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2Z"/>' +
    '<path class="sc-a sc-trail" d="M52 8 62 4"/></g>' +
    '</svg>',

  // День 4: Уставший Лис калачиком под дубом, рядом дымится кружка чая
  4:
    SVG_OPEN +
    GROUND +
    '<path d="M22 54V30"/><path d="M22 32Q18 30 16 26"/>' +
    '<path d="M8 26Q4 12 18 9Q33 5 37 16Q43 22 35 27Q20 32 8 26Z"/>' +
    '<g class="sc-breathe"><path d="M44 50Q42 40 52 38Q62 36 64 44Q65 50 58 51Q52 52 51 47Q50 43 55 42"/>' +
    '<path d="M48 39 49 34 53 38"/><path d="M54 45Q56 46 58 45"/>' +
    '<path d="M64 46Q69 50 63 53Q54 56 45 52"/></g>' +
    '<path d="M82 44H92V52H82Z"/><path d="M92 46Q96 48 92 50"/>' +
    '<path class="sc-steam" d="M85 40Q84 37 85 34"/><path class="sc-steam sc-steam--2" d="M89 40Q88 37 89 34"/>' +
    '</svg>',

  // День 5: Волшебный жёлудь с дубовым листочком покачивается и искрится
  5:
    SVG_OPEN +
    '<g class="sc-hang"><path d="M60 16V10Q60 7 64 6"/>' +
    '<path d="M64 6Q70 1 76 5Q73 7 75 9Q71 11 73 13Q67 15 65 11Q63 9 64 6Z"/>' +
    '<path d="M48 22Q60 12 72 22Q72 26 60 26Q48 26 48 22Z"/>' +
    '<path d="M52 19 54 23M60 16 60 24M68 19 66 23"/>' +
    '<path d="M50 26Q50 44 60 48Q70 44 70 26"/></g>' +
    spark(38, 14) +
    spark(84, 20, ' sc-twinkle--2') +
    spark(76, 42, ' sc-twinkle--3') +
    '</svg>',

  // День 6: Одинокий носок на поляне, Лис смущённо отводит взгляд
  6:
    SVG_OPEN +
    GROUND +
    '<path d="M36 46H46V49Q53 50 52 54Q51 57 46 56L36 55Z"/><path d="M39 46V55"/>' +
    '<path d="M20 54l1-3M24 54l-1-3M100 54l1-3M104 54l-1-3"/>' +
    fox(66, 21, 1, 'away') +
    '</svg>',

  // День 7: Волк и Лис у первого костра, между ними летят искорки
  7:
    SVG_OPEN +
    GROUND +
    wolf(14, 18) +
    fox(82, 21) +
    '<path d="M52 54 68 51M52 51 68 54"/>' +
    '<g class="sc-flicker"><path class="sc-a" d="M60 36Q65 42 64 47Q63 51 60 51Q57 51 56 47Q55 42 60 36Z"/>' +
    '<path class="sc-a" d="M60 43Q62 46 60 48Q58 46 60 43Z"/></g>' +
    '<circle class="sc-a-fill sc-spark" cx="58" cy="34" r="1"/>' +
    '<circle class="sc-a-fill sc-spark sc-spark--2" cx="62" cy="33" r="0.8"/>' +
    '<circle class="sc-a-fill sc-spark sc-spark--3" cx="60" cy="35" r="0.9"/>' +
    '</svg>',

  // День 8: Тишина под еловыми лапами, падает одна снежинка
  8:
    SVG_OPEN +
    GROUND +
    '<path d="M2 6Q32 14 58 9"/><path d="M118 6Q88 14 62 9"/>' +
    '<path d="M14 9 12 14M22 11 20 16M30 12 28 17M38 12 36 17M46 11 44 16M96 11 98 16M88 12 90 17M80 12 82 17M72 11 74 16"/>' +
    wolf(30, 18) +
    fox(64, 21) +
    '<g class="sc-fall"><path d="M60 18v6M57.4 19.5l5.2 3M62.6 19.5l-5.2 3"/></g>' +
    '</svg>',

  // День 9: Лис бежит по кругу в вихре снежинок, Волк спокойно сидит рядом
  9:
    SVG_OPEN +
    GROUND +
    wolf(86, 18) +
    '<circle class="sc-dashed" cx="38" cy="36" r="16"/>' +
    '<g class="sc-orbit"><circle cx="38" cy="20" r="1"/><circle cx="54" cy="36" r="1"/>' +
    '<circle cx="38" cy="52" r="1"/><circle cx="22" cy="36" r="1"/></g>' +
    '<g class="sc-orbit"><g class="sc-orbit-fix"><g transform="translate(31 16) scale(0.75)">' +
    '<path d="M0 5Q-5 3 -6 -1"/><path d="M0 5Q6 1 12 4"/>' +
    '<path d="M12 4 16 3 18 5 14 7Q11 7 12 4Z"/><path d="M15 3 16 0 18 3"/>' +
    '<path class="sc-trot" d="M3 6 1 10M9 6 8 10"/>' +
    '<path class="sc-trot sc-trot--2" d="M12 6 14 10M15 6 17 9"/>' +
    dot(15.5, 4.5, 0.7) +
    '</g></g></g>' +
    '</svg>',

  // День 10: Полка с трофеями — звёздочка, кораблик и сердечко
  10:
    SVG_OPEN +
    GROUND +
    '<path d="M24 42H96"/><path d="M30 42V48M90 42V48"/>' +
    '<g class="sc-pop"><path class="sc-a" d="M40 24l2 4.6 4.6 2-4.6 2-2 4.6-2-4.6-4.6-2 4.6-2Z"/>' +
    '<path d="M36 42V38H44V42"/></g>' +
    '<g class="sc-pop sc-pop--2"><g class="sc-rock"><path d="M52 37H68L64 42H56Z"/>' +
    '<path d="M60 37V26"/><path d="M60 26 66 34H60Z"/></g></g>' +
    '<g class="sc-pop sc-pop--3"><path class="sc-a-fill" d="M82 34c-1.5-2.5-5-2.2-5 .7 0 2.2 2.8 4 5 5.5 2.2-1.5 5-3.3 5-5.5 0-2.9-3.5-3.2-5-.7Z"/>' +
    '<path d="M78 42V40H86V42"/></g>' +
    '</svg>',

  // День 11: Волк и Лис вешают гирлянду-огоньки на маленькую ёлку
  11:
    SVG_OPEN +
    GROUND +
    '<path d="M60 10 50 26H70Z"/><path d="M60 20 48 38H72Z"/><path d="M60 32 46 50H74Z"/><path d="M60 50V54"/>' +
    '<path class="sc-trail" d="M52 25Q60 31 68 27M68 27Q62 38 54 41"/>' +
    '<circle class="sc-a-fill sc-pop" cx="54" cy="26" r="1.8"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--2" cx="66" cy="32" r="1.8"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--3" cx="56" cy="42" r="1.8"/>' +
    wolf(10, 18) +
    fox(84, 21) +
    '</svg>',

  // День 12: Один шарф на двоих — Волк и Лис сидят вплотную
  12:
    SVG_OPEN +
    GROUND +
    wolf(30, 18) +
    fox(62, 21) +
    '<path class="sc-a" d="M40 38Q50 44 58 40Q66 36 74 42"/>' +
    '<circle class="sc-a" cx="74" cy="42" r="1.5"/>' +
    '<path class="sc-a sc-sway sc-sway--top" d="M74 44Q76 48 73 52"/>' +
    '<path class="sc-a sc-sway sc-sway--top" d="M40 38Q38 44 40 48"/>' +
    '</svg>',

  // День 13: Лис и Волк лепят снеговика, морковка-нос появляется последней
  13:
    SVG_OPEN +
    GROUND +
    wolf(8, 18) +
    fox(32, 21) +
    '<g class="sc-pop"><circle cx="82" cy="45" r="9"/><circle cx="82" cy="31" r="6"/>' +
    '<path d="M73 40 65 36M91 40 99 36"/><path d="M76 26H88L86 22H78Z"/>' +
    dot(80, 30, 0.8) +
    dot(84, 30, 0.8) +
    '</g>' +
    '<path class="sc-a-fill sc-pop sc-pop--3" d="M82 32 88 33 82 34Z"/>' +
    '</svg>',

  // День 14: Тёплое окно хижины со свечой, Волк и Лис смотрят на свет
  14:
    SVG_OPEN +
    GROUND +
    '<path d="M70 14H114V54H70Z"/>' +
    '<ellipse class="sc-glow" cx="92" cy="31" rx="18" ry="14"/>' +
    '<rect class="sc-a" x="80" y="22" width="24" height="18" rx="1"/>' +
    '<path class="sc-a" d="M92 22V40M80 31H104"/>' +
    '<path d="M78 40H106"/><path d="M86 40V36"/>' +
    '<path class="sc-a sc-flicker" d="M86 32Q88 34 86 36Q84 34 86 32Z"/>' +
    wolf(12, 18) +
    fox(40, 21) +
    '</svg>',

  // День 15: Волк и Лис скользят по маленькому пруду-катку
  15:
    SVG_OPEN +
    '<ellipse class="sc-dashed" cx="60" cy="52" rx="42" ry="5"/>' +
    '<g class="sc-glide">' +
    wolf(24, 16) +
    '<path d="M27 53H43M46 50l3-1"/></g>' +
    '<g class="sc-glide sc-glide--2">' +
    fox(70, 19) +
    '<path d="M74 53H90M93 50l3-1"/></g>' +
    '</svg>',

  // День 16: Лесная почта — конверт с сердечком падает в ящик
  16:
    SVG_OPEN +
    GROUND +
    '<path d="M92 54V38"/><rect x="82" y="28" width="20" height="10" rx="2"/><path d="M86 31H98"/>' +
    '<g class="sc-drop"><rect x="86" y="20" width="12" height="8" rx="1"/>' +
    '<path d="M86 20 92 25 98 20"/>' +
    '<path class="sc-a-fill sc-pop sc-pop--3" d="M92 23c-.8-1.3-2.6-1.1-2.6.4 0 1.1 1.5 2 2.6 2.8 1.1-.8 2.6-1.7 2.6-2.8 0-1.5-1.8-1.7-2.6-.4Z"/></g>' +
    wolf(14, 18) +
    fox(44, 21) +
    '</svg>',

  // День 17: Волк и Лис ловят снежинки на поднятые ладони
  17:
    SVG_OPEN +
    GROUND +
    wolf(24, 18) +
    fox(66, 21) +
    '<path d="M46 40 52 32M70 42 64 34"/>' +
    '<g class="sc-fall"><path d="M52 8v5M49.8 9.2l4.4 2.6M54.2 9.2l-4.4 2.6"/></g>' +
    '<g class="sc-fall sc-fall--2"><path d="M64 6v5M61.8 7.2l4.4 2.6M66.2 7.2l-4.4 2.6"/></g>' +
    '</svg>',

  // День 18: Лис несёт фонарик на палке, Волк идёт рядом
  18:
    SVG_OPEN +
    GROUND +
    fox(30, 21) +
    wolf(78, 18) +
    '<path d="M45 46 48 38 66 22"/>' +
    '<ellipse class="sc-glow" cx="66" cy="32" rx="11" ry="10"/>' +
    '<g class="sc-hang"><path d="M66 22V26"/><rect x="61" y="26" width="10" height="12" rx="2"/>' +
    '<path d="M63 26H69"/>' +
    '<path class="sc-a sc-flicker" d="M66 30Q68 32.5 66 35Q64 32.5 66 30Z"/></g>' +
    '</svg>',

  // День 19: Одна книга на двоих, над страницами искрится история
  19:
    SVG_OPEN +
    GROUND +
    wolf(26, 18) +
    fox(64, 21) +
    '<path d="M46 46Q53 42 60 46Q67 42 74 46V52Q67 48 60 52Q53 48 46 52Z"/><path d="M60 46V52"/>' +
    '<path class="sc-rock" d="M60 46Q67 42 74 46"/>' +
    spark(58, 30) +
    '</svg>',

  // День 20: Большая луна — экватор декабря, сердечко между Волком и Лисом
  20:
    SVG_OPEN +
    GROUND +
    '<g class="sc-a"><use href="#icon-moon" x="44" y="2" width="32" height="32"/></g>' +
    spark(24, 8) +
    spark(92, 6, ' sc-twinkle--2') +
    spark(80, 18, ' sc-twinkle--3') +
    wolf(34, 18) +
    fox(60, 21, 'up') +
    '<path class="sc-a-fill sc-pop sc-pop--3" d="M58 38c-1.2-2-4-1.8-4 .6 0 1.8 2.2 3.2 4 4.4 1.8-1.2 4-2.6 4-4.4 0-2.4-2.8-2.6-4-.6Z"/>' +
    '</svg>',

  // День 21: Солнцеворот — самое длинное утро, солнце встаёт из-за горизонта
  21:
    SVG_OPEN +
    GROUND +
    '<g class="sc-a sc-rise"><path d="M42 54A18 18 0 0 1 78 54"/>' +
    '<path d="M60 28V22M40 34 35 29M80 34 85 29M32 46H26M88 46H94"/></g>' +
    wolf(10, 18) +
    fox(86, 21, 'up') +
    '</svg>',

  // День 22: Снегопад — Волк и Лис под одним зонтом
  22:
    SVG_OPEN +
    GROUND +
    '<path d="M28 28Q60 8 92 28"/><path d="M60 8V4"/><path d="M60 28V46Q60 50 56 50"/>' +
    wolf(34, 18) +
    fox(62, 21) +
    '<g class="sc-fall"><path d="M18 6v5M15.8 7.2l4.4 2.6M20.2 7.2l-4.4 2.6"/></g>' +
    '<g class="sc-fall sc-fall--2"><path d="M102 4v5M99.8 5.2l4.4 2.6M104.2 5.2l-4.4 2.6"/></g>' +
    '</svg>',

  // День 23: Имбирное печенье — звёздочка, сердечко и месяц на противне
  23:
    SVG_OPEN +
    GROUND +
    wolf(8, 18) +
    fox(88, 21) +
    '<path d="M40 46H80V52H40Z"/>' +
    '<path class="sc-a sc-pop" d="M48 36l1.4 3.2 3.2 1.4-3.2 1.4-1.4 3.2-1.4-3.2-3.2-1.4 3.2-1.4Z"/>' +
    '<path class="sc-a-fill sc-pop sc-pop--2" d="M60 38c-1.2-2-4-1.8-4 .6 0 1.8 2.2 3.2 4 4.4 1.8-1.2 4-2.6 4-4.4 0-2.4-2.8-2.6-4-.6Z"/>' +
    '<path class="sc-a sc-pop sc-pop--3" d="M74 36a6 6 0 1 0 3 11 5 5 0 0 1-3-11Z"/>' +
    '<path class="sc-steam" d="M52 32Q51 29 52 26"/><path class="sc-steam sc-steam--2" d="M68 32Q67 29 68 26"/>' +
    '</svg>',

  // День 24: Лис выводит морозный узор на замёрзшем окне
  24:
    SVG_OPEN +
    GROUND +
    wolf(8, 18) +
    fox(36, 21) +
    '<path d="M58 40 70 34"/>' +
    '<rect x="74" y="16" width="36" height="30" rx="2"/>' +
    '<path class="sc-draw" d="M84 40Q80 30 88 26Q96 22 98 30Q99 36 92 36Q87 36 88 31"/>' +
    '<path class="sc-draw" d="M88 26 84 22M94 24 96 20"/>' +
    '</svg>',

  // День 25: Волк и Лис катятся с горки на санках
  25:
    SVG_OPEN +
    '<path d="M8 40Q60 28 112 50"/>' +
    '<g class="sc-glide">' +
    wolf(44, 15, 0.7) +
    fox(62, 17, 0.7) +
    '<path d="M44 40H78"/><path d="M42 46Q44 48 50 48H74Q79 48 80 44"/>' +
    '<path d="M50 40V46M70 40V46"/><path d="M36 42l-4-1M34 46l-4-1"/></g>' +
    '</svg>',

  // День 26: Письмо Деду Морозу — Лис пишет при свече, строки появляются
  26:
    SVG_OPEN +
    GROUND +
    wolf(10, 18) +
    fox(28, 21) +
    '<path d="M44 52H92"/>' +
    '<rect x="48" y="38" width="18" height="14" rx="1"/>' +
    '<path class="sc-draw" d="M51 43H60M51 47H63"/>' +
    '<path d="M66 36 74 26M74 26Q77 22 73 21Q70 23 74 26"/>' +
    '<path d="M84 52V44M80 52H88"/>' +
    '<path class="sc-a sc-flicker" d="M84 40Q86 42 84 44Q82 42 84 40Z"/>' +
    '</svg>',

  // День 27: Северное сияние — тихие ленты над лесом
  27:
    SVG_OPEN +
    GROUND +
    '<path class="sc-a sc-aurora" d="M30 2Q35 12 30 22Q25 32 30 38"/>' +
    '<path class="sc-a sc-aurora sc-aurora--2" d="M90 2Q85 12 90 22Q95 32 90 38"/>' +
    spark(58, 4) +
    wolf(38, 18) +
    fox(64, 21, 'up') +
    '</svg>',

  // День 28: Две тропинки следов сходятся к Волку и Лису
  28:
    SVG_OPEN +
    GROUND +
    '<circle class="sc-a-fill sc-pop" cx="16" cy="50" r="1.2"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--2" cx="26" cy="48" r="1.2"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--3" cx="36" cy="46" r="1.2"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--2" cx="104" cy="50" r="1.2"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--3" cx="94" cy="48" r="1.2"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--4" cx="84" cy="46" r="1.2"/>' +
    wolf(38, 18) +
    fox(60, 21) +
    '</svg>',

  // День 29: Один мандарин на двоих
  29:
    SVG_OPEN +
    GROUND +
    wolf(28, 18) +
    fox(66, 21) +
    '<g class="sc-pop"><circle class="sc-a" cx="60" cy="46" r="6"/>' +
    '<path class="sc-a" d="M57 41Q60 44 57 51M63 41Q60 44 63 51"/></g>' +
    '<path class="sc-a sc-sway sc-sway--top" d="M60 40Q61 34 66 33Q65 38 60 40Z"/>' +
    spark(70, 32) +
    '</svg>',

  // День 30: Венок с бантом на двери хижины
  30:
    SVG_OPEN +
    GROUND +
    wolf(12, 18) +
    fox(84, 21) +
    '<rect x="50" y="24" width="24" height="30" rx="1"/>' +
    dot(70, 40, 1) +
    '<g class="sc-pop sc-pop--2"><circle cx="62" cy="33" r="6"/>' +
    '<path d="M62 27V25M56 33H54M68 33H70M58 29 56 27M66 29 68 27M58 37 56 39M66 37 68 39"/></g>' +
    '<g class="sc-pop sc-pop--3"><path class="sc-a-fill" d="M62 39 58 37 58 41ZM62 39 66 37 66 41Z"/>' +
    '<circle class="sc-a-fill" cx="62" cy="39" r="1"/></g>' +
    '</svg>',

  // День 31: Главная ёлка зажигается — Волк и Лис встречают Новый год
  31:
    SVG_OPEN +
    GROUND +
    '<path d="M60 10 48 28H72Z"/><path d="M60 20 46 40H74Z"/><path d="M60 32 44 52H76Z"/><path d="M60 52V54"/>' +
    '<path class="sc-a sc-pop" d="M60 2l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5Z"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--2" cx="54" cy="26" r="1.8"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--3" cx="66" cy="34" r="1.8"/>' +
    '<circle class="sc-a-fill sc-pop sc-pop--4" cx="56" cy="44" r="1.8"/>' +
    spark(24, 12) +
    spark(94, 10, ' sc-twinkle--2') +
    spark(84, 30, ' sc-twinkle--3') +
    wolf(8, 18) +
    fox(88, 21, 'smile') +
    '<path class="sc-a-fill sc-pop sc-pop--3" d="M38 40c-1.2-2-4-1.8-4 .6 0 1.8 2.2 3.2 4 4.4 1.8-1.2 4-2.6 4-4.4 0-2.4-2.8-2.6-4-.6Z"/>' +
    '</svg>',
};

export function getScene(day) {
  return SCENES[day] ?? '';
}