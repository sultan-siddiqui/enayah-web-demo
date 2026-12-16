// Product data carried over from enayah.com (codes, names, sizes) with Arabic names.
// Row: code | English | Arabic | size in inches (optional) | image (optional, defaults to code)
export const categories = {
  cardio: ['Cardiovascular', 'جراحة القلب والأوعية'],
  angio: ['Angiography', 'القسطرة والأوعية'],
  neuro: ['Neurosurgery', 'جراحة الأعصاب'],
  eent: ['Ophthalmic & ENT', 'العيون والأنف والأذن والحنجرة'],
  obgyn: ['OB & gynaecology', 'النساء والولادة'],
  uro: ['Urology', 'المسالك البولية'],
  ortho: ['Orthopaedics', 'جراحة العظام'],
  gowns: ['Surgical gowns', 'الأرواب الجراحية'],
  wraps: ['Sterilization wraps', 'أغلفة التعقيم'],
};
const raw = {
  cardio: {
    pack: `88731|Cardiovascular Pack I|حزمة القلب والأوعية I
88741|Cardiovascular Pack II, Universal System|حزمة القلب والأوعية II، النظام الشامل`,
    drape: `89451|Cardiovascular Split Drape|غطاء القلب والأوعية المشقوق
89452|CVARTS® Heavy Duty CV Split Drape|غطاء CVARTS® المشقوق عالي التحمل
89465|CVARTS® CV Incise Drape|غطاء الشق الجراحي للقلب CVARTS®
89466|CVARTS® CV Incise Drape|غطاء الشق الجراحي للقلب CVARTS®
89468|CVARTS® CV Incise/Split Drape|غطاء الشق الجراحي المشقوق للقلب CVARTS®
89454|CVARTS® Heavy Duty Universal Drape System|نظام الأغطية الشامل عالي التحمل CVARTS®
89453|CVARTS® Bilateral Underleg/Perineal Drape|غطاء ثنائي أسفل الساقين والعجان CVARTS®`,
  },
  angio: {
    pack: `|Pacemaker Pack|حزمة منظم ضربات القلب||pacemakerpack
|Electrophysiology Study Pack|حزمة دراسة كهربية القلب||electrophysiologystudypack
|General Angio Pack|حزمة القسطرة العامة||generalangiopack
|PICC Procedure Pack|حزمة القسطرة المركزية الطرفية PICC||piccprocedurepack
|Perma Cath Pack|حزمة القسطرة الدائمة||permacathpack
|AV Fistula Pack|حزمة الناسور الشرياني الوريدي||av-fisulapack
|Endovenous Varicose Vein Pack|حزمة علاج الدوالي داخل الوريد||endovenousvaricoseveinpack`,
  },
  neuro: {
    drape: `89501|Neuro Split Drape|غطاء جراحة الأعصاب المشقوق
89062|Craniotomy Drape with Pouch|غطاء حج القحف مع جيب تجميع`,
  },
  eent: {
    pack: `88718|OCUARTS® Ophthalmic Pack|حزمة جراحة العيون OCUARTS®
88711|EENT Pack|حزمة العيون والأنف والأذن والحنجرة
88719|EENT Pack IV|حزمة العيون والأنف والأذن والحنجرة IV`,
    drape: `89304|Basic Ophthalmic Drape|غطاء العيون الأساسي
89305|Basic Ophthalmic Drape|غطاء العيون الأساسي
89354|OCUARTS® Ophthalmic Drape|غطاء جراحة العيون OCUARTS®
89356|OCUARTS® Full Body Ophthalmic Drape|غطاء العيون لكامل الجسم OCUARTS®
89358|EENT Split Drape|غطاء مشقوق للعيون والأنف والأذن والحنجرة
89351|EENT Split Drape|غطاء مشقوق للعيون والأنف والأذن والحنجرة
89421|EENT Drape, Fenestrated|غطاء بفتحة للعيون والأنف والأذن والحنجرة
89431|Head Drape|غطاء الرأس`,
  },
  obgyn: {
    pack: `88811|OB Pack I|حزمة الولادة I
88831|OB Pack III|حزمة الولادة III
88841|OB Pack IV|حزمة الولادة IV
88721|C-Section Pack|حزمة الولادة القيصرية
88726|C-Section Fluid Collection Pack I|حزمة القيصرية مع تجميع السوائل I
88727|C-Section Fluid Collection Pack II|حزمة القيصرية مع تجميع السوائل II
88728|C-Section Fluid Collection Pack IV|حزمة القيصرية مع تجميع السوائل IV
88729|C-Section Fluid Collection Pack V|حزمة القيصرية مع تجميع السوائل V
88511|Lithotomy Pack I|حزمة وضعية الاستلقاء العجاني I
88521|Lithotomy Pack II|حزمة وضعية الاستلقاء العجاني II
88531|Lithotomy Pack III|حزمة وضعية الاستلقاء العجاني III
88541|Lithotomy Pack IV|حزمة وضعية الاستلقاء العجاني IV
88551|Lithotomy Pack V|حزمة وضعية الاستلقاء العجاني V
88088|Laparoscopy Pack I|حزمة تنظير البطن I
88222|Laparoscopy/Pelviscopy Pack|حزمة تنظير البطن والحوض
88224|Laparoscopy/Pelviscopy Pack II|حزمة تنظير البطن والحوض II`,
    drape: `89810|Abdominal Drape|غطاء البطن
89413|Under Buttocks Drape, Plastic Reinforced, Large|غطاء أسفل الحوض، معزز بالبلاستيك، كبير|40x46
89411|Under Buttocks Drape, Plastic|غطاء أسفل الحوض، بلاستيكي|29.5x44
89414|Under Buttocks Drape with Fluid Collection Pouch|غطاء أسفل الحوض مع جيب تجميع السوائل|40x44
89415|Under Buttocks Drape with Fluid Collection Pouch|غطاء أسفل الحوض مع جيب تجميع السوائل|40x44
79520|C-Section Drape|غطاء الولادة القيصرية|100x72x120
89525|Cesarean/Abdominal Fluid Collection Drape|غطاء القيصرية والبطن مع تجميع السوائل|100x72x120
89526|Cesarean/Abdominal Fluid Collection Drape|غطاء القيصرية والبطن مع تجميع السوائل|100x72x120
89528|C-Section Fluid Collection Drape II|غطاء القيصرية مع تجميع السوائل II|100x72x120
89529|C-Section Fluid Collection Drape II|غطاء القيصرية مع تجميع السوائل II|100x72x120
79510|Lithotomy Drape|غطاء الاستلقاء العجاني|100x30x87
79551|Lithotomy "T" Drape|غطاء الاستلقاء العجاني على شكل T|60x31x75
79117|Laparoscopy "T" Drape|غطاء تنظير البطن على شكل T|98x41x99
89222|Laparoscopy/Pelviscopy Drape|غطاء تنظير البطن والحوض|104x35x104
89220|Laparoscopy/Pelviscopy Drape with Separate Leggings|غطاء تنظير البطن والحوض مع أغطية ساقين منفصلة|104x35x104
89224|Laparoscopy/Pelviscopy Drape|غطاء تنظير البطن والحوض|100x30x123`,
  },
  uro: {
    pack: `88611|Cystoscopy Pack I|حزمة تنظير المثانة I
88621|Cystoscopy Pack II|حزمة تنظير المثانة II
88631|Cystoscopy Pack III|حزمة تنظير المثانة III
88618|Cystoscopy Pack IV|حزمة تنظير المثانة IV
88638|Cystoscopy Pack V|حزمة تنظير المثانة V
77885|T.U.R. Pack|حزمة الاستئصال عبر الإحليل T.U.R.`,
    drape: `79540|Cystoscopy "T" Drape|غطاء تنظير المثانة على شكل T
89548|Cystoscopy "T" Drape|غطاء تنظير المثانة على شكل T
79545|Cystoscopy "T" Drape with Attached Leggings|غطاء تنظير المثانة على شكل T مع أغطية ساقين متصلة`,
  },
  ortho: {
    pack: `88411|Ortho Major Pack|حزمة جراحات العظام الكبرى
88412|ORTHOARTS® Major Pack|حزمة الجراحات الكبرى ORTHOARTS®
88431|Ortho Pack III, Lower Extremity|حزمة العظام III، الطرف السفلي
88461|Ortho Pack VI, Lower Extremity|حزمة العظام VI، الطرف السفلي
88438|Ortho Pack VIII, Lower Extremity|حزمة العظام VIII، الطرف السفلي
88439|Ortho Pack IX, Lower Extremity|حزمة العظام IX، الطرف السفلي
88471|ORTHOARTS® Lower Extremity Pack|حزمة الطرف السفلي ORTHOARTS®
88641|Podiatry Pack|حزمة جراحة القدم
88488|Knee Arthroscopy Pack|حزمة تنظير الركبة
88481|ORTHOARTS® Knee Arthroscopy Pack, Fluid Collection|حزمة تنظير الركبة مع تجميع السوائل ORTHOARTS®
88421|Ortho Pack II, Upper Extremity|حزمة العظام II، الطرف العلوي
88491|ORTHOARTS® Shoulder Pack|حزمة الكتف ORTHOARTS®
88492|ORTHOARTS® Shoulder Arthroscopy Pack|حزمة تنظير الكتف ORTHOARTS®
88451|ORTHOARTS® Hip Pack V|حزمة الورك V ORTHOARTS®
88453|ORTHOARTS® Hip Pack|حزمة الورك ORTHOARTS®
88452|ORTHOARTS® Hip Pack|حزمة الورك ORTHOARTS®`,
    drape: `89311|Large Ortho U-Drape|غطاء العظام على شكل U، كبير|88x125
89347|ORTHOARTS® U-Drape|غطاء على شكل U ORTHOARTS®|88x108
79365|Ortho U-Drape|غطاء العظام على شكل U|88x108
89381|Ortho Bar Drape|غطاء العظام الشريطي|100x60
89348|ORTHOARTS® Bar Drape|غطاء شريطي ORTHOARTS®|112x72
89276|Lower Extremity Drape|غطاء الطرف السفلي|88x131
89278|ORTHOARTS® Lower Extremity Drape|غطاء الطرف السفلي ORTHOARTS®|114x88x126
89016|Lower Extremity Drape|غطاء الطرف السفلي|108x80x124
79710|Podiatry Drape|غطاء جراحة القدم|76x120
89265|Knee Arthroscopy Drape|غطاء تنظير الركبة|90x124
89267|ORTHOARTS® Knee Arthroscopy Drape|غطاء تنظير الركبة ORTHOARTS®|114x88x116
89271|Upper Extremity Drape|غطاء الطرف العلوي|76x120
89272|ORTHOARTS® Hand Drape|غطاء جراحة اليد ORTHOARTS®|76x150
89275|ORTHOARTS® Body Split Drape|غطاء الجسم المشقوق ORTHOARTS®|88x116
89274|ORTHOARTS® Shoulder Split Drape|غطاء الكتف المشقوق ORTHOARTS®|112x60
89492|ORTHOARTS® Shoulder Arthroscopy Drape|غطاء تنظير الكتف ORTHOARTS®|100x60
79341|Hip Drape|غطاء الورك|116x88x131
89346|ORTHOARTS® Hip Drape|غطاء الورك ORTHOARTS®|114x88x126
89345|ORTHOARTS® Hip Drape|غطاء الورك ORTHOARTS®|114x88x126
79271|Limb Drape|غطاء الأطراف|82x120
89291|Bilateral Limb Drape|غطاء الأطراف الثنائي|76x120
89279|Universal Extremity Drape|غطاء الأطراف الشامل|90x124
89331|Impervious Split Drape|غطاء مشقوق غير منفذ|60x70
79333|Large Impervious Split Drape|غطاء مشقوق غير منفذ، كبير|60x81`,
  },
};
const G = (en, ar, img, list) => ({ en, ar, img, type: 'gown', cat: 'gowns', variants: list.split(',').map(s => s.trim().split(' ')) });
export const gowns = [
  G('Basic Gowns', 'الأرواب الأساسية', 'basicgowns', '90750 S,90758 M,90752 L,90755 XL'),
  G('Standard Gowns', 'الأرواب القياسية', 'standardgowns', '90002 S,90008 M,90012 L,90022 L,90042 XL,90004 XXL,90013 L-XLong,90043 XL-XLong'),
  G('Reinforced Gowns', 'الأرواب المعززة', 'reinforcedgowns', '90102 S,90108 M,90112 L,90122 L×2,90132 L×3,90142 XL'),
  G('Impervious Gowns', 'الأرواب غير المنفذة', 'imperviousgowns', '90302 S,90308 M,90312 L,90342 XL'),
  G('Specialty Gowns', 'الأرواب التخصصية', 'specialtygowns', '90402 S,90408 M,90412 L,90442 XL'),
  G('Set-In Sleeve Gowns', 'أرواب بأكمام مركّبة', 'set-insleevegowns', '90018 L,90048 XL'),
  G('Basic Gowns with Reinforced Sleeves', 'أرواب أساسية بأكمام معززة', 'basicgownswithreinforcedsleeves', '90751 L,90756 XL'),
  G('Tie-Back Reinforced Gowns', 'أرواب معززة بربط خلفي', 'tie-backreinforcedgowns', '90212 L'),
];
const K = (grade, one, img, list) => ({ grade, one, img, cat: 'wraps', type: 'wrap',
  en: `KIMGUARD ${one ? 'One-Step ' : ''}${grade}`, ar: `KIMGUARD ${one ? 'One-Step ' : ''}${grade}`,
  variants: list.split(' ').map(s => { const [c, z] = s.split(':'); return [c, z.includes('x') ? z : `${z}x${z}`]; }) });
