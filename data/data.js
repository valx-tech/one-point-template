/* ALL sample data. Names, prices and people are invented. Replace this file to change what the template shows. */
export const SEED_VERSION = 5;
const H = 36e5, D = 24 * H, b = (en, ar) => ({ en, ar });

export const makes = [
  { id: 'toyota', name: b('Toyota', 'تويوتا'), models: [['camry', b('Camry', 'كامري')], ['landcruiser', b('Land Cruiser', 'لاندكروزر')], ['hilux', b('Hilux', 'هايلكس')], ['corolla', b('Corolla', 'كورولا')]] },
  { id: 'hyundai', name: b('Hyundai', 'هيونداي'), models: [['tucson', b('Tucson', 'توسان')], ['elantra', b('Elantra', 'إلنترا')], ['accent', b('Accent', 'أكسنت')], ['sonata', b('Sonata', 'سوناتا')]] },
  { id: 'nissan', name: b('Nissan', 'نيسان'), models: [['patrol', b('Patrol', 'باترول')], ['qashqai', b('Qashqai', 'قشقاي')], ['sunny', b('Sunny', 'صني')], ['altima', b('Altima', 'ألتيما')]] },
  { id: 'mg', name: b('MG', 'إم جي'), models: [['zs', b('ZS', 'ZS')], ['mg5', b('MG 5', 'MG 5')], ['hs', b('HS', 'HS')]] },
  { id: 'byd', name: b('BYD', 'بي واي دي'), models: [['sealu', b('Seal U', 'سيل يو')], ['seal', b('Seal', 'سيل')], ['seal6', b('Seal 6', 'سيل 6')]] },
  { id: 'geely', name: b('Geely', 'جيلي'), models: [['zeekr001', b('Zeekr 001', 'زيكر 001')], ['coolray', b('Coolray', 'كولراي')], ['monjaro', b('Monjaro', 'مونجارو')]] },
  { id: 'chery', name: b('Chery', 'شيري'), models: [['tiggo7', b('Tiggo 7', 'تيجو 7')], ['tiggo8', b('Tiggo 8', 'تيجو 8')], ['arrizo6', b('Arrizo 6', 'أريزو 6')]] },
];
export const years = Array.from({ length: 13 }, (_, i) => 2026 - i);
export const categories = [
  { id: 'brakes', icon: 'disc-3', photo: 'disc', name: b('Brakes', 'الفرامل'), subs: [b('Brake pads', 'فحمات الفرامل'), b('Brake discs', 'أقراص الفرامل'), b('Callipers', 'كاليبر')] },
  { id: 'filters', icon: 'filter', photo: 'oil', name: b('Filters and oil', 'الفلاتر والزيوت'), subs: [b('Oil filters', 'فلاتر الزيت'), b('Air filters', 'فلاتر الهواء'), b('Cabin filters', 'فلاتر المكيف')] },
  { id: 'lighting', icon: 'lightbulb', photo: 'lamp', name: b('Lighting', 'الإضاءة'), subs: [b('Headlights', 'المصابيح الأمامية'), b('Tail lights', 'المصابيح الخلفية'), b('Fog lights', 'كشافات الضباب')] },
  { id: 'suspension', icon: 'move-vertical', photo: 'coil', name: b('Suspension', 'نظام التعليق'), subs: [b('Shock absorbers', 'المساعدات'), b('Control arms', 'المقصات'), b('Springs', 'النوابض')] },
  { id: 'engine', icon: 'cog', photo: 'belt', name: b('Engine', 'المحرك'), subs: [b('Belts', 'السيور'), b('Turbochargers', 'التيربو'), b('Spark plugs', 'البواجي')] },
  { id: 'cooling', icon: 'snowflake', photo: 'susp', name: b('Cooling and AC', 'التبريد والتكييف'), subs: [b('Radiators', 'الرديترات'), b('Compressors', 'الكمبروسرات'), b('Water pumps', 'طرمبات الماء')] },
  { id: 'electrical', icon: 'zap', photo: 'belt', name: b('Electrical', 'الكهرباء'), subs: [b('Batteries', 'البطاريات'), b('Alternators', 'الدينمو'), b('Sensors', 'الحساسات')] },
  { id: 'tyres', icon: 'circle-dot', photo: 'tyre', name: b('Tyres and wheels', 'الإطارات والجنوط'), subs: [b('Tyres', 'الإطارات'), b('Alloy wheels', 'جنوط ألمنيوم'), b('Wheel nuts', 'صواميل الجنوط')] },
];
export const bodies = { suv: b('SUV', 'دفع رباعي'), sedan: b('Sedan', 'سيدان'), hatch: b('Liftback', 'ليفت باك') };
export const fuels = { petrol: b('Petrol', 'بنزين'), hybrid: b('Hybrid', 'هجين'), electric: b('Electric', 'كهربائي') };
export const gears = { auto: b('Automatic', 'أوتوماتيك'), single: b('Single speed', 'سرعة واحدة') };
export const cities = [b('Riyadh', 'الرياض'), b('Jeddah', 'جدة'), b('Dammam', 'الدمام'), b('Makkah', 'مكة المكرمة'), b('Madinah', 'المدينة المنورة'), b('Khobar', 'الخبر'), b('Abha', 'أبها'), b('Tabuk', 'تبوك')];
export const cnCities = [b('Guangzhou', 'قوانغتشو'), b('Shanghai', 'شنغهاي'), b('Ningbo', 'نينغبو'), b('Shenzhen', 'شنجن'), b('Wuhan', 'ووهان')];
export const features = {
  cam: b('360° camera', 'كاميرا 360 درجة'), roof: b('Panoramic roof', 'سقف بانورامي'), leather: b('Leather seats', 'مقاعد جلدية'), cool: b('Ventilated seats', 'مقاعد مهوّاة'), acc: b('Adaptive cruise control', 'مثبت سرعة متكيف'), lane: b('Lane keeping', 'المحافظة على المسار'), play: b('Phone mirroring', 'ربط الجوال بالشاشة'), key: b('Keyless entry', 'دخول بدون مفتاح'), rear: b('Rear AC vents', 'فتحات تكييف خلفية'), led: b('LED headlights', 'مصابيح LED'), awd: b('All-wheel drive', 'دفع كلي'), tail: b('Power tailgate', 'باب خلفي كهربائي'),
};

