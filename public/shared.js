/* ================= ДАННЫЕ КАРТ: 12 героев, 100 бойцов, 50 бонусов ================= */
const ST=[['s','Сила'],['l','Ловкость'],['u','Ум']];
const RAR={common:{n:'Обычная',c:'#8b8478',lvl:1},rare:{n:'Редкая',c:'#4e8fe0',lvl:2},epic:{n:'Эпическая',c:'#a65ae6',lvl:2},leg:{n:'Легендарная',c:'#f0a73a',lvl:3}};
function hash(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
// Герои: только ХП
const HEROES=[{"id": "h0", "name": "Владычица Склепа", "hp": 30, "kind": "hero", "rar": "epic"}, {"id": "h1", "name": "Командор Света", "hp": 38, "kind": "hero", "rar": "epic"}, {"id": "h2", "name": "Тень Леса", "hp": 28, "kind": "hero", "rar": "epic"}, {"id": "h3", "name": "Ярл Бури", "hp": 36, "kind": "hero", "rar": "epic"}, {"id": "h4", "name": "Волчья Охотница", "hp": 31, "kind": "hero", "rar": "epic"}, {"id": "h5", "name": "Огненный Пророк", "hp": 28, "kind": "hero", "rar": "epic"}, {"id": "h6", "name": "Рыцарь Бездны", "hp": 40, "kind": "hero", "rar": "epic"}, {"id": "h7", "name": "Эльфийский Лорд", "hp": 33, "kind": "hero", "rar": "epic"}, {"id": "h8", "name": "Мастер Грозы", "hp": 30, "kind": "hero", "rar": "epic"}, {"id": "h9", "name": "Леди Демонов", "hp": 29, "kind": "hero", "rar": "epic"}, {"id": "h10", "name": "Тан Гномов", "hp": 35, "kind": "hero", "rar": "epic"}, {"id": "h11", "name": "Князь Крови", "hp": 32, "kind": "hero", "rar": "epic"}];
// Классы бойцов
const ARCH={knight:'Рыцари',warrior:'Воины',orc:'Орки',rogue:'Тени и убийцы',monk:'Монахи',archer:'Лучники',gun:'Стрелки',mage:'Маги',dmage:'Тёмные маги',priest:'Жрецы и друиды',support:'Мастера'};
const UNITS=[{"id": "u0", "name": "Ведьма", "cat": "ranged", "fam": "dmage", "rar": "common", "s": 3, "l": 2, "u": 9, "hp": 9, "armor": 0}, {"id": "u1", "name": "Маг", "cat": "ranged", "fam": "mage", "rar": "common", "s": 2, "l": 4, "u": 8, "hp": 8, "armor": 0}, {"id": "u2", "name": "Лучник", "cat": "ranged", "fam": "archer", "rar": "common", "s": 4, "l": 8, "u": 2, "hp": 8, "armor": 0}, {"id": "u3", "name": "Стрелок", "cat": "ranged", "fam": "gun", "rar": "common", "s": 6, "l": 4, "u": 3, "hp": 10, "armor": 0}, {"id": "u4", "name": "Мечник", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 3, "u": 3, "hp": 14, "armor": 1}, {"id": "u5", "name": "Разбойник", "cat": "melee", "fam": "rogue", "rar": "common", "s": 4, "l": 8, "u": 3, "hp": 8, "armor": 0}, {"id": "u6", "name": "Шаман", "cat": "ranged", "fam": "dmage", "rar": "rare", "s": 4, "l": 3, "u": 10, "hp": 10, "armor": 1}, {"id": "u7", "name": "Арбалетчик", "cat": "ranged", "fam": "gun", "rar": "common", "s": 6, "l": 3, "u": 4, "hp": 11, "armor": 0}, {"id": "u8", "name": "Некромант", "cat": "ranged", "fam": "dmage", "rar": "rare", "s": 4, "l": 3, "u": 10, "hp": 11, "armor": 1}, {"id": "u9", "name": "Копейщик", "cat": "melee", "fam": "warrior", "rar": "common", "s": 7, "l": 4, "u": 2, "hp": 12, "armor": 0}, {"id": "u10", "name": "Алхимик", "cat": "ranged", "fam": "support", "rar": "common", "s": 4, "l": 4, "u": 6, "hp": 9, "armor": 0}, {"id": "u11", "name": "Топорщик", "cat": "melee", "fam": "warrior", "rar": "common", "s": 7, "l": 4, "u": 2, "hp": 12, "armor": 0}, {"id": "u12", "name": "Паладин", "cat": "melee", "fam": "knight", "rar": "epic", "s": 9, "l": 4, "u": 5, "hp": 19, "armor": 2}, {"id": "u13", "name": "Чернокнижник", "cat": "ranged", "fam": "dmage", "rar": "epic", "s": 3, "l": 6, "u": 11, "hp": 14, "armor": 1}, {"id": "u14", "name": "Охотник", "cat": "ranged", "fam": "archer", "rar": "rare", "s": 3, "l": 10, "u": 4, "hp": 10, "armor": 1}, {"id": "u15", "name": "Инквизитор", "cat": "melee", "fam": "knight", "rar": "rare", "s": 8, "l": 3, "u": 4, "hp": 16, "armor": 2}, {"id": "u16", "name": "Ассасин", "cat": "melee", "fam": "rogue", "rar": "rare", "s": 5, "l": 10, "u": 3, "hp": 12, "armor": 1}, {"id": "u17", "name": "Монах", "cat": "melee", "fam": "monk", "rar": "common", "s": 5, "l": 6, "u": 4, "hp": 11, "armor": 0}, {"id": "u18", "name": "Варвар", "cat": "melee", "fam": "warrior", "rar": "common", "s": 7, "l": 4, "u": 2, "hp": 13, "armor": 0}, {"id": "u19", "name": "Клирик", "cat": "ranged", "fam": "priest", "rar": "common", "s": 2, "l": 3, "u": 7, "hp": 10, "armor": 0}, {"id": "u20", "name": "Головорез", "cat": "melee", "fam": "rogue", "rar": "common", "s": 4, "l": 7, "u": 4, "hp": 9, "armor": 0}, {"id": "u21", "name": "Страж", "cat": "melee", "fam": "knight", "rar": "common", "s": 5, "l": 4, "u": 3, "hp": 13, "armor": 1}, {"id": "u22", "name": "Травница", "cat": "ranged", "fam": "priest", "rar": "common", "s": 2, "l": 4, "u": 6, "hp": 12, "armor": 0}, {"id": "u23", "name": "Гвардеец", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 3, "u": 3, "hp": 14, "armor": 1}, {"id": "u24", "name": "Иллюзионист", "cat": "ranged", "fam": "mage", "rar": "rare", "s": 2, "l": 5, "u": 10, "hp": 10, "armor": 1}, {"id": "u25", "name": "Плут", "cat": "melee", "fam": "rogue", "rar": "common", "s": 4, "l": 8, "u": 3, "hp": 10, "armor": 0}, {"id": "u26", "name": "Охотник на ведьм", "cat": "ranged", "fam": "gun", "rar": "rare", "s": 8, "l": 5, "u": 3, "hp": 12, "armor": 1}, {"id": "u27", "name": "Псарь", "cat": "melee", "fam": "warrior", "rar": "common", "s": 6, "l": 5, "u": 2, "hp": 13, "armor": 0}, {"id": "u28", "name": "Менестрель", "cat": "ranged", "fam": "support", "rar": "common", "s": 3, "l": 5, "u": 6, "hp": 9, "armor": 0}, {"id": "u29", "name": "Мортирщик", "cat": "ranged", "fam": "gun", "rar": "rare", "s": 8, "l": 5, "u": 3, "hp": 13, "armor": 1}, {"id": "u30", "name": "Друид", "cat": "ranged", "fam": "priest", "rar": "rare", "s": 2, "l": 4, "u": 9, "hp": 14, "armor": 1}, {"id": "u31", "name": "Рыцарь смерти", "cat": "melee", "fam": "knight", "rar": "leg", "s": 10, "l": 6, "u": 5, "hp": 21, "armor": 3}, {"id": "u32", "name": "Колдунья", "cat": "ranged", "fam": "mage", "rar": "rare", "s": 3, "l": 4, "u": 10, "hp": 11, "armor": 1}, {"id": "u33", "name": "Тамплиер", "cat": "melee", "fam": "knight", "rar": "rare", "s": 7, "l": 4, "u": 4, "hp": 15, "armor": 2}, {"id": "u34", "name": "Траппер", "cat": "ranged", "fam": "archer", "rar": "common", "s": 4, "l": 8, "u": 2, "hp": 8, "armor": 0}, {"id": "u35", "name": "Гладиатор", "cat": "melee", "fam": "warrior", "rar": "rare", "s": 8, "l": 5, "u": 3, "hp": 16, "armor": 1}, {"id": "u36", "name": "Мародёр", "cat": "melee", "fam": "warrior", "rar": "common", "s": 8, "l": 3, "u": 2, "hp": 14, "armor": 0}, {"id": "u37", "name": "Псарь-егерь", "cat": "melee", "fam": "warrior", "rar": "common", "s": 7, "l": 4, "u": 2, "hp": 13, "armor": 0}, {"id": "u38", "name": "Астролог", "cat": "ranged", "fam": "support", "rar": "rare", "s": 4, "l": 6, "u": 7, "hp": 12, "armor": 1}, {"id": "u39", "name": "Громовержец", "cat": "ranged", "fam": "mage", "rar": "epic", "s": 3, "l": 6, "u": 11, "hp": 11, "armor": 1}, {"id": "u40", "name": "Берсерк", "cat": "melee", "fam": "warrior", "rar": "rare", "s": 9, "l": 4, "u": 3, "hp": 16, "armor": 1}, {"id": "u41", "name": "Монахиня", "cat": "ranged", "fam": "priest", "rar": "common", "s": 2, "l": 3, "u": 7, "hp": 10, "armor": 0}, {"id": "u42", "name": "Дуэлянт", "cat": "melee", "fam": "rogue", "rar": "rare", "s": 5, "l": 10, "u": 3, "hp": 12, "armor": 1}, {"id": "u43", "name": "Канонир", "cat": "ranged", "fam": "gun", "rar": "rare", "s": 8, "l": 4, "u": 4, "hp": 12, "armor": 1}, {"id": "u44", "name": "Еретик", "cat": "ranged", "fam": "dmage", "rar": "common", "s": 3, "l": 4, "u": 7, "hp": 9, "armor": 0}, {"id": "u45", "name": "Лесной дух", "cat": "ranged", "fam": "priest", "rar": "epic", "s": 2, "l": 5, "u": 11, "hp": 14, "armor": 1}, {"id": "u46", "name": "Палач", "cat": "melee", "fam": "warrior", "rar": "common", "s": 6, "l": 4, "u": 3, "hp": 13, "armor": 0}, {"id": "u47", "name": "Следопыт", "cat": "ranged", "fam": "archer", "rar": "common", "s": 3, "l": 8, "u": 3, "hp": 9, "armor": 0}, {"id": "u48", "name": "Культист", "cat": "ranged", "fam": "dmage", "rar": "common", "s": 3, "l": 3, "u": 8, "hp": 10, "armor": 0}, {"id": "u49", "name": "Застрельщик", "cat": "ranged", "fam": "gun", "rar": "common", "s": 7, "l": 3, "u": 3, "hp": 10, "armor": 0}, {"id": "u50", "name": "Оккультист", "cat": "ranged", "fam": "dmage", "rar": "rare", "s": 4, "l": 3, "u": 10, "hp": 12, "armor": 1}, {"id": "u51", "name": "Гренадер", "cat": "ranged", "fam": "gun", "rar": "common", "s": 5, "l": 5, "u": 3, "hp": 10, "armor": 0}, {"id": "u52", "name": "Мастер клинка", "cat": "melee", "fam": "rogue", "rar": "epic", "s": 6, "l": 11, "u": 4, "hp": 13, "armor": 1}, {"id": "u53", "name": "Центурион", "cat": "melee", "fam": "knight", "rar": "rare", "s": 8, "l": 4, "u": 3, "hp": 16, "armor": 2}, {"id": "u54", "name": "Охотница", "cat": "ranged", "fam": "archer", "rar": "rare", "s": 4, "l": 10, "u": 3, "hp": 11, "armor": 1}, {"id": "u55", "name": "Каратель", "cat": "melee", "fam": "warrior", "rar": "common", "s": 7, "l": 4, "u": 2, "hp": 13, "armor": 0}, {"id": "u56", "name": "Ассасин теней", "cat": "melee", "fam": "rogue", "rar": "epic", "s": 6, "l": 10, "u": 5, "hp": 14, "armor": 1}, {"id": "u57", "name": "Чародей", "cat": "ranged", "fam": "mage", "rar": "common", "s": 2, "l": 4, "u": 8, "hp": 7, "armor": 0}, {"id": "u58", "name": "Лучник-следопыт", "cat": "ranged", "fam": "archer", "rar": "common", "s": 3, "l": 7, "u": 4, "hp": 10, "armor": 0}, {"id": "u59", "name": "Огненный маг", "cat": "ranged", "fam": "mage", "rar": "rare", "s": 2, "l": 6, "u": 9, "hp": 10, "armor": 1}, {"id": "u60", "name": "Рыцарь-мечник", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 3, "u": 3, "hp": 15, "armor": 1}, {"id": "u61", "name": "Воровка", "cat": "melee", "fam": "rogue", "rar": "common", "s": 3, "l": 9, "u": 3, "hp": 8, "armor": 0}, {"id": "u62", "name": "Орк-воин", "cat": "melee", "fam": "orc", "rar": "common", "s": 8, "l": 3, "u": 2, "hp": 16, "armor": 0}, {"id": "u63", "name": "Наёмник", "cat": "melee", "fam": "warrior", "rar": "common", "s": 7, "l": 4, "u": 2, "hp": 13, "armor": 0}, {"id": "u64", "name": "Священник", "cat": "ranged", "fam": "priest", "rar": "common", "s": 2, "l": 4, "u": 6, "hp": 12, "armor": 0}, {"id": "u65", "name": "Стражник ворот", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 3, "u": 3, "hp": 14, "armor": 1}, {"id": "u66", "name": "Теневой маг", "cat": "ranged", "fam": "dmage", "rar": "rare", "s": 4, "l": 3, "u": 10, "hp": 12, "armor": 1}, {"id": "u67", "name": "Гвардеец короля", "cat": "melee", "fam": "knight", "rar": "epic", "s": 8, "l": 5, "u": 5, "hp": 17, "armor": 2}, {"id": "u68", "name": "Адепт тьмы", "cat": "ranged", "fam": "dmage", "rar": "common", "s": 4, "l": 3, "u": 7, "hp": 8, "armor": 0}, {"id": "u69", "name": "Лучник-наёмник", "cat": "ranged", "fam": "archer", "rar": "common", "s": 3, "l": 7, "u": 4, "hp": 8, "armor": 0}, {"id": "u70", "name": "Изобретатель", "cat": "ranged", "fam": "support", "rar": "rare", "s": 4, "l": 7, "u": 6, "hp": 10, "armor": 1}, {"id": "u71", "name": "Ледяной маг", "cat": "ranged", "fam": "mage", "rar": "rare", "s": 3, "l": 4, "u": 10, "hp": 11, "armor": 1}, {"id": "u72", "name": "Разведчик", "cat": "melee", "fam": "rogue", "rar": "common", "s": 4, "l": 8, "u": 3, "hp": 9, "armor": 0}, {"id": "u73", "name": "Вождь", "cat": "melee", "fam": "warrior", "rar": "epic", "s": 9, "l": 6, "u": 4, "hp": 17, "armor": 1}, {"id": "u74", "name": "Арбалетчица", "cat": "ranged", "fam": "gun", "rar": "common", "s": 6, "l": 4, "u": 3, "hp": 10, "armor": 0}, {"id": "u75", "name": "Берсерк севера", "cat": "melee", "fam": "warrior", "rar": "epic", "s": 9, "l": 6, "u": 4, "hp": 17, "armor": 1}, {"id": "u76", "name": "Монах-воин", "cat": "melee", "fam": "monk", "rar": "rare", "s": 6, "l": 7, "u": 5, "hp": 12, "armor": 1}, {"id": "u77", "name": "Страж склепа", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 3, "u": 3, "hp": 13, "armor": 1}, {"id": "u78", "name": "Торговец", "cat": "ranged", "fam": "support", "rar": "common", "s": 3, "l": 5, "u": 6, "hp": 10, "armor": 0}, {"id": "u79", "name": "Гладиаторша", "cat": "melee", "fam": "warrior", "rar": "common", "s": 6, "l": 5, "u": 2, "hp": 12, "armor": 0}, {"id": "u80", "name": "Некромантка", "cat": "ranged", "fam": "dmage", "rar": "epic", "s": 6, "l": 4, "u": 10, "hp": 14, "armor": 1}, {"id": "u81", "name": "Лучник-ветеран", "cat": "ranged", "fam": "archer", "rar": "epic", "s": 6, "l": 10, "u": 4, "hp": 14, "armor": 1}, {"id": "u82", "name": "Ядохимик", "cat": "ranged", "fam": "support", "rar": "common", "s": 2, "l": 6, "u": 6, "hp": 10, "armor": 0}, {"id": "u83", "name": "Чародейка огня", "cat": "ranged", "fam": "mage", "rar": "epic", "s": 2, "l": 6, "u": 12, "hp": 13, "armor": 1}, {"id": "u84", "name": "Рыцарь-страж", "cat": "melee", "fam": "knight", "rar": "rare", "s": 8, "l": 4, "u": 3, "hp": 15, "armor": 2}, {"id": "u85", "name": "Ночной убийца", "cat": "melee", "fam": "rogue", "rar": "rare", "s": 4, "l": 10, "u": 4, "hp": 12, "armor": 1}, {"id": "u86", "name": "Орк-берсерк", "cat": "melee", "fam": "orc", "rar": "rare", "s": 10, "l": 4, "u": 2, "hp": 16, "armor": 1}, {"id": "u87", "name": "Наёмный следопыт", "cat": "ranged", "fam": "gun", "rar": "common", "s": 6, "l": 4, "u": 3, "hp": 11, "armor": 0}, {"id": "u88", "name": "Жрица света", "cat": "ranged", "fam": "priest", "rar": "leg", "s": 3, "l": 6, "u": 12, "hp": 17, "armor": 2}, {"id": "u89", "name": "Страж руин", "cat": "melee", "fam": "knight", "rar": "common", "s": 7, "l": 2, "u": 3, "hp": 15, "armor": 1}, {"id": "u90", "name": "Заклинатель", "cat": "ranged", "fam": "mage", "rar": "common", "s": 2, "l": 4, "u": 8, "hp": 9, "armor": 0}, {"id": "u91", "name": "Гвардеец крепости", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 3, "u": 3, "hp": 13, "armor": 1}, {"id": "u92", "name": "Маг крови", "cat": "ranged", "fam": "dmage", "rar": "leg", "s": 5, "l": 5, "u": 13, "hp": 15, "armor": 2}, {"id": "u93", "name": "Егерь", "cat": "ranged", "fam": "gun", "rar": "common", "s": 7, "l": 3, "u": 3, "hp": 9, "armor": 0}, {"id": "u94", "name": "Тяжёлый пехотинец", "cat": "melee", "fam": "knight", "rar": "common", "s": 6, "l": 2, "u": 4, "hp": 15, "armor": 1}, {"id": "u95", "name": "Тёмный рыцарь", "cat": "melee", "fam": "knight", "rar": "leg", "s": 10, "l": 5, "u": 6, "hp": 21, "armor": 3}, {"id": "u96", "name": "Лесной стрелок", "cat": "ranged", "fam": "archer", "rar": "common", "s": 2, "l": 9, "u": 3, "hp": 9, "armor": 0}, {"id": "u97", "name": "Каратель ордена", "cat": "melee", "fam": "warrior", "rar": "rare", "s": 9, "l": 5, "u": 2, "hp": 15, "armor": 1}, {"id": "u98", "name": "Заклинательница", "cat": "ranged", "fam": "mage", "rar": "leg", "s": 3, "l": 6, "u": 14, "hp": 13, "armor": 2}, {"id": "u99", "name": "Наёмный мечник", "cat": "melee", "fam": "warrior", "rar": "common", "s": 8, "l": 3, "u": 2, "hp": 14, "armor": 0}];
const BONUS=[{"id": "heal1", "name": "Зелье крови", "fx": "heal", "v": 6, "tgt": "own", "rar": "common", "kind": "bonus"}, {"id": "grail", "name": "Святой Грааль", "fx": "hheal", "v": 10, "tgt": "none", "rar": "epic", "kind": "bonus"}, {"id": "gaunt", "name": "Огненная перчатка", "fx": "stat", "v": 6, "tgt": "own", "rar": "rare", "stat": "s", "kind": "bonus"}, {"id": "wboot", "name": "Крылатый сапог", "fx": "stat", "v": 5, "tgt": "own", "rar": "rare", "stat": "l", "kind": "bonus"}, {"id": "clock", "name": "Часы времени", "fx": "life", "v": 1, "tgt": "own", "rar": "common", "kind": "bonus"}, {"id": "amul", "name": "Амулет грозы", "fx": "fire", "v": 5, "tgt": "foe", "rar": "common", "kind": "bonus"}, {"id": "rshield", "name": "Рунный щит", "fx": "armor", "v": 2, "tgt": "own", "rar": "common", "kind": "bonus"}, {"id": "bdagger", "name": "Кровавый кинжал", "fx": "vamp", "v": 4, "tgt": "foe", "rar": "epic", "kind": "bonus"}, {"id": "shadow", "name": "Покров тени", "fx": "freeze", "v": 0, "tgt": "foe", "rar": "rare", "kind": "bonus"}, {"id": "knuck", "name": "Удар кастетом", "fx": "fire", "v": 4, "tgt": "foe", "rar": "common", "kind": "bonus"}, {"id": "lily", "name": "Цветок жизни", "fx": "massheal", "v": 3, "tgt": "none", "rar": "rare", "kind": "bonus"}, {"id": "banner", "name": "Боевое знамя", "fx": "rage", "v": 2, "tgt": "own", "rar": "common", "kind": "bonus"}, {"id": "mindp", "name": "Эликсир разума", "fx": "stat", "v": 5, "tgt": "own", "rar": "common", "stat": "u", "kind": "bonus"}, {"id": "bribe", "name": "Золотой подкуп", "fx": "freeze", "v": 0, "tgt": "foe", "rar": "rare", "kind": "bonus"}, {"id": "sapph", "name": "Сапфировое кольцо", "fx": "armor", "v": 1, "tgt": "own", "rar": "common", "kind": "bonus"}, {"id": "feather", "name": "Огненное перо", "fx": "fire", "v": 3, "tgt": "foe", "rar": "common", "kind": "bonus"}, {"id": "tome", "name": "Книга знаний", "fx": "omen", "v": 0, "tgt": "none", "rar": "rare", "stat": "u", "kind": "bonus"}, {"id": "poison", "name": "Яд", "fx": "curse", "v": 3, "tgt": "foe", "rar": "rare", "kind": "bonus"}, {"id": "sboots", "name": "Сапоги-скороходы", "fx": "haste", "v": 2, "tgt": "none", "rar": "rare", "kind": "bonus"}, {"id": "whorn", "name": "Рог войны", "fx": "hstrike", "v": 4, "tgt": "none", "rar": "rare", "kind": "bonus"}, {"id": "eye", "name": "Око судьбы", "fx": "omen", "v": 0, "tgt": "none", "rar": "rare", "stat": "l", "kind": "bonus"}, {"id": "vcup", "name": "Кубок вампира", "fx": "vamp", "v": 3, "tgt": "foe", "rar": "rare", "kind": "bonus"}, {"id": "gshield", "name": "Золотой щит", "fx": "armor", "v": 3, "tgt": "own", "rar": "epic", "kind": "bonus"}, {"id": "ball", "name": "Шаровая молния", "fx": "fire", "v": 7, "tgt": "foe", "rar": "rare", "kind": "bonus"}, {"id": "rune", "name": "Руна ярости", "fx": "rage", "v": 4, "tgt": "own", "rar": "epic", "kind": "bonus"}, {"id": "wclock", "name": "Крылатые часы", "fx": "life", "v": 2, "tgt": "own", "rar": "epic", "kind": "bonus"}, {"id": "dpot", "name": "Тёмное зелье", "fx": "curse", "v": 2, "tgt": "foe", "rar": "common", "kind": "bonus"}, {"id": "theart", "name": "Сердце в шипах", "fx": "heal", "v": 4, "tgt": "own", "rar": "common", "kind": "bonus"}, {"id": "wshield", "name": "Крылатый щит", "fx": "herosh", "v": 0, "tgt": "none", "rar": "leg", "kind": "bonus"}, {"id": "totem", "name": "Тотем смерти", "fx": "hstrike", "v": 5, "tgt": "none", "rar": "rare", "kind": "bonus"}, {"id": "icecr", "name": "Ледяной кристалл", "fx": "freeze", "v": 0, "tgt": "foe", "rar": "epic", "kind": "bonus"}, {"id": "quiver", "name": "Град стрел", "fx": "massdmg", "v": 2, "tgt": "none", "rar": "rare", "kind": "bonus"}, {"id": "lifep", "name": "Эликсир жизни", "fx": "heal", "v": 8, "tgt": "own", "rar": "rare", "kind": "bonus"}, {"id": "mirror", "name": "Зеркало", "fx": "recall", "v": 0, "tgt": "own", "rar": "rare", "kind": "bonus"}, {"id": "pdagger", "name": "Отравленный кинжал", "fx": "hstrike", "v": 3, "tgt": "none", "rar": "common", "kind": "bonus"}, {"id": "ruby", "name": "Рубиновое кольцо", "fx": "stat", "v": 4, "tgt": "own", "rar": "common", "stat": "s", "kind": "bonus"}, {"id": "key", "name": "Ключ портала", "fx": "recall", "v": 0, "tgt": "own", "rar": "epic", "kind": "bonus"}, {"id": "egg", "name": "Яйцо феникса", "fx": "heal", "v": 12, "tgt": "own", "rar": "epic", "kind": "bonus"}, {"id": "crown", "name": "Корона владыки", "fx": "rage", "v": 5, "tgt": "own", "rar": "leg", "kind": "bonus"}, {"id": "horn", "name": "Рог изобилия", "fx": "massheal", "v": 5, "tgt": "none", "rar": "leg", "kind": "bonus"}, {"id": "bolt", "name": "Молния в бутылке", "fx": "fire", "v": 9, "tgt": "foe", "rar": "epic", "kind": "bonus"}, {"id": "idol", "name": "Тёмный идол", "fx": "curse", "v": 4, "tgt": "foe", "rar": "epic", "kind": "bonus"}, {"id": "compass", "name": "Компас судьбы", "fx": "omen", "v": 0, "tgt": "none", "rar": "rare", "stat": "s", "kind": "bonus"}, {"id": "dscale", "name": "Драконья чешуя", "fx": "armor", "v": 3, "tgt": "own", "rar": "epic", "kind": "bonus"}, {"id": "mist", "name": "Туманное зелье", "fx": "weaken", "v": 4, "tgt": "foe", "rar": "common", "stat": "l", "kind": "bonus"}, {"id": "pring", "name": "Кольцо странника", "fx": "haste", "v": 2, "tgt": "none", "rar": "epic", "kind": "bonus"}, {"id": "necro", "name": "Некрономикон", "fx": "massdmg", "v": 4, "tgt": "none", "rar": "leg", "kind": "bonus"}, {"id": "cross", "name": "Святое распятие", "fx": "hheal", "v": 7, "tgt": "none", "rar": "rare", "kind": "bonus"}, {"id": "valor", "name": "Рог доблести", "fx": "rage", "v": 3, "tgt": "own", "rar": "rare", "kind": "bonus"}, {"id": "resur", "name": "Книга воскрешения", "fx": "massheal", "v": 4, "tgt": "none", "rar": "epic", "kind": "bonus"}];
const STN={s:'силе',l:'ловкости',u:'уму'},STA={s:'Сила',l:'Ловкость',u:'Ум'};
function bonusDesc(b){const v=b.v;return({
 heal:`+${v} ХП своей карте`,rage:`+${v} ко всем статам своей карты`,stat:`+${v} к ${STN[b.stat]} своей карты`,
 haste:'Следующий ход — 2 действия',fire:`${v} урона карте врага`,hstrike:`${v} урона вражескому герою`,hheal:`+${v} ХП твоему герою`,
 armor:`+${v} брони своей карте`,life:`Карта стоит на ${v} ${v>1?'раунда':'раунд'} дольше`,curse:`−${v} ко всем статам карты врага`,
 weaken:`−${v} к ${STN[b.stat]} карты врага`,recall:'Вернуть свою карту в руку здоровой',massheal:`+${v} ХП всем своим картам`,
 massdmg:`${v} урона всем картам врага`,freeze:'Карта врага не атакует в этом раунде',omen:`Приоритет раунда: ${STA[b.stat]}`,
 vamp:`${v} урона карте врага и +${v} ХП герою`,herosh:'Герой не получает урон в этом раунде'
})[b.fx]}
BONUS.forEach(b=>b.desc=bonusDesc(b));
const UNIT_BY_ID=Object.fromEntries(UNITS.map(u=>[u.id,u])),BONUS_BY_ID=Object.fromEntries(BONUS.map(b=>[b.id,b])),HERO_BY_ID=Object.fromEntries(HEROES.map(h=>[h.id,h]));


/* ================= ПРАВИЛА ПРОГРЕССА (общие для сервера и браузера) ================= */
const MAXSTAR=5,DECK_N=16,DECK_MAXB=6,DECK_MINU=10,DAILY_MS=20*3600e3,POOL_MIN=10,POOL_MINU=8,NPRESET=5;
const SLOTS=[['helm','Шлем'],['chest','Нагрудник'],['gloves','Перчатки'],['boots','Сапоги']];
const RLIST=['common','rare','epic','leg'];
const ANAMES={helm:['Кожаный капюшон','Стальной шлем','Шлем рыцаря смерти','Корона пепла'],chest:['Стёганка','Кольчуга стража','Латы Бездны','Доспех дракона'],gloves:['Кожаные перчатки','Боевые рукавицы','Длани тьмы','Перчатки титана'],boots:['Сапоги странника','Поножи латника','Сапоги тени','Поступь феникса']};
const ARMOR=[];SLOTS.forEach(([s])=>RLIST.forEach((r,i)=>ARMOR.push({id:s+i,slot:s,name:ANAMES[s][i],rar:r,ri:i,kind:'armor'})));
const ARMOR_BY_ID=Object.fromEntries(ARMOR.map(a=>[a.id,a]));
function armorStats(a,star=1){
 const hp=[2,4,6,9][a.ri]+(star-1),def=({helm:[0,0,0,1],chest:[0,1,1,2],gloves:[0,0,1,1],boots:[0,0,1,1]})[a.slot][a.ri]+(a.slot==='chest'?(star>=3)+(star>=5):star>=4?1:0);
 return{hp,def};
}
function unitStats(t,star=1){const k=star-1;return{s:t.s+k,l:t.l+k,u:t.u+k,hp:t.hp+2*k,armor:t.armor+Math.floor(k/2),life:(RAR[t.rar].lvl>=2?2:1)+(star>=4?1:0),ambush:(RAR[t.rar].lvl>=2||star>=3)?2:1}}
function bonusStar(b,star=1){const bb={...b,v:b.v?b.v+star-1:0,star};bb.desc=bonusDesc(bb);return bb}
const heroHp=(h,star=1)=>h.hp+4*(star-1);
const rint=n=>Math.floor(Math.random()*n);
function tmpl(it){return it.type==='unit'?UNIT_BY_ID[it.id]:it.type==='bonus'?BONUS_BY_ID[it.id]:it.type==='hero'?HERO_BY_ID[it.id]:ARMOR_BY_ID[it.id]}
function itemPower(it){const t=tmpl(it);if(it.type==='unit'){const s=unitStats(t,it.star);return s.s+s.l+s.u+s.hp*.6+s.armor*2}if(it.type==='bonus')return RLIST.indexOf(t.rar)*5+it.star*2+5;return 0}
const findIt=(s,iid)=>s.inv.find(x=>x.iid===iid);
function addItemTo(s,type,id){const it={iid:s.nid++,type,id,star:1};s.inv.push(it);if(s.seen)s.seen[id]=1;return it}
function autoDeck(s){
 const by=type=>s.inv.filter(x=>x.type===type).sort((a,b)=>itemPower(b)-itemPower(a));
 const b=by('bonus').slice(0,5),u=by('unit').slice(0,DECK_N-b.length);
 s.deck=[...u,...b].map(x=>x.iid);if(s.presets&&s.presets[s.pi])s.presets[s.pi].d=s.deck.slice();
}
function poolValid(s,d){const items=(d||[]).map(i=>findIt(s,i)).filter(Boolean);const u=items.filter(x=>x.type==='unit').length;return items.length>=POOL_MIN&&u>=POOL_MINU}
function deckValidOf(s){return poolValid(s,s.deck)}
function heroTotalOf(s){const h=findIt(s,s.hero);let hp=heroHp(HERO_BY_ID[h.id],h.star),def=0;SLOTS.forEach(([sl])=>{const a=s.armor[sl]&&findIt(s,s.armor[sl]);if(a){const st=armorStats(ARMOR_BY_ID[a.id],a.star);hp+=st.hp;def+=st.def}});return{hp,def}}
function freshSave(){
 const s={v:1,gold:300,gems:20,inv:[],deck:[],hero:null,armor:{helm:null,chest:null,gloves:null,boots:null},daily:0,w:0,l:0,nid:1};
 const com=UNITS.filter(u=>u.rar==='common');
 const mel=com.filter(u=>u.cat==='melee'),rng=com.filter(u=>u.cat==='ranged');
 for(let i=0;i<7;i++)addItemTo(s,'unit',mel[rint(mel.length)].id);for(let i=0;i<6;i++)addItemTo(s,'unit',rng[rint(rng.length)].id);
 BONUS.filter(b=>b.rar==='common').sort(()=>Math.random()-.5).slice(0,6).forEach(b=>addItemTo(s,'bonus',b.id));
 ['h1','h4','h0'].forEach(h=>addItemTo(s,'hero',h));
 s.armor.helm=addItemTo(s,'armor','helm0').iid;s.armor.chest=addItemTo(s,'armor','chest0').iid;
 s.hero=s.inv.find(x=>x.type==='hero').iid;
 s.seen={};s.inv.forEach(x=>s.seen[x.id]=1);
 autoDeck(s);ensureProg(s);return s;
}
const CASES=[
 {id:'wood',n:'Деревянный сундук',cost:[150,0],cnt:3,odds:[80,17,3,0],pool:'mix',d:'3 карты, чаще обычные',col:'#8a6a3a'},
 {id:'silver',n:'Серебряный сундук',cost:[400,0],cnt:4,odds:[55,33,10,2],pool:'mix',guar:'rare',d:'4 карты, одна редкая или лучше',col:'#b8c4d0'},
 {id:'gold',n:'Золотой сундук',cost:[0,30],cnt:5,odds:[30,40,24,6],pool:'mix',guar:'epic',d:'5 карт, одна эпическая или лучше',col:'#f2c25a'},
 {id:'bonus',n:'Сундук бонусов',cost:[200,0],cnt:3,odds:[70,24,5,1],pool:'bonus',d:'3 бонус-карты',col:'#5aa6e6'},
 {id:'armor',n:'Оружейная',cost:[300,0],cnt:1,odds:[60,30,8,2],pool:'armor',d:'1 предмет брони',col:'#9aa8c0'},
 {id:'hero',n:'Призыв героя',cost:[0,60],cnt:1,odds:[100,0,0,0],pool:'hero',d:'Случайный герой',col:'#e04450'}
];
function rollRar(odds){let r=Math.random()*100;for(let i=0;i<4;i++){r-=odds[i];if(r<0)return RLIST[i]}return 'common'}
function rollItem(pool,rar){
 if(pool==='hero'){const h=HEROES[rint(HEROES.length)];return['hero',h.id]}
 if(pool==='armor'){const a=ARMOR.filter(x=>x.rar===rar);return['armor',a[rint(a.length)].id]}
 const isB=pool==='bonus'||(pool==='mix'&&Math.random()<.25);
 const src=(isB?BONUS:UNITS).filter(x=>x.rar===rar);const pick=src.length?src[rint(src.length)]:(isB?BONUS:UNITS)[0];
 return[isB?'bonus':'unit',pick.id];
}
// Перенос старых сохранений на новый набор карт
const OLD_HERO={ash:'h6',shade:'h2',necro:'h0',archer:'h4',bers:'h3',guard:'h10',witch:'h9',hunter:'h7',paladin:'h1',archmage:'h5',dragon:'h8',reaper:'h11'};
const OLD_RAR=id=>{const m=/(\d+)$/.exec(id);const i=m?+m[1]:0;return['common','common','common','common','common','rare','rare','rare','epic','leg'][i]||'common'};
function migrateSave(s){
 if(!s||!s.inv)return false;let ch=false;if(!s.presets||!s.st)ch=true;
 for(const it of s.inv){
  if(it.type==='hero'&&!HERO_BY_ID[it.id]){it.id=OLD_HERO[it.id]||'h1';ch=true}
  else if(it.type==='unit'&&!UNIT_BY_ID[it.id]){const p=UNITS.filter(u=>u.rar===OLD_RAR(it.id));it.id=p[hash(it.id)%p.length].id;ch=true}
  else if(it.type==='bonus'&&!BONUS_BY_ID[it.id]){const old=it.id;const p=BONUS.filter(b=>b.rar===(['heal4','rage4','crown','wshield','md2','mh2','shld'].includes(old)?'leg':['heal3','rage2','str2','agi2','int2','haste1','fire3','hit2','hh2','arm2','cur2','rec1','mh1','md1','frz1','om1','om2','om3'].includes(old)?'rare':['heal4','rage3','haste2','fire4','hit3','hh3','arm3','life2','cur3','rec2','frz2','vamp'].includes(old)?'epic':'common'));it.id=(p.length?p:BONUS)[hash(old)%(p.length||BONUS.length)].id;ch=true}
 }
 ensureProg(s);return ch;
}
/* ===== Прогресс: статистика, задания, достижения ===== */
const pl=(n,a,b,c)=>{const m=Math.abs(n)%100,k=m%10;return n+' '+(m>10&&m<20?c:k===1?a:k>=2&&k<=4?b:c)};
const SKEYS=[
 ['battles','Завсегдатай арены',n=>`Сыграй ${pl(n,'бой','боя','боёв')}`,1,'bat'],
 ['wins','Победитель',n=>`Одержи ${pl(n,'победу','победы','побед')}`,1,'bat'],
 ['botWins','Гроза ботов',n=>`Победи бота ${pl(n,'раз','раза','раз')}`,1,'bat'],
 ['pvpBattles','Дуэлянт',n=>`Сыграй с друзьями ${pl(n,'бой','боя','боёв')}`,1,'pvp'],
 ['pvpWins','Чемпион дуэлей',n=>`Победи друга ${pl(n,'раз','раза','раз')}`,1,'pvp'],
 ['played','Полководец',n=>`Выставь ${pl(n,'бойца','бойцов','бойцов')}`,2,'fight'],
 ['melee','Стена щитов',n=>`Выставь ${pl(n,'ближника','ближников','ближников')}`,2,'fight'],
 ['ranged','Град стрел',n=>`Выставь ${pl(n,'дальника','дальников','дальников')}`,2,'fight'],
 ['bonuses','Алхимик',n=>`Сыграй ${pl(n,'бонус-карту','бонус-карты','бонус-карт')}`,1,'fight'],
 ['kills','Палач',n=>`Уничтожь ${pl(n,'карту','карты','карт')} врага`,2,'fight'],
 ['burned','Пепел к пеплу',n=>`Сожги ${pl(n,'карту','карты','карт')} врага насовсем`,1,'fight'],
 ['dmg','Кузнец боли',n=>`Нанеси картам ${pl(n,'единицу','единицы','единиц')} урона`,20,'fight'],
 ['heroDmg','Цареубийца',n=>`Нанеси героям ${pl(n,'единицу','единицы','единиц')} урона`,10,'fight'],
 ['heal','Целитель',n=>`Восстанови ${n} ХП`,5,'fight'],
 ['ambush','Из засады',n=>`Нанеси ${n} урона из засады`,2,'fight'],
 ['adv','Натиск',n=>`Наступи ближниками ${pl(n,'раз','раза','раз')}`,2,'fight'],
 ['rounds','Долгая война',n=>`Отыграй ${pl(n,'раунд','раунда','раундов')}`,5,'bat'],
 ['flawless','Без единой царапины',n=>`Победи ${pl(n,'раз','раза','раз')}, не потеряв ХП героя`,1,'bat'],
 ['deckWins','Последняя карта',n=>`Победи ${pl(n,'раз','раза','раз')}, опустошив колоду первым`,1,'bat'],
 ['koWins','Нокаут',n=>`Победи ${pl(n,'раз','раза','раз')}, обнулив ХП вражеского героя`,1,'bat'],
 ['cases','Охотник за сокровищами',n=>`Открой ${pl(n,'сундук','сундука','сундуков')}`,1,'eco'],
 ['merges','Мастер кузни',n=>`Соедини карты ${pl(n,'раз','раза','раз')}`,1,'eco'],
 ['goldEarned','Казначей',n=>`Заработай ${n} золота`,100,'eco'],
 ['quests','Исполнитель',n=>`Выполни ${pl(n,'задание','задания','заданий')}`,1,'eco'],
 ['dailies','Постоянство',n=>`Забери ежедневную награду ${pl(n,'раз','раза','раз')}`,1,'eco'],
 ['w16','Классика',n=>`Победи ${pl(n,'раз','раза','раз')} с колодой на 16`,1,'mode'],
 ['w36','Большая игра',n=>`Победи ${pl(n,'раз','раза','раз')} с колодой на 36`,1,'mode'],
 ['w52','Полная колода',n=>`Победи ${pl(n,'раз','раза','раз')} с колодой на 52`,1,'mode'],
 ['wNoB','Чистая сила',n=>`Победи ${pl(n,'раз','раза','раз')} без бонус-карт`,1,'mode'],
 ['wFast','Блиц',n=>`Победи ${pl(n,'раз','раза','раз')} в матче на 5 минут`,1,'mode']
];
const ARCHN={knight:'Рыцари',warrior:'Воины',orc:'Орки',rogue:'Разбойники',monk:'Монахи',archer:'Лучники',gun:'Стрелки',mage:'Маги',dmage:'Тёмные маги',priest:'Жрецы',support:'Поддержка'};
const LADDER=[1,2,3,5,7,10,15,20,25,30,40,50,60,75,100,125,150,200,250,300,400,500,600,750,1000,1250,1500,2000,2500,3000,4000,5000,7500,10000];
const STREAK=[2,3,4,5,6,7,8,9,10,12,14,16,18,20,25,30];
const ROMAN=n=>{let r='',v=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];for(const[a,b]of v)while(n>=a){r+=b;n-=a}return r};
function tierRew(i,N){const r={g:Math.round(40*Math.pow(1.13,i)/10)*10};if(i%3===2)r.c=1+Math.floor(i/3);if(i%5===4)r.card=i<10?'rare':i<25?'epic':'leg';if(i%10===9)r.case=i<20?'silver':'gold';if(i===N-1){r.c=(r.c||0)+25;r.case='gold'}return r}
const ACH=[];
SKEYS.forEach(([k,t,d,sc,cat])=>LADDER.forEach((n,i)=>ACH.push({id:k+'_'+i,k,n:n*sc,t:t+' '+ROMAN(i+1),d:d(n*sc),cat,rew:tierRew(i,LADDER.length)})));
STREAK.forEach((n,i)=>ACH.push({id:'bestStreak_'+i,k:'bestStreak',n,t:'Неудержимый '+ROMAN(i+1),d:`Выиграй ${pl(n,'бой','боя','боёв')} подряд`,cat:'bat',rew:tierRew(i+8,40)}));
Object.keys(ARCHN).forEach(a=>LADDER.slice(0,22).forEach((n,i)=>ACH.push({id:'a_'+a+'_'+i,k:'a_'+a,n:n*2,t:ARCHN[a]+': призыв '+ROMAN(i+1),d:`Выставь ${n*2} карт: ${ARCHN[a].toLowerCase()}`,cat:'arch',rew:tierRew(i,22)})));
HEROES.forEach(h=>LADDER.slice(0,20).forEach((n,i)=>ACH.push({id:'hw_'+h.id+'_'+i,k:'hw_'+h.id,n,t:h.name+' '+ROMAN(i+1),d:`Победи ${pl(n,'раз','раза','раз')} героем «${h.name}»`,cat:'hero',rew:tierRew(i,20)})));
const CREW={common:{g:30},rare:{g:60,c:1},epic:{g:120,c:4},leg:{g:250,c:12}};
[...HEROES,...UNITS,...BONUS].forEach(x=>ACH.push({id:'c_'+x.id,k:'seen',tid:x.id,n:1,t:'Коллекция: '+x.name,d:`Получи карту «${x.name}»`,cat:'coll',rew:CREW[x.kind==='hero'?'epic':x.rar]||CREW.common}));
const ACH_BY_ID=Object.fromEntries(ACH.map(a=>[a.id,a]));
const ACH_CATS=[['bat','Бои'],['fight','Сражение'],['pvp','Дуэли'],['mode','Режимы'],['arch','Архетипы'],['hero','Герои'],['eco','Хозяйство'],['coll','Коллекция']];
const achVal=(s,A)=>A.k==='seen'?(s.seen&&s.seen[A.tid]?1:0):((s.st&&s.st[A.k])||0);
const achDone=(s,A)=>achVal(s,A)>=A.n;
/* Задания на день */
const QDEF=[
 ['battles',[2,3,5],n=>`Сыграй ${pl(n,'бой','боя','боёв')}`],['wins',[1,2,3],n=>`Одержи ${pl(n,'победу','победы','побед')}`],
 ['played',[8,15,25],n=>`Выставь ${pl(n,'бойца','бойцов','бойцов')}`],['melee',[5,10,15],n=>`Выставь ${pl(n,'ближника','ближников','ближников')}`],
 ['ranged',[5,10,15],n=>`Выставь ${pl(n,'дальника','дальников','дальников')}`],['bonuses',[3,6,10],n=>`Сыграй ${pl(n,'бонус-карту','бонус-карты','бонус-карт')}`],
 ['kills',[5,10,20],n=>`Уничтожь ${pl(n,'карту','карты','карт')} врага`],['burned',[1,2,4],n=>`Сожги ${pl(n,'карту','карты','карт')} врага`],
 ['dmg',[60,150,300],n=>`Нанеси ${n} урона картам`],['heroDmg',[20,45,80],n=>`Нанеси ${n} урона героям`],['heal',[15,30,60],n=>`Восстанови ${n} ХП`],
 ['ambush',[2,5,8],n=>`Нанеси ${n} урона из засады`],['adv',[3,6,10],n=>`Наступи ближниками ${pl(n,'раз','раза','раз')}`],['rounds',[10,20,35],n=>`Отыграй ${pl(n,'раунд','раунда','раундов')}`],
 ['flawless',[1,1,2],n=>`Победи ${pl(n,'раз','раза','раз')}, не потеряв ХП героя`],['deckWins',[1,2,3],n=>`Победи, опустошив колоду: ${n}`],['koWins',[1,1,2],n=>`Победи нокаутом героя: ${n}`],
 ['cases',[1,2,3],n=>`Открой ${pl(n,'сундук','сундука','сундуков')}`],['merges',[1,2,3],n=>`Соедини карты ${pl(n,'раз','раза','раз')}`],
 ['a_knight',[3,6,10],n=>`Выставь рыцарей: ${n}`],['a_orc',[3,6,10],n=>`Выставь орков: ${n}`],['a_mage',[3,6,10],n=>`Выставь магов: ${n}`],['a_archer',[3,6,10],n=>`Выставь лучников: ${n}`],
 ['a_rogue',[3,6,10],n=>`Выставь разбойников: ${n}`],['a_priest',[3,6,10],n=>`Выставь жрецов: ${n}`],['a_warrior',[3,6,10],n=>`Выставь воинов: ${n}`],['a_dmage',[3,6,10],n=>`Выставь тёмных магов: ${n}`]
];
const QREW=[[{g:150},{g:120,c:2},{case:'wood'}],[{g:250},{c:6},{card:'rare'},{case:'bonus'}],[{c:12},{case:'silver'},{card:'epic'},{g:400,c:5}]];
const QUESTS=[];QDEF.forEach(([k,ns,d])=>ns.forEach((n,lv)=>QREW[lv].forEach((rew,j)=>QUESTS.push({id:k+'_'+lv+'_'+j,k,n,lv,d:d(n),rew}))));
const QUEST_BY_ID=Object.fromEntries(QUESTS.map(q=>[q.id,q]));
const dayOf=now=>new Date(now).toISOString().slice(0,10);
const questProg=(s,q)=>Math.max(0,((s.st&&s.st[QUEST_BY_ID[q.id].k])||0)-q.b);
function rollQuests(s){const used=new Set(),list=[];for(const lv of[0,1,2]){let q,t=0;do{const pool=QUESTS.filter(x=>x.lv===lv);q=pool[rint(pool.length)];t++}while(used.has(q.k)&&t<50);used.add(q.k);list.push({id:q.id,b:(s.st[q.k]||0),done:0})}return list}
function ensureProg(s,now=Date.now()){
 if(!s.st)s.st={};if(!s.ach)s.ach={};
 if(!s.seen){s.seen={};(s.inv||[]).forEach(x=>s.seen[x.id]=1)}
 if(!s.presets){s.presets=[{n:'Пресет 1',size:16,d:(s.deck||[]).slice()},{n:'Пресет 2',size:36,d:[]},{n:'Пресет 3',size:52,d:[]},{n:'Пресет 4',size:0,d:[]},{n:'Пресет 5',size:0,d:[]}];s.pi=0}
 const ids=new Set(s.inv.map(x=>x.iid));s.presets.forEach(P=>{P.d=P.d.filter(i=>ids.has(i))});s.deck=s.deck.filter(i=>ids.has(i));
 const d=dayOf(now);if(!s.q||s.q.day!==d||s.q.list.some(q=>!QUEST_BY_ID[q.id]))s.q={day:d,list:rollQuests(s)};
}
function rollCase(s,c){const got=[];for(let i=0;i<c.cnt;i++){let r=rollRar(c.odds);if(i===0&&c.guar&&RLIST.indexOf(r)<RLIST.indexOf(c.guar))r=c.guar;const[t,id2]=rollItem(c.pool,r);got.push(addItemTo(s,t,id2))}return got}
function giveRew(s,rew){const o={gold:rew.g||0,gems:rew.c||0,items:[]};s.gold+=o.gold;s.gems+=o.gems;s.st.goldEarned=(s.st.goldEarned||0)+o.gold;
 if(rew.card){const[t,id]=rollItem('mix',rew.card);o.items.push(addItemTo(s,t,id))}
 if(rew.case){const c=CASES.find(x=>x.id===rew.case);o.case=c.n;rollCase(s,c).forEach(x=>o.items.push(x))}
 return o}