export const wraps = [
  K('KC100', false, 'kimguardkc100', '10712:12 10715:15 10718:18 10720:20 10724:24 10730:30 10736:36 10740:40 10745:45 10748:48 10754:54 10772:54x72'),
  K('KC200', false, 'kimguardkc200', '68012:12 68015:15 68018:18 68020:20 68024:24 68030:30 68036:36 68040:40 68045:45 68048:48 68054:54 68072:54x72'),
  K('KC500', false, 'kimguardkc500', '68118:18 68124:24 68130:30 68136:36 68145:40 68148:48 68154:54 68160:60 68172:54x72 68190:54x90'),
  K('KC100', true, 'kimguardone-stepkc100', '12718:18 12720:20 12724:24 12730:30 12736:36 12740:40 12745:45 12748:48 12754:54 12772:54x72'),
  K('KC200', true, 'kimguardone-stepkc200', '62012:12 62018:18 62024:24 62030:30 62036:36 62040:40 62048:48 62054:54 62072:54x72'),
  K('KC500', true, 'kimguardone-stepkc500', '62118:18 62124:24 62130:30 62136:36 62145:40 62148:48 62154:54 62172:54x72'),
];
export const products = [];
for (const [cat, types] of Object.entries(raw)) for (const [type, text] of Object.entries(types))
  for (const line of text.split('\n')) { const [code, en, ar, size, img] = line.trim().split('|'); products.push({ code, en, ar, size: size || '', img: img || code, cat, type }); }
products.push(...gowns, ...wraps);