const suppliers = [
  { id: 'sup1', owner: 'u-sup1', name: b('Lingfeng Auto Parts', 'لينغفنغ لقطع الغيار'), city: cnCities[0], ship: 85, verified: true, about: b('Brake, suspension and filter parts for Asian car makes.', 'قطع فرامل وتعليق وفلاتر للسيارات الآسيوية.') },
  { id: 'sup2', owner: 'u-sup2', name: b('Baiyun Motor Supply', 'بايون لتوريد السيارات'), city: cnCities[2], ship: 120, verified: true, about: b('Lighting, cooling and electrical parts.', 'قطع إضاءة وتبريد وكهرباء.') },
  { id: 'sup3', owner: 'u-sup3', name: b('Haichuan Vehicles', 'هايتشوان للمركبات'), city: cnCities[1], ship: 0, verified: true, about: b('New and used cars, inspected before export.', 'سيارات جديدة ومستعملة تُفحص قبل التصدير.') },
  { id: 'sup4', owner: 'u-sup4', name: b('Yuexing Components', 'يويشينغ للمكونات'), city: cnCities[3], ship: 95, verified: false, about: b('Engine and turbo components.', 'مكونات المحرك والتيربو.') },
];
// id, photo, name, part number, category, sub index, supplier, price, stock, fits [make, model, from, to], specs
const P = (id, photo, en, ar, pn, cat, sub, sup, price, stock, fits, specs, status = 'live', views = 120) => ({ id, photo, name: b(en, ar), pn, cat, sub, sup, price, stock, fits, specs, status, views, desc: b(`${en}. Packed in a sealed box and labelled with the part number. Check the vehicle table before you order.`, `${ar}. تأتي في علبة مغلقة عليها رقم القطعة. راجع جدول المركبات المتوافقة قبل الطلب.`) });
const S = { mat: b('Material', 'المادة'), side: b('Position', 'الموضع'), dia: b('Diameter', 'القطر'), wt: b('Weight', 'الوزن'), qty: b('In the box', 'محتوى العلبة'), volt: b('Voltage', 'الجهد'), size: b('Size', 'المقاس'), cond: b('Condition', 'الحالة') };
const NEW = [S.cond, b('New', 'جديدة')];
const parts = [
  P('p1', 'disc', 'Front brake disc, drilled', 'قرص فرامل أمامي مثقّب', '43512-33130', 'brakes', 1, 'sup1', 245, 38, [['toyota', 'camry', 2018, 2025]], [NEW, [S.side, b('Front, left or right', 'أمامي، يمين أو يسار')], [S.dia, '305 mm'], [S.wt, '7.8 kg'], [S.qty, b('1 disc', 'قرص واحد')]], 'live', 940),
  P('p2', null, 'Front brake pads, ceramic', 'فحمات فرامل أمامية سيراميك', '04465-06200', 'brakes', 0, 'sup1', 138, 120, [['toyota', 'camry', 2018, 2025], ['toyota', 'corolla', 2019, 2025]], [NEW, [S.mat, b('Ceramic compound', 'سيراميك')], [S.side, b('Front axle', 'المحور الأمامي')], [S.qty, b('4 pads', '4 فحمات')]], 'live', 1210),
  P('p3', 'coil', 'Shock absorber set, front and rear', 'طقم مساعدات أمامية وخلفية', '48510-8Z147', 'suspension', 0, 'sup1', 890, 14, [['toyota', 'camry', 2018, 2024]], [NEW, [S.side, b('Full set', 'طقم كامل')], [S.wt, '19 kg'], [S.qty, b('4 units with springs', '4 قطع مع النوابض')]], 'live', 760),
  P('p4', null, 'Oil filter element', 'فلتر زيت', '26300-35505', 'filters', 0, 'sup1', 24, 460, [['hyundai', 'tucson', 2016, 2025], ['hyundai', 'elantra', 2016, 2025], ['hyundai', 'accent', 2018, 2025]], [NEW, [S.dia, '76 mm'], [S.qty, b('1 filter with seal', 'فلتر واحد مع حلقة إحكام')]], 'live', 1480),
  P('p5', 'lamp', 'LED headlight, left', 'مصباح أمامي LED، يسار', '92101-N9000', 'lighting', 0, 'sup2', 1290, 6, [['hyundai', 'tucson', 2021, 2025]], [NEW, [S.side, b('Left', 'يسار')], [S.volt, '12 V'], [S.wt, '4.2 kg'], [S.qty, b('1 headlight', 'مصباح واحد')]], 'live', 890),
  P('p6', 'turbo', 'Turbocharger, remanufactured', 'شاحن توربيني مجدَّد', '14411-1LA0A', 'engine', 1, 'sup4', 2350, 3, [['nissan', 'patrol', 2012, 2022]], [[S.cond, b('Remanufactured', 'مجدَّدة')], [S.wt, '11.4 kg'], [S.qty, b('1 turbo with gaskets', 'تيربو واحد مع الجوانات')]], 'live', 610),
  P('p7', 'belt', 'Drive belt kit with tensioner', 'طقم سير مع شدّاد', '11720-5RB0A', 'engine', 0, 'sup4', 310, 42, [['nissan', 'qashqai', 2017, 2023], ['nissan', 'altima', 2019, 2024]], [NEW, [S.mat, b('EPDM rubber', 'مطاط EPDM')], [S.qty, b('Belt, tensioner, pulley', 'سير وشدّاد وبكرة')]], 'live', 430),
  P('p8', null, 'Cabin air filter, carbon', 'فلتر مكيف كربوني', '10201-ZS11', 'filters', 2, 'sup1', 39, 210, [['mg', 'zs', 2018, 2025], ['mg', 'mg5', 2020, 2025]], [NEW, [S.size, '218 x 200 x 30 mm'], [S.qty, b('1 filter', 'فلتر واحد')]], 'live', 520),
  P('p9', 'tyre', 'All-season tyre 235/60 R18', 'إطار لجميع المواسم 235/60 R18', 'AS-2356018', 'tyres', 0, 'sup2', 365, 64, [['hyundai', 'tucson', 2016, 2025], ['byd', 'sealu', 2022, 2026], ['chery', 'tiggo8', 2020, 2025]], [NEW, [S.size, '235/60 R18'], [S.wt, '12.6 kg'], [S.qty, b('1 tyre', 'إطار واحد')]], 'live', 680),
  P('p10', null, 'AC compressor', 'كمبروسر مكيف', 'T15-8104010', 'cooling', 1, 'sup2', 980, 9, [['chery', 'tiggo7', 2019, 2025], ['chery', 'tiggo8', 2020, 2025]], [NEW, [S.volt, '12 V'], [S.wt, '6.1 kg'], [S.qty, b('1 compressor', 'كمبروسر واحد')]], 'live', 350),
  P('p11', null, 'Aluminium radiator', 'رديتر ألمنيوم', '21410-1LB0A', 'cooling', 0, 'sup2', 720, 0, [['nissan', 'patrol', 2012, 2024]], [NEW, [S.mat, b('Aluminium core', 'قلب ألمنيوم')], [S.wt, '9.3 kg']], 'live', 290),
  P('p12', 'susp', 'Coilover pair, adjustable', 'زوج نوابض قابلة للضبط', 'CO-4456-B', 'suspension', 2, 'sup1', 1640, 5, [['toyota', 'camry', 2018, 2025], ['hyundai', 'elantra', 2021, 2025]], [NEW, [S.mat, b('Steel, anodised aluminium', 'فولاذ وألمنيوم مؤكسد')], [S.qty, b('2 units', 'قطعتان')]], 'live', 470),
  P('p13', null, 'Iridium spark plugs, set of 4', 'بواجي إيريديوم، طقم 4', '90919-01275', 'engine', 2, 'sup4', 156, 88, [['toyota', 'camry', 2018, 2025], ['toyota', 'hilux', 2016, 2025]], [NEW, [S.mat, b('Iridium tip', 'رأس إيريديوم')], [S.qty, b('4 plugs', '4 بواجي')]], 'live', 830),
  P('p14', null, 'Battery 12 V 70 Ah', 'بطارية 12 فولت 70 أمبير', 'AGM-L3-70', 'electrical', 0, 'sup2', 420, 25, [['geely', 'coolray', 2019, 2025], ['geely', 'monjaro', 2022, 2025], ['mg', 'hs', 2019, 2025]], [NEW, [S.volt, '12 V'], [S.wt, '20.4 kg']], 'live', 610),
  P('p15', null, 'Front control arm, right', 'مقص أمامي يمين', '54501-N9000', 'suspension', 1, 'sup1', 275, 31, [['hyundai', 'tucson', 2021, 2025]], [NEW, [S.side, b('Front right', 'أمامي يمين')], [S.wt, '3.9 kg']], 'live', 260),
  P('p16', null, 'Alternator 14 V 130 A', 'دينمو 14 فولت 130 أمبير', '27060-0P340', 'electrical', 1, 'sup4', 865, 11, [['toyota', 'landcruiser', 2010, 2021]], [NEW, [S.volt, '14 V'], [S.wt, '7.2 kg']], 'live', 390),
  P('p17', null, 'LED tail light, right', 'مصباح خلفي LED، يمين', '4133200-BY', 'lighting', 1, 'sup2', 640, 8, [['byd', 'sealu', 2022, 2026]], [NEW, [S.side, b('Right', 'يمين')], [S.volt, '12 V']], 'live', 310),
  P('p18', null, 'Engine air filter', 'فلتر هواء المحرك', '1109111-SA1', 'filters', 1, 'sup1', 46, 175, [['geely', 'coolray', 2019, 2025], ['chery', 'arrizo6', 2019, 2024]], [NEW, [S.size, '262 x 178 x 42 mm']], 'live', 240),
  P('p19', null, 'Rear brake pads', 'فحمات فرامل خلفية', '58302-S1A30', 'brakes', 0, 'sup1', 112, 0, [['hyundai', 'sonata', 2020, 2024]], [NEW, [S.side, b('Rear axle', 'المحور الخلفي')]], 'hidden', 90),
  P('p20', null, 'Wheel speed sensor', 'حساس سرعة العجلة', '47910-4BA0A', 'electrical', 2, 'sup1', 88, 54, [['nissan', 'qashqai', 2017, 2023]], [NEW, [S.volt, '12 V']], 'review', 0),
  P('p21', null, 'Water pump with gasket', 'طرمبة ماء مع جوان', '481H-1307010', 'cooling', 2, 'sup2', 190, 36, [['chery', 'tiggo7', 2019, 2025]], [NEW, [S.qty, b('1 pump, 1 gasket', 'طرمبة واحدة وجوان')]], 'review', 0),
  P('p22', null, 'Brake calliper, front left', 'كاليبر فرامل أمامي يسار', '47750-60280', 'brakes', 2, 'sup1', 510, 12, [['toyota', 'landcruiser', 2016, 2021]], [NEW, [S.side, b('Front left', 'أمامي يسار')]], 'draft', 0),
];
const C = (id, sup, make, model, year, trim, price, km, body, fuel, gear, photos, spec, feats, status = 'live') => ({ id, sup, make, model, year, trim, price, km, body, fuel, gear, photos, spec: { engine: spec[0], power: spec[1], drive: spec[2], seats: spec[3], color: spec[4] }, feats, status, views: 300 + (year * 7 + price) % 900 });
const FWD = b('Front-wheel drive', 'دفع أمامي'), AWD = b('All-wheel drive', 'دفع كلي'), RWD = b('Rear-wheel drive', 'دفع خلفي');
const cars = [
  C('c1', 'sup3', 'hyundai', 'tucson', 2024, 'HTRAC 1.6T', 104500, 8200, 'suv', 'petrol', 'auto', ['tucsonDusk', 'tucsonRear', 'tucsonShow'], ['1.6 L turbo', 180, AWD, 5, b('Red', 'أحمر')], ['cam', 'roof', 'leather', 'acc', 'lane', 'play', 'key', 'rear', 'led', 'awd', 'tail']),
  C('c2', 'sup3', 'toyota', 'landcruiser', 2020, 'VX.R 5.7', 248000, 61400, 'suv', 'petrol', 'auto', ['lcGrey', 'lcWhite'], ['5.7 L V8', 362, AWD, 7, b('Grey', 'رمادي')], ['cam', 'roof', 'leather', 'cool', 'acc', 'key', 'rear', 'led', 'awd', 'tail']),
  C('c3', 'sup3', 'toyota', 'camry', 2023, 'Grande', 112000, 21900, 'sedan', 'hybrid', 'auto', ['camryWhite', 'camryCabin', 'camryBlack'], ['2.5 L hybrid', 208, FWD, 5, b('White', 'أبيض')], ['roof', 'leather', 'acc', 'lane', 'play', 'key', 'rear', 'led']),
  C('c4', 'sup3', 'byd', 'sealu', 2026, 'Design', 134900, 0, 'suv', 'electric', 'single', ['sealuWhite', 'sealuRear'], ['87 kWh', 214, FWD, 5, b('White', 'أبيض')], ['cam', 'roof', 'leather', 'cool', 'acc', 'lane', 'play', 'key', 'rear', 'led', 'tail']),
  C('c5', 'sup3', 'geely', 'zeekr001', 2025, 'Long range AWD', 219000, 0, 'hatch', 'electric', 'single', ['zeekr', 'zeekr2', 'zeekr3'], ['100 kWh', 536, AWD, 5, b('Blue', 'أزرق')], ['cam', 'roof', 'leather', 'cool', 'acc', 'lane', 'play', 'key', 'rear', 'led', 'awd', 'tail']),
  C('c6', 'sup3', 'nissan', 'patrol', 2022, 'SE Platinum', 214500, 44800, 'suv', 'petrol', 'auto', ['patrolWhite', 'patrolGold'], ['4.0 L V6', 275, AWD, 8, b('White', 'أبيض')], ['cam', 'leather', 'cool', 'acc', 'key', 'rear', 'led', 'awd', 'tail']),
  C('c7', 'sup3', 'mg', 'zs', 2026, 'Luxury', 71900, 0, 'suv', 'petrol', 'auto', ['mgzs', 'mgzsFront', 'mgCabin'], ['1.5 L', 114, FWD, 5, b('Black', 'أسود')], ['cam', 'roof', 'play', 'key', 'rear', 'led']),
  C('c8', 'sup3', 'nissan', 'qashqai', 2023, 'Tekna', 98700, 18600, 'suv', 'hybrid', 'auto', ['qashqai', 'qashqaiRear'], ['1.3 L turbo', 156, FWD, 5, b('Blue', 'أزرق')], ['cam', 'roof', 'acc', 'lane', 'play', 'key', 'led']),
  C('c9', 'sup3', 'byd', 'seal', 2025, 'Performance', 168000, 3100, 'sedan', 'electric', 'single', ['seal', 'seal2'], ['82 kWh', 523, AWD, 5, b('Ice blue', 'أزرق فاتح')], ['cam', 'roof', 'leather', 'cool', 'acc', 'lane', 'play', 'key', 'led', 'awd']),
  C('c10', 'sup3', 'hyundai', 'tucson', 2025, 'Hybrid Premium', 126400, 0, 'suv', 'hybrid', 'auto', ['tucsonBlue', 'tucsonShowRear'], ['1.6 L hybrid', 231, AWD, 5, b('Dark blue', 'أزرق داكن')], ['cam', 'roof', 'leather', 'cool', 'acc', 'lane', 'play', 'key', 'rear', 'led', 'awd', 'tail']),
  C('c11', 'sup3', 'toyota', 'camry', 2022, 'XSE', 96500, 37200, 'sedan', 'petrol', 'auto', ['camryRed', 'camryCabin'], ['2.5 L', 203, FWD, 5, b('Red', 'أحمر')], ['roof', 'leather', 'lane', 'play', 'key', 'led']),
  C('c12', 'sup3', 'mg', 'mg5', 2025, 'Comfort', 58900, 0, 'sedan', 'petrol', 'auto', ['mg5', 'mgCabin'], ['1.5 L', 114, FWD, 5, b('Silver', 'فضي')], ['play', 'key', 'rear', 'led']),
  C('c13', 'sup3', 'byd', 'sealu', 2024, 'DM-i Boost', 117500, 15400, 'suv', 'hybrid', 'auto', ['sealuBlack', 'sealuBlack2'], ['1.5 L plug-in', 215, FWD, 5, b('Black', 'أسود')], ['cam', 'roof', 'leather', 'cool', 'acc', 'play', 'key', 'rear', 'led', 'tail']),
  C('c14', 'sup3', 'byd', 'seal6', 2025, 'DM-i', 92800, 0, 'sedan', 'hybrid', 'auto', ['seal6', 'seal6b'], ['1.5 L plug-in', 209, FWD, 5, b('White', 'أبيض')], ['cam', 'leather', 'acc', 'lane', 'play', 'key', 'led']),
  C('c15', 'sup3', 'toyota', 'camry', 2024, 'SE Sport', 118000, 12700, 'sedan', 'petrol', 'auto', ['camryBlue', 'camryCabin'], ['2.5 L', 203, FWD, 5, b('Blue', 'أزرق')], ['roof', 'acc', 'lane', 'play', 'key', 'led'], 'review'),
  C('c16', 'sup3', 'nissan', 'qashqai', 2020, 'SV', 64200, 73500, 'suv', 'petrol', 'auto', ['qashqaiDark'], ['2.0 L', 141, FWD, 5, b('Dark green', 'أخضر داكن')], ['play', 'key', 'led'], 'draft'),
];