const STCAP={played:150,melee:150,ranged:150,bonuses:100,kills:150,burned:80,dmg:5000,heroDmg:800,heal:2000,ambush:300,adv:150,rounds:100};
function recordBattle(s,result,st,o={}){
 ensureProg(s);const S=s.st,add=(k,v)=>{S[k]=(S[k]||0)+v};st=st&&typeof st==='object'?st:{};
 for(const k in st){const cap=STCAP[k]||(k.startsWith('a_')&&ARCHN[k.slice(2)]?150:0);if(!cap)continue;const v=Math.max(0,Math.min(cap,Math.floor(+st[k]||0)));if(v)add(k,v)}
 const R=o.rules||{},win=result==='win';add('battles',1);if(o.pvp)add('pvpBattles',1);
 if(o.gold)add('goldEarned',o.gold);
 if(win){add('wins',1);add(o.pvp?'pvpWins':'botWins',1);if([16,36,52].includes(+R.deck))add('w'+R.deck,1);if(R.bonus===0)add('wNoB',1);if(+R.time===5)add('wFast',1);
  if(st.flawless)add('flawless',1);if(st.how==='deck')add('deckWins',1);if(st.how==='ko')add('koWins',1);
  const h=findIt(s,s.hero);if(h)add('hw_'+h.id,1);S.streak=(S.streak||0)+1;S.bestStreak=Math.max(S.bestStreak||0,S.streak)}
 else if(result==='lose')S.streak=0;
}
const REWARD={win:[120,3],lose:[40,0],draw:[70,0]};
// Все действия: меняют сохранение и возвращают результат или {err}
const ACTIONS={
 daily(s,{},now=Date.now()){if(now-s.daily<DAILY_MS)return{err:'Награда ещё не готова'};ensureProg(s,now);s.daily=now;s.gold+=100;s.gems+=5;s.st.dailies=(s.st.dailies||0)+1;s.st.goldEarned=(s.st.goldEarned||0)+100;return{gold:100,gems:5}},
 openCase(s,{id}){const c=CASES.find(x=>x.id===id);if(!c)return{err:'Нет такого сундука'};
  if(s.gold<c.cost[0]||s.gems<c.cost[1])return{err:'Не хватает '+(c.cost[0]?'золота':'кристаллов')};
  ensureProg(s);s.gold-=c.cost[0];s.gems-=c.cost[1];const got=rollCase(s,c);s.st.cases=(s.st.cases||0)+1;
  return{got}},
 merge(s,{type,id,star}){star=+star;
  const inUse=x=>s.deck.includes(x.iid)||(s.presets||[]).some(P=>P.d.includes(x.iid))||s.hero===x.iid||Object.values(s.armor).includes(x.iid);
  const g=s.inv.filter(x=>x.type===type&&x.id===id&&x.star===star).sort((a,b)=>inUse(a)-inUse(b));
  if(star>=MAXSTAR||g.length<2)return{err:'Нечего соединять'};
  const[gone,keep]=g;s.inv=s.inv.filter(x=>x.iid!==gone.iid);keep.star++;
  ensureProg(s);s.st.merges=(s.st.merges||0)+1;s.deck=s.deck.filter(x=>x!==gone.iid);s.presets.forEach(P=>{P.d=P.d.filter(x=>x!==gone.iid)});if(s.hero===gone.iid)s.hero=keep.iid;SLOTS.forEach(([sl])=>{if(s.armor[sl]===gone.iid)s.armor[sl]=keep.iid});
  return{keep}},
 setDeck(s,{deck,slot}){ensureProg(s);if(!Array.isArray(deck)||deck.length>1000||new Set(deck).size!==deck.length)return{err:'Неверная колода'};
  const its=deck.map(i=>findIt(s,i));if(its.some(x=>!x||(x.type!=='unit'&&x.type!=='bonus')))return{err:'Неверная колода'};
  slot=slot==null?s.pi:+slot;if(!s.presets[slot])return{err:'Нет пресета'};s.presets[slot].d=deck.slice();if(slot===s.pi)s.deck=deck.slice();return{}},
 selPreset(s,{slot}){ensureProg(s);slot=+slot;if(!s.presets[slot])return{err:'Нет пресета'};s.pi=slot;s.deck=s.presets[slot].d.filter(i=>findIt(s,i));return{}},
 editPreset(s,{slot,name,size}){ensureProg(s);const P=s.presets[+slot];if(!P)return{err:'Нет пресета'};if(name!=null)P.n=String(name).replace(/[<>&"]/g,'').trim().slice(0,18)||P.n;if(size!=null)P.size=[0,16,36,52].includes(+size)?+size:0;return{}},
 claimQuest(s,{i},now=Date.now()){ensureProg(s,now);const q=s.q.list[+i];if(!q)return{err:'Нет задания'};const T=QUEST_BY_ID[q.id];
  if(q.done)return{err:'Награда уже получена'};if(questProg(s,q)<T.n)return{err:'Задание ещё не выполнено'};q.done=1;s.st.quests=(s.st.quests||0)+1;return{got:giveRew(s,T.rew)}},
 claimAch(s,{id}){ensureProg(s);const A=ACH_BY_ID[id];if(!A)return{err:'Нет достижения'};if(s.ach[id])return{err:'Уже получено'};if(!achDone(s,A))return{err:'Ещё не выполнено'};s.ach[id]=1;return{got:giveRew(s,A.rew)}},
 claimAchAll(s){ensureProg(s);const got=[];let n=0;for(const A of ACH){if(n>=200)break;if(!s.ach[A.id]&&achDone(s,A)){s.ach[A.id]=1;got.push(giveRew(s,A.rew));n++}}
  if(!n)return{err:'Нечего забирать'};const sum={gold:0,gems:0,items:[]};got.forEach(g=>{sum.gold+=g.gold||0;sum.gems+=g.gems||0;(g.items||[]).forEach(x=>sum.items.push(x))});sum.n=n;return{got:sum}},
 autoDeck(s){ensureProg(s);autoDeck(s);return{}},
 setHero(s,{iid}){const h=findIt(s,iid);if(!h||h.type!=='hero')return{err:'Нет такого героя'};s.hero=iid;return{}},
 setArmor(s,{slot,iid}){if(!SLOTS.some(x=>x[0]===slot))return{err:'Нет слота'};if(!iid){s.armor[slot]=null;return{}}
  const a=findIt(s,iid);if(!a||a.type!=='armor'||ARMOR_BY_ID[a.id].slot!==slot)return{err:'Не подходит'};s.armor[slot]=iid;return{}},
 reward(s,{result,st,rules}){const r=REWARD[result];if(!r)return{err:'Неверный результат'};s.gold+=r[0];s.gems+=r[1];if(result==='win')s.w++;if(result==='lose')s.l++;
  recordBattle(s,result,st,{rules,gold:r[0],gems:r[1]});
  let drop=null;if(result==='win'&&Math.random()<.35){const[t,id]=rollItem('mix',rollRar([70,24,5,1]));drop=addItemTo(s,t,id)}
  return{gold:r[0],gems:r[1],drop}}
};
if(typeof module!=='undefined')module.exports={ensureProg,recordBattle,poolValid,ACH,QUESTS,HEROES,UNITS,BONUS,ARMOR,CASES,ACTIONS,freshSave,deckValidOf,heroTotalOf,findIt,MAXSTAR,migrateSave};