export function seed(now) {
  const bids = (start, step, list) => list.map((who, i) => ({ who, amt: start + step * (i + 1), at: now - (list.length - i) * 7 * 6e4 })).reverse();
  const A = (id, car, start, step, reserve, from, to, who, x = {}) => ({ id, car, start, step, reserve, extra: 60, from: now + from, to: now + to, loop: to > 0 && from <= 0 ? to : 0, bids: bids(start, step, who), warn: [], cancelled: false, ...x });
  const auctions = [
    A('a1', 'c13', 88000, 500, 99000, -5 * H, 3.6 * 6e4, [2, 5, 1, 2, 4, 1]),
    A('a2', 'c2', 190000, 1000, 225000, -20 * H, 2.4 * H, [3, 1, 6, 3, 2, 6, 1, 3], { warn: [b('Bidders 3 and 6 placed bids from the same network.', 'المزايدان 3 و6 قدّما مزايدات من الشبكة نفسها.')] }),
    A('a3', 'c5', 165000, 1000, 198000, -8 * H, 5.1 * H, [4, 2, 7, 4, 2]),
    A('a4', 'c11', 70000, 500, 84000, -30 * H, 41 * 6e4, [1, 3, 'me', 5, 3, 1, 5]),
    A('a5', 'c9', 128000, 1000, 150000, 20 * H, 44 * H, []),
    A('a6', 'c6', 170000, 1000, 196000, 2 * D, 3 * D, []),
    A('a7', 'c3', 84000, 500, 95000, -4 * D, -2 * D, [2, 1, 2, 3, 1, 2, 'me', 3, 'me'], { bids: bids(84000, 1500, [2, 1, 2, 3, 1, 2, 3, 1, 'me']) }),
    A('a8', 'c8', 72000, 500, 90000, -6 * D, -5 * D, [4, 'me', 4, 'me', 1], {}),
  ];
  const addr = { name: b('Demo Buyer', 'مشترٍ تجريبي'), phone: '05X XXX XXXX', city: cities[0], street: b('[Street and district]', '[الشارع والحي]') };
  const O = (n, buyer, sup, items, status, days, log = {}, x = {}) => { const it = items.map(([id, qty]) => ({ id, qty, price: parts.find(p => p.id === id).price })); const s = suppliers.find(y => y.id === sup).ship; const at = now - days * D; const l = { placed: at }; for (const k in log) l[k] = now - log[k] * D; return { id: 'OP-' + n, buyer, sup, items: it, ship: s, total: it.reduce((a, i) => a + i.qty * i.price, 0) + s, status, address: addr, note: '', at, due: at + 48 * H, log: l, ...x }; };
  const track = "TRK-8800";
  const orders = [
    O(10482, 'u-buyer', 'sup1', [['p1', 2], ['p2', 1]], 'awaiting_payment', .4),
    O(10479, 'u-buyer', 'sup2', [['p5', 1]], 'payment_review', 1.2, { receipt: .9 }, { receipt: { name: 'transfer-10479.pdf' } }),
    O(10476, 'u-b2', 'sup1', [['p3', 1]], 'payment_review', 1.5, { receipt: 1.1 }, { receipt: { name: 'receipt.jpg' } }),
    O(10471, 'u-buyer', 'sup1', [['p4', 6], ['p8', 2]], 'to_ship', 3, { receipt: 2.8, paid: 2.4 }),
    O(10468, 'u-b3', 'sup1', [['p2', 4], ['p1', 2]], 'to_ship', 3.6, { receipt: 3.4, paid: 3.1 }),
    O(10460, 'u-buyer', 'sup1', [['p12', 1]], 'shipped', 9, { receipt: 8.8, paid: 8.3, shipped: 6 }, { track: track + '4127', carrier: 'Sample Express' }),
    O(10455, 'u-b2', 'sup1', [['p15', 2]], 'shipped', 11, { receipt: 10.7, paid: 10.4, shipped: 8 }, { track: track + '3911', carrier: 'Sample Express' }),
    O(10441, 'u-buyer', 'sup4', [['p13', 2]], 'delivered', 24, { receipt: 23.8, paid: 23, shipped: 20, delivered: 11 }, { track: track + '3302', carrier: 'Sample Express' }),
    O(10437, 'u-buyer', 'sup4', [['p6', 1]], 'disputed', 27, { receipt: 26.7, paid: 26, shipped: 23, disputed: 3 }, { track: track + '3118', carrier: 'Sample Express' }),
    O(10430, 'u-b3', 'sup1', [['p3', 1], ['p15', 1]], 'delivered', 33, { receipt: 32.6, paid: 32, shipped: 29, delivered: 19 }, { track: track + '2870', carrier: 'Sample Express' }),
    O(10422, 'u-buyer', 'sup2', [['p9', 4]], 'cancelled', 38, { cancelled: 36 }),
    O(10415, 'u-b4', 'sup1', [['p1', 1], ['p2', 1]], 'disputed', 41, { receipt: 40.5, paid: 40, shipped: 37, disputed: 2 }, { track: track + '2514', carrier: 'Sample Express' }),
    O(10409, 'u-b2', 'sup2', [['p14', 1]], 'refunded', 47, { receipt: 46.7, paid: 46, refunded: 30 }),
  ];
  const U = (id, role, en, ar, city, days, x = {}) => ({ id, role, name: b(en, ar), email: `${id.replace('u-', '')}@example.com`, phone: '05X XXX XXXX', city, joined: now - days * D, status: 'active', bidding: true, last: now - (days % 9) * 5 * H, ...x });
  const users = [
    U('u-buyer', 'buyer', 'Demo Buyer', 'مشترٍ تجريبي', cities[0], 210), U('u-b2', 'buyer', 'Sample Garage', 'ورشة نموذجية', cities[1], 180), U('u-b3', 'buyer', 'Buyer Three', 'المشتري الثالث', cities[2], 95), U('u-b4', 'buyer', 'Buyer Four', 'المشتري الرابع', cities[5], 61, { bidding: false }), U('u-b5', 'buyer', 'Buyer Five', 'المشتري الخامس', cities[6], 12), U('u-b6', 'buyer', 'Buyer Six', 'المشتري السادس', cities[3], 40, { status: 'suspended', reason: b('Repeated bids without payment.', 'مزايدات متكررة دون دفع.') }),
    U('u-sup1', 'supplier', 'Lingfeng Auto Parts', 'لينغفنغ لقطع الغيار', cnCities[0], 240, { sup: 'sup1', verified: true, email: 'supplier@example.com' }), U('u-sup2', 'supplier', 'Baiyun Motor Supply', 'بايون لتوريد السيارات', cnCities[2], 230, { sup: 'sup2', verified: true }), U('u-sup3', 'supplier', 'Haichuan Vehicles', 'هايتشوان للمركبات', cnCities[1], 200, { sup: 'sup3', verified: true }), U('u-sup4', 'supplier', 'Yuexing Components', 'يويشينغ للمكونات', cnCities[3], 90, { sup: 'sup4', verified: false, docs: ['business-licence.pdf', 'export-permit.pdf'] }), U('u-sup5', 'supplier', 'Jianghe Spares', 'جيانغه لقطع الغيار', cnCities[4], 3, { verified: false, docs: ['business-licence.pdf'] }), U('u-sup6', 'supplier', 'Qiming Lighting', 'تشيمينغ للإضاءة', cnCities[0], 1, { verified: false, docs: ['business-licence.pdf', 'tax-registration.pdf'] }),
    U('u-admin', 'admin', 'One Point Admin', 'مشرف ون بوينت', cities[0], 400),
  ];
  const T = (id, buyer, sup, about, msgs, unread = {}) => ({ id, buyer, sup, about, msgs: msgs.map(([from, text, h]) => ({ from, text, at: now - h * H })), unread });
  const threads = [
    T('t1', 'u-buyer', 'sup1', 'p1', [['buyer', b('Does this disc fit a 2021 Camry Grande?', 'هل يناسب هذا القرص كامري 2021 جراندي؟'), 26], ['supplier', b('Yes. It fits 2018 to 2025, front axle only.', 'نعم، يناسب من 2018 إلى 2025 للمحور الأمامي فقط.'), 22], ['supplier', b('Order two discs if you want to replace both sides.', 'اطلب قرصين إذا أردت تغيير الجهتين.'), 21.9]], { buyer: 2 }),
    T('t2', 'u-buyer', 'sup3', 'c4', [['buyer', b('Can you share the battery test report?', 'هل يمكنكم مشاركة تقرير فحص البطارية؟'), 50], ['supplier', b('Of course. The report is ready and we will attach it to the listing today.', 'بالتأكيد، التقرير جاهز وسنرفقه بالإعلان اليوم.'), 47]], {}),
    T('t3', 'u-b2', 'sup1', 'p3', [['buyer', b('Are the springs included with the set?', 'هل النوابض مشمولة مع الطقم؟'), 5]], { supplier: 1 }),
    T('t4', 'u-b3', 'sup1', 'p15', [['buyer', b('Do you have the left side too?', 'هل تتوفر الجهة اليسرى أيضاً؟'), 9], ['buyer', b('I need one pair before Thursday.', 'أحتاج زوجاً قبل يوم الخميس.'), 8.8]], { supplier: 2 }),
    T('t5', 'u-buyer', 'sup2', 'p5', [['buyer', b('Is the bulb included?', 'هل اللمبة مشمولة؟'), 120], ['supplier', b('Yes, the LED unit is built in.', 'نعم، وحدة LED مدمجة.'), 118]], {}),
  ];
  const N = (to, icon, en, ar, href, h, read = false) => ({ id: 'n' + Math.round(h * 10) + to, to, icon, text: b(en, ar), href, at: now - h * H, read });
  const notifications = [
    N('u-buyer', 'message-circle', 'Lingfeng Auto Parts replied to your question', 'ردّ لينغفنغ لقطع الغيار على سؤالك', 'dashboard/buyer/messages.html', 21.9), N('u-buyer', 'landmark', 'Order OP-10482 is waiting for your transfer', 'الطلب OP-10482 بانتظار تحويلك', 'dashboard/buyer/order.html?id=OP-10482', 9), N('u-buyer', 'trophy', 'You won the auction for the Toyota Camry 2023', 'فزت بمزاد تويوتا كامري 2023', 'pages/auction.html?id=a7', 48), N('u-buyer', 'truck', 'Order OP-10460 is on its way', 'الطلب OP-10460 في الطريق إليك', 'dashboard/buyer/order.html?id=OP-10460', 144, true),
    N('u-sup1', 'truck', 'OP-10471 is paid and ready to ship', 'الطلب OP-10471 مدفوع وجاهز للشحن', 'dashboard/supplier/order.html?id=OP-10471', 58), N('u-sup1', 'message-circle', 'New question about the shock absorber set', 'سؤال جديد عن طقم المساعدات', 'dashboard/supplier/messages.html', 5), N('u-sup1', 'badge-check', 'Your drive belt listing was approved', 'تمت الموافقة على إعلان طقم السير', 'dashboard/supplier/parts.html', 200, true),
    N('admin', 'landmark', 'Two transfers are waiting for a check', 'تحويلان بانتظار التحقق', 'dashboard/admin/orders.html', 12), N('admin', 'store', 'Qiming Lighting asked to be verified', 'طلبت تشيمينغ للإضاءة التوثيق', 'dashboard/admin/user.html?id=u-sup6', 20), N('admin', 'scale', 'New dispute on OP-10437', 'نزاع جديد على الطلب OP-10437', 'dashboard/admin/dispute.html?id=d1', 70, true),
  ];
  return {
    session: { role: null, userId: null }, cart: [{ id: 'p2', qty: 1 }, { id: 'p5', qty: 1 }], saved: ['p1', 'p9', 'c1', 'c4'], compare: ['c1', 'c13'], myBids: ['a7', 'a8'], nextOrder: 10483, lastOrders: [],
    suppliers, parts, cars, auctions, orders, users, threads, notifications,
    addresses: [{ id: 'ad1', label: b('Home', 'المنزل'), ...addr }, { id: 'ad2', label: b('Workshop', 'الورشة'), ...addr, city: cities[1], street: b('[Industrial area address]', '[عنوان المنطقة الصناعية]') }],
    payment: { bank: b('[Bank name]', '[اسم البنك]'), holder: b('[Account name]', '[اسم الحساب]'), iban: 'SA00 0000 0000 0000 0000 0000', commission: 5, auctionCommission: 2, hours: 48 },
    disputes: [
      { id: 'd1', order: 'OP-10437', at: now - 3 * D, status: 'open', reason: b('Wrong or damaged part', 'قطعة خاطئة أو تالفة'), buyerText: b('The turbo housing arrived with a crack near the flange. Photos are attached.', 'وصل جسم التيربو وفيه شرخ قرب الفلنجة. الصور مرفقة.'), supText: b('The unit passed inspection before shipping. We can offer a replacement housing.', 'اجتازت القطعة الفحص قبل الشحن. يمكننا إرسال جسم بديل.') },
      { id: 'd2', order: 'OP-10415', at: now - 2 * D, status: 'open', reason: b('Part does not fit', 'القطعة غير متوافقة'), buyerText: b('The disc is 20 mm smaller than my original one.', 'القرص أصغر من الأصلي بمقدار 20 مم.'), supText: null },
      { id: 'd3', order: 'OP-10409', at: now - 34 * D, status: 'refunded', reason: b('Did not arrive', 'لم يصل الطلب'), buyerText: b('Tracking stopped three weeks ago.', 'توقف التتبع منذ ثلاثة أسابيع.'), supText: b('The parcel was lost by the carrier. We agree to a refund.', 'فقدت شركة الشحن الطرد. نوافق على رد المبلغ.'), decision: b('Refund the full amount to the buyer.', 'رد كامل المبلغ للمشتري.') },
    ],
    contact: [
      { id: 'm1', name: b('Sample Visitor', 'زائر نموذجي'), email: 'visitor@example.com', topic: b('Payment', 'الدفع'), text: b('Can I pay for two orders with one transfer?', 'هل يمكنني دفع طلبين بتحويل واحد؟'), at: now - 6 * H, status: 'new' },
      { id: 'm2', name: b('Workshop Owner', 'صاحب ورشة'), email: 'workshop@example.com', topic: b('Finding a part', 'البحث عن قطعة'), text: b('I need a rear bumper for a 2022 Tiggo 8. Can a supplier quote for it?', 'أحتاج صداماً خلفياً لتيجو 8 موديل 2022. هل يستطيع مورّد تسعيره؟'), at: now - 30 * H, status: 'new' },
      { id: 'm3', name: b('New Supplier', 'مورّد جديد'), email: 'supplier@example.com', topic: b('Selling on One Point', 'البيع على ون بوينت'), text: b('Which documents do you need for verification?', 'ما المستندات المطلوبة للتوثيق؟'), at: now - 75 * H, status: 'answered' },
    ],
    announcements: [
      { id: 'an1', title: b('Shipping times during the holiday', 'مواعيد الشحن خلال الإجازة'), text: b('Suppliers in China close for five days. Orders ship again on Sunday.', 'يتوقف الموردون في الصين خمسة أيام. يعود الشحن يوم الأحد.'), audience: 'all', at: now - 9 * D, status: 'sent' },
      { id: 'an2', title: b('New photo search', 'البحث الجديد بالصورة'), text: b('Take a photo of the part and we suggest matches.', 'صوّر القطعة وسنقترح لك ما يطابقها.'), audience: 'buyer', at: now + 2 * D, status: 'scheduled' },
    ],
    activity: [['Transfer confirmed', 'تأكيد تحويل', 'OP-10471', 58], ['Listing approved', 'الموافقة على إعلان', '11720-5RB0A', 80], ['Account suspended', 'إيقاف حساب', 'Buyer Six', 110], ['Auction created', 'إنشاء مزاد', 'Nissan Patrol 2022', 140], ['Refund sent', 'إرسال مبلغ مسترد', 'OP-10409', 720]].map(([en, ar, d, h], i) => ({ id: 'ac' + i, at: now - h * H, who: b('One Point Admin', 'مشرف ون بوينت'), action: b(en, ar), detail: d })),
    ai: { on: true, budget: 1500, key: '', features: { photo: { on: true, model: 'fast' }, search: { on: true, model: 'fast' }, arabic: { on: true, model: 'balanced' }, content: { on: false, model: 'balanced' } } },
    security: { twoStep: false, devices: [{ id: 'dv1', name: b('This device', 'هذا الجهاز'), place: b('Riyadh', 'الرياض'), icon: 'monitor', at: now, here: true }, { id: 'dv2', name: b('iPhone, Safari', 'آيفون، سفاري'), place: b('Riyadh', 'الرياض'), icon: 'smartphone', at: now - 2 * D }, { id: 'dv3', name: b('Windows, Edge', 'ويندوز، إيدج'), place: b('Jeddah', 'جدة'), icon: 'monitor', at: now - 19 * D }] },
  };
}
/* Fixed series for charts. Keyed by period. */
export const series = {
  sales12: [4200, 5100, 4800, 6350, 5900, 7200, 6800, 8100, 7650, 9200, 8800, 10400],
  week: { sales: [3200, 4100, 2900, 5200, 4700, 6100, 5400], orders: 17, views: 1240, prev: 9 },
  month: { sales: [18200, 21400, 19800, 24600], orders: 64, views: 5310, prev: 12 },
  year: { sales: [38, 42, 47, 45, 53, 58, 61, 59, 66, 72, 78, 84].map(v => v * 1000), orders: 702, views: 58400, prev: 21 },
  signups: { buyer: [22, 28, 25, 34, 31, 40, 46, 52], supplier: [3, 4, 2, 6, 5, 7, 6, 9] },
  ai: [38, 41, 36, 52, 49, 61, 58, 66, 71, 64, 79, 83],
};
