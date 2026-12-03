/** First-party vector drawings for the twenty original Repair Shop devices.
 * Coordinates are SVG viewBox units (900 × 620), not percentages.
 * No imported images, fonts, libraries or device trademarks are used.
 */
const definitions = [
  ['Wristwatch', 'Kol saati', 'wristwatch', [
    ['escapement', 'Escapement', 'Eşapman', 410, 245, 'gear', 'escapement'],
    ['mainspring', 'Mainspring', 'Ana yay', 505, 285, 'align', 'spring'],
    ['balance', 'Balance wheel', 'Balans çarkı', 390, 355, 'tune', 'balance'],
    ['crown', 'Crown stem', 'Kurma mili', 575, 310, 'tighten', 'shaft'],
    ['jewel', 'Pivot bearing', 'Mil yatağı', 475, 380, 'clean', 'bearing'],
  ]],
  ['Radio', 'Radyo', 'radio', [
    ['speaker', 'Speaker cone', 'Hoparlör konisi', 250, 315, 'clean', 'speaker'],
    ['tuning', 'Tuning capacitor', 'Ayar kondansatörü', 460, 255, 'tune', 'capacitor'],
    ['antenna', 'Antenna contact', 'Anten teması', 635, 245, 'connect', 'wire'],
    ['valve', 'Amplifier valve', 'Yükselteç lambası', 450, 400, 'replace', 'valve'],
    ['volume', 'Volume shaft', 'Ses mili', 650, 390, 'tighten', 'shaft'],
    ['coil', 'Tuning coil', 'Ayar bobini', 340, 425, 'align', 'coil'],
  ]],
  ['Desk lamp', 'Masa lambası', 'desk-lamp', [
    ['switch', 'Base switch', 'Taban anahtarı', 400, 485, 'connect', 'switch'],
    ['cord', 'Power cord', 'Güç kablosu', 280, 485, 'replace', 'wire'],
    ['hinge', 'Arm hinge', 'Kol mafsalı', 395, 290, 'tighten', 'bearing'],
    ['socket', 'Lamp socket', 'Lamba duyu', 575, 150, 'connect', 'socket'],
    ['reflector', 'Reflector', 'Yansıtıcı', 610, 225, 'clean', 'reflector'],
  ]],
  ['Film camera', 'Fotoğraf makinesi', 'film-camera', [
    ['lens', 'Lens elements', 'Lens elemanları', 445, 315, 'clean', 'lens'],
    ['shutter', 'Shutter gear train', 'Deklanşör dişlileri', 600, 255, 'gear', 'gear'],
    ['advance', 'Film advance sprocket', 'Film ilerletme dişlisi', 655, 395, 'align', 'sprocket'],
    ['takeup', 'Take-up spool', 'Sarma makarası', 265, 310, 'replace', 'spool'],
    ['release', 'Shutter release', 'Deklanşör düğmesi', 590, 175, 'tighten', 'shaft'],
    ['curtain', 'Shutter curtain', 'Obtüratör perdesi', 435, 440, 'align', 'curtain'],
  ]],
  ['Music box', 'Müzik kutusu', 'music-box', [
    ['cylinder', 'Pinned cylinder', 'Pimli silindir', 395, 340, 'clean', 'cylinder'],
    ['comb', 'Tuned steel comb', 'Akortlu çelik tarak', 535, 395, 'tune', 'comb'],
    ['spring', 'Spring barrel', 'Yay tamburu', 275, 425, 'align', 'spring'],
    ['governor', 'Speed governor', 'Hız regülatörü', 625, 320, 'tune', 'governor'],
    ['winder', 'Winding gear', 'Kurma dişlisi', 650, 445, 'gear', 'gear'],
    ['hinge', 'Lid hinge', 'Kapak menteşesi', 445, 255, 'tighten', 'hinge'],
  ]],
  ['Cassette player', 'Kasetçalar', 'cassette-player', [
    ['belt', 'Capstan drive belt', 'Ton mili kayışı', 465, 365, 'replace', 'belt'],
    ['head', 'Playback head', 'Okuma kafası', 445, 460, 'clean', 'head'],
    ['pinch', 'Pinch roller', 'Baskı makarası', 590, 430, 'align', 'roller'],
    ['motor', 'Tape motor', 'Bant motoru', 670, 300, 'connect', 'motor'],
    ['reel', 'Take-up clutch', 'Sarma kavraması', 285, 325, 'gear', 'sprocket'],
    ['latch', 'Door latch', 'Kapak mandalı', 225, 455, 'tighten', 'latch'],
  ]],
  ['Record player', 'Pikap', 'record-player', [
    ['belt', 'Platter drive belt', 'Tabla tahrik kayışı', 375, 310, 'replace', 'belt'],
    ['motor', 'Drive motor', 'Tahrik motoru', 255, 445, 'tune', 'motor'],
    ['bearing', 'Spindle bearing', 'Mil yatağı', 420, 400, 'clean', 'bearing'],
    ['cartridge', 'Pickup cartridge', 'Pikap kartuşu', 620, 390, 'replace', 'cartridge'],
    ['counterweight', 'Tonearm counterweight', 'Kol karşı ağırlığı', 685, 245, 'align', 'weight'],
    ['hinge', 'Dust-cover hinge', 'Toz kapağı menteşesi', 550, 170, 'tighten', 'hinge'],
  ]],
  ['Typewriter', 'Daktilo', 'typewriter', [
    ['ribbon', 'Ink ribbon', 'Mürekkep şeridi', 430, 300, 'replace', 'ribbon'],
    ['typebars', 'Typebar basket', 'Harf kolu sepeti', 450, 410, 'align', 'typebars'],
    ['escapement', 'Carriage escapement', 'Şaryo eşapmanı', 650, 310, 'gear', 'escapement'],
    ['platen', 'Platen roller', 'Kağıt silindiri', 435, 205, 'clean', 'roller'],
    ['return', 'Return lever', 'Satır kolu', 200, 260, 'tighten', 'lever'],
    ['spring', 'Carriage spring', 'Şaryo yayı', 260, 395, 'align', 'spring'],
  ]],
  ['Wall clock', 'Duvar saati', 'wall-clock', [
    ['escapement', 'Escapement wheel', 'Eşapman çarkı', 450, 245, 'gear', 'escapement'],
    ['spring', 'Mainspring barrel', 'Ana yay tamburu', 370, 330, 'replace', 'spring'],
    ['pendulum', 'Pendulum suspension', 'Sarkaç askısı', 450, 425, 'align', 'pendulum'],
    ['bearing', 'Hand arbor bearing', 'Akrep yelkovan yatağı', 530, 330, 'clean', 'bearing'],
    ['chime', 'Chime hammer', 'Çan çekici', 530, 175, 'tune', 'hammer'],
  ]],
  ['Toy robot', 'Oyuncak robot', 'toy-robot', [
    ['eyes', 'Eye lamp circuit', 'Göz lambası devresi', 450, 170, 'connect', 'board'],
    ['drive', 'Walking gear', 'Yürüme dişlisi', 410, 355, 'gear', 'gear'],
    ['battery', 'Battery holder', 'Pil yuvası', 505, 440, 'clean', 'battery'],
    ['arm', 'Arm pivot', 'Kol mafsalı', 285, 315, 'tighten', 'bearing'],
    ['motor', 'Walking motor', 'Yürüme motoru', 505, 295, 'replace', 'motor'],
    ['switch', 'Power switch', 'Güç anahtarı', 605, 375, 'connect', 'switch'],
  ]],
  ['Flashlight', 'El feneri', 'flashlight', [
    ['reflector', 'Reflector bowl', 'Yansıtıcı çanak', 270, 310, 'clean', 'reflector'],
    ['bulb', 'Bulb module', 'Ampul modülü', 400, 310, 'replace', 'bulb'],
    ['switch', 'Slide switch', 'Sürgülü anahtar', 510, 260, 'connect', 'switch'],
    ['battery', 'Battery contacts', 'Pil temasları', 590, 360, 'clean', 'battery'],
    ['cap', 'Tail-cap thread', 'Arka kapak dişi', 735, 310, 'tighten', 'thread'],
  ]],
  ['Game console', 'Oyun konsolu', 'game-console', [
    ['board', 'Logic board connector', 'Mantık kartı bağlantısı', 450, 320, 'connect', 'board'],
    ['slot', 'Cartridge contacts', 'Kartuş temasları', 445, 205, 'clean', 'contacts'],
    ['port', 'Controller port', 'Kontrolcü girişi', 275, 425, 'connect', 'port'],
    ['power', 'Power regulator', 'Güç regülatörü', 640, 290, 'replace', 'capacitor'],
    ['switch', 'Reset switch', 'Sıfırlama anahtarı', 635, 425, 'tighten', 'switch'],
    ['shield', 'Shield fastener', 'Koruyucu sabitlemesi', 250, 260, 'tighten', 'screw'],
  ]],
  ['Sewing machine', 'Dikiş makinesi', 'sewing-machine', [
    ['belt', 'Handwheel belt', 'Volan kayışı', 655, 300, 'replace', 'belt'],
    ['needle', 'Needle bar', 'İğne mili', 295, 315, 'align', 'needle'],
    ['bobbin', 'Bobbin case', 'Mekik yuvası', 320, 460, 'clean', 'spool'],
    ['tension', 'Thread tension discs', 'İplik gerginlik diskleri', 425, 230, 'tune', 'tension'],
    ['feed', 'Feed-dog linkage', 'Transport dişlisi bağlantısı', 485, 465, 'gear', 'rack'],
    ['presser', 'Presser foot screw', 'Baskı ayağı vidası', 275, 390, 'tighten', 'screw'],
  ]],
  ['Telephone', 'Telefon', 'telephone', [
    ['dial', 'Dial return spring', 'Kadran dönüş yayı', 450, 360, 'align', 'spring'],
    ['bell', 'Ringer bells', 'Zil çanları', 300, 330, 'tune', 'bells'],
    ['handset', 'Handset cable', 'Ahize kablosu', 635, 380, 'connect', 'wire'],
    ['hook', 'Hook-switch contacts', 'Ahize anahtarı temasları', 455, 235, 'clean', 'contacts'],
    ['mic', 'Microphone capsule', 'Mikrofon kapsülü', 235, 180, 'replace', 'capsule'],
    ['governor', 'Dial governor', 'Kadran regülatörü', 535, 470, 'tune', 'governor'],
  ]],
  ['Telescope', 'Teleskop', 'telescope', [
    ['objective', 'Objective lens', 'Objektif merceği', 635, 175, 'clean', 'lens'],
    ['focus', 'Rack-and-pinion focuser', 'Kremayerli odaklayıcı', 330, 295, 'gear', 'rack'],
    ['eyepiece', 'Eyepiece sleeve', 'Göz merceği kovanı', 230, 350, 'align', 'lens'],
    ['mount', 'Altitude pivot', 'Yükseklik mafsalı', 465, 365, 'tighten', 'bearing'],
    ['finder', 'Finder bracket', 'Bulucu bağlantısı', 455, 155, 'align', 'bracket'],
  ]],
  ['Gramophone', 'Gramofon', 'gramophone', [
    ['spring', 'Winding spring', 'Kurma yayı', 370, 450, 'align', 'spring'],
    ['governor', 'Speed governor', 'Hız regülatörü', 535, 440, 'tune', 'governor'],
    ['drive', 'Turntable gears', 'Tabla dişlileri', 450, 340, 'gear', 'gear'],
    ['soundbox', 'Soundbox diaphragm', 'Ses kutusu diyaframı', 635, 300, 'replace', 'capsule'],
    ['needle', 'Stylus holder', 'İğne tutucu', 625, 385, 'tighten', 'needle'],
    ['horn', 'Horn coupling', 'Huni bağlantısı', 610, 175, 'clean', 'thread'],
  ]],
  ['Mechanical calculator', 'Mekanik hesap makinesi', 'mechanical-calculator', [
    ['drum', 'Stepped drum', 'Kademeli tambur', 350, 310, 'gear', 'drum'],
    ['carry', 'Carry linkage', 'Elde aktarım bağlantısı', 520, 325, 'align', 'rack'],
    ['register', 'Counter wheels', 'Sayaç çarkları', 450, 205, 'clean', 'register'],
    ['crank', 'Crank shaft', 'Çevirme mili', 705, 350, 'tighten', 'lever'],
    ['return', 'Key return spring', 'Tuş dönüş yayı', 290, 440, 'replace', 'spring'],
    ['zero', 'Zeroing latch', 'Sıfırlama mandalı', 610, 440, 'align', 'latch'],
  ]],
  ['Projector', 'Projektör', 'projector', [
    ['lamp', 'Projection lamp', 'Projeksiyon lambası', 530, 355, 'replace', 'bulb'],
    ['lens', 'Projection lens', 'Projeksiyon merceği', 700, 340, 'clean', 'lens'],
    ['sprocket', 'Film transport sprocket', 'Film taşıma dişlisi', 350, 305, 'gear', 'sprocket'],
    ['gate', 'Film gate', 'Film penceresi', 430, 390, 'align', 'curtain'],
    ['fan', 'Cooling fan', 'Soğutma fanı', 260, 420, 'clean', 'fan'],
    ['belt', 'Reel drive belt', 'Makara tahrik kayışı', 520, 205, 'replace', 'belt'],
  ]],
  ['Mechanical dispenser', 'Mekanik otomat', 'mechanical-dispenser', [
    ['hopper', 'Hopper gate', 'Hazne kapağı', 450, 240, 'clean', 'gate'],
    ['coin', 'Coin slide', 'Para sürgüsü', 590, 365, 'align', 'slide'],
    ['meter', 'Metering wheel', 'Ölçüm çarkı', 430, 360, 'gear', 'sprocket'],
    ['return', 'Handle return spring', 'Kol dönüş yayı', 315, 400, 'replace', 'spring'],
    ['chute', 'Delivery chute', 'Teslim kanalı', 450, 485, 'align', 'chute'],
    ['handle', 'Handle fixing', 'Kol sabitlemesi', 600, 460, 'tighten', 'shaft'],
  ]],
  ['Pocket watch', 'Cep saati', 'pocket-watch', [
    ['balance', 'Balance assembly', 'Balans takımı', 375, 285, 'tune', 'balance'],
    ['barrel', 'Mainspring barrel', 'Ana yay tamburu', 505, 285, 'replace', 'spring'],
    ['escape', 'Escape wheel', 'Eşapman çarkı', 450, 385, 'gear', 'escapement'],
    ['stem', 'Winding stem', 'Kurma mili', 450, 165, 'tighten', 'shaft'],
    ['hinge', 'Case hinge', 'Kasa menteşesi', 285, 355, 'align', 'hinge'],
    ['bearing', 'Center bearing', 'Merkez yatağı', 550, 390, 'clean', 'bearing'],
  ]],
];

export const devices = definitions.map(([en, tr, slug, parts], id) => ({
  id,
  name: { en, tr },
  components: parts.map(([partId, labelEn, labelTr, x, y, operation]) => ({
    id: partId, label: { en: labelEn, tr: labelTr }, x, y, operation,
  })),
}));

const brass = '#c8a764', brassLight = '#e9d49d', ink = '#151f24', steel = '#9cb1b1';
const circle = (x, y, r, fill = brass, stroke = ink, width = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const rect = (x, y, w, h, fill, r = 8, stroke = ink, width = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const path = (d, stroke = brass, width = 5, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bolt = (x, y) => circle(x, y, 7, steel) + path(`M${x-3} ${y-3}l6 6`, ink, 2);
const feet = (xs, y) => xs.map(x => rect(x, y, 52, 16, ink, 5)).join('');
const ribs = (x, y, n, w, step = 10, color = brass) => Array.from({ length: n }, (_, i) => path(`M${x} ${y+i*step}h${w}`, color, 3)).join('');
const dial = (x, y, r) => circle(x, y, r, '#ecdfbb', brass, 7) + Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r+10}v${i%3===0?13:7}" transform="translate(${x} ${y}) rotate(${i*30})" stroke="${ink}" stroke-width="3"/>`).join('') + `<g class="clock-hour" style="transform-origin:${x}px ${y}px">${path(`M${x} ${y}l-22 -39`,ink,6)}</g><g class="clock-minute" style="transform-origin:${x}px ${y}px">${path(`M${x} ${y}l${r*.5} 12`,ink,4)}</g>` + circle(x, y, 5, brass);
const gear = (x, y, r = 35) => `<g transform="translate(${x} ${y})">${Array.from({length:12},(_,i)=>`<rect x="-5" y="${-r-5}" width="10" height="14" rx="2" fill="${brass}" stroke="${ink}" stroke-width="2" transform="rotate(${i*30})"/>`).join('')}${circle(0,0,r,brass,ink,3)}${circle(0,0,r*.65,'#786c49',brassLight,2)}${[0,120,240].map(a=>`<path d="M0 0v${-r*.65}" transform="rotate(${a})" stroke="${brassLight}" stroke-width="5"/>`).join('')}${circle(0,0,7,ink,steel,2)}</g>`;
const reel = (x,y,r) => circle(x,y,r,'#748d94',steel,4) + [0,120,240].map(a=>`<ellipse cx="${x}" cy="${y-r*.5}" rx="${r*.2}" ry="${r*.32}" fill="${ink}" transform="rotate(${a} ${x} ${y})"/>`).join('') + circle(x,y,9,brass);
const cavity = (x,y,w,h,r=12) => rect(x,y,w,h,'#182b30',r,'#6e817b',3);

// Every silhouette is drawn separately: opening changes the surface, never the identity.
function casing(id, open, ns) {
  const wood = `url(#${ns}-wood)`, metal = `url(#${ns}-metal)`, glass = `url(#${ns}-glass)`;
  switch (id) {
    case 0: return path('M396 58H504L523 215H377Z',ink,4,'#835e43') + path('M377 402H523L504 575H396Z',ink,4,'#835e43') + ribs(410,80,9,80,11,'#b4936b') + ribs(410,460,8,80,11,'#b4936b') + circle(450,310,163,metal,brass,9) + rect(614,286,34,48,brass,5) + (open ? circle(450,310,145,'#273b3b',brass,3) : dial(450,310,145));
    case 1: return feet([180,665],505) + rect(130,155,640,350,wood,32,brass,5) + path('M190 155V120Q190 95 220 95H680Q710 95 710 120V155',steel,12) + (open ? cavity(158,183,584,294) + path('M175 450H710M175 215H710','#705e3f',4) : rect(160,190,300,272,'#453f31',16,brass,2) + ribs(180,210,22,260,10,'#9b8359') + rect(490,205,245,85,'#e0d6af',5,ink,3) + Array.from({length:18},(_,i)=>path(`M${505+i*12} 225v${i%3===0?38:20}`,ink,2)).join('') + path('M616 214v63','#b95e48',4) + circle(545,390,37,metal,brass,5) + circle(680,390,37,metal,brass,5));
    case 2: return path('M255 485Q255 448 380 448Q492 448 520 485L535 525H240Z',ink,4,metal) + path('M385 465L395 290L525 130',steel,21) + circle(395,290,27,metal,brass,4) + path('M525 130Q555 80 610 99L689 233Q620 286 536 247Z',ink,5,open?'#274448':'#608a78') + (open ? path('M541 240Q616 275 681 230',brass,6) + path('M388 460L395 290L545 139','#d6ad68',3) : `<ellipse cx="615" cy="238" rx="77" ry="25" fill="#efe5b9" transform="rotate(-8 615 238)"/>`) + path('M257 501H185Q145 500 145 550H220',ink,8);
    case 3: return rect(175,200,550,290,metal,22,brass,4) + path('M295 200L340 140H510L555 200',ink,4,metal) + rect(235,165,65,35,brass,6) + rect(565,155,70,45,steel,7) + (open ? cavity(197,225,506,240) + cavity(370,255,150,155,5) : rect(195,242,510,225,'#344345',12,brass,2) + circle(450,350,115,ink,steel,8) + circle(450,350,85,glass,brass,6) + circle(450,350,46,'#203f55','#92c3c6',4) + rect(610,235,70,43,glass,3)) + bolt(200,220)+bolt(700,470);
    case 4: return feet([235,635],500) + path('M220 275H680L710 493Q450 540 190 493Z',ink,5,wood) + path('M220 275L205 100Q450 58 695 100L680 275Z',ink,5,wood) + path('M245 249L235 123Q450 90 665 123L655 249Z',brass,4,open?'#66514b':'#2d4a46') + (open ? path('M220 295Q450 260 680 295V482Q450 517 220 482Z',brass,3,'#283c3c') : path('M230 300Q450 267 670 300V460Q450 505 230 460Z',brass,3,'#776146') + circle(450,378,65,'#d8c795',brass,4) + path('M425 390q35-70 50 0M421 366h59',brass,5)) + rect(420,493,60,22,brass,4);
    case 5: return feet([200,660],500) + rect(160,170,580,330,'#5c7476',24,steel,5) + path('M250 170V110H650V170',ink,14) + (open ? cavity(185,195,530,280) : rect(215,225,440,190,ink,15,steel,4) + reel(330,310,56) + reel(550,310,56) + path('M330 365H550',brass,10) + rect(290,425,310,36,steel,4) + Array.from({length:6},(_,i)=>rect(295+i*51,429,42,28,'#c7c5ad',2)).join('')) + bolt(180,190)+bolt(720,480);
    case 6: return path('M155 190L200 145H710L760 190V500H155Z',ink,4,wood) + path('M155 190H760',brass,4) + path('M200 145V72H710V145',steel,5,'#75929125') + (open ? cavity(180,210,555,265) : `<ellipse cx="380" cy="330" rx="185" ry="140" fill="${ink}" stroke="${steel}" stroke-width="7"/>${[110,95,80,65].map(r=>`<ellipse cx="380" cy="330" rx="${r*1.5}" ry="${r}" fill="none" stroke="#37474b" stroke-width="2"/>`).join('')}${circle(380,330,37,'#b4745d',brass,2)}${path('M660 230L650 280L590 385',steel,10)}${rect(568,380,35,42,brass,4)}`) + feet([195,660],500) + circle(690,470,13,brass);
    case 7: return feet([205,645],515) + path('M235 285H665L745 497Q450 550 155 497Z',ink,5,'#56716c') + rect(200,170,500,106,metal,14,brass,4) + rect(270,90,355,100,'#e0d8bd',2,ink,2) + path('M290 120H600M290 140H580','#9a9b89',2) + circle(185,218,30,ink,brass,4) + circle(715,218,30,ink,brass,4) + path('M190 210L155 180H115',steel,10) + (open ? cavity(205,290,490,215,40) : circle(350,300,44,ink,brass,3) + circle(550,300,44,ink,brass,3) + path('M350 300H550',brass,8) + Array.from({length:4},(_,r)=>Array.from({length:10},(_,c)=>circle(225+c*49+r*6,380+r*34,12,'#d3c7a3',ink,3)).join('')).join(''));
    case 8: return path('M340 90Q450 35 560 90L600 185V470L555 550H345L300 470V185Z',ink,6,wood) + (open ? path('M330 190Q450 125 570 190V465H330Z',brass,4,'#243b3b') + path('M450 160V480',steel,4) : dial(450,250,125) + rect(350,405,200,105,'#263a37',40,brass,4) + path('M450 386V477',brass,7) + circle(450,470,31,brass,ink,3)) + circle(450,75,15,brass);
    case 9: return path('M450 72V45',brass,7) + circle(450,40,12,'#ae6858') + rect(355,90,190,145,metal,24,brass,5) + path('M355 160H330M545 160H570',steel,15) + rect(335,255,230,220,'#5d8884',30,brass,5) + rect(255,280,65,155,metal,24) + rect(580,280,65,155,metal,24) + rect(355,477,70,60,steel,8) + rect(475,477,70,60,steel,8) + rect(330,535,100,28,ink,7) + rect(470,535,100,28,ink,7) + (open ? cavity(367,105,166,116,15)+cavity(350,270,200,190,20) : circle(408,145,22,'#e8d092')+circle(493,145,22,'#e8d092')+ribs(395,195,3,110,8,ink)+rect(370,300,160,110,ink,15,brass,3)+dial(450,355,42));
    case 10: return path('M180 220H310L385 255H695L755 275V365L695 385H385L310 420H180Z',ink,5,metal) + rect(155,210,90,220,'#4e6f73',20,steel,5) + rect(715,270,70,100,metal,10,brass,4) + (open ? cavity(255,260,450,110,18) + path('M310 237V403',brass,4) : `<ellipse cx="185" cy="320" rx="38" ry="93" fill="${glass}" stroke="${brass}" stroke-width="5"/>${rect(455,240,100,34,ink,10)}${ribs(370,277,8,320,12,'#4e6c70')}`) + path('M783 305q65 15 0 70',ink,5);
    case 11: return feet([190,660],500) + path('M155 210L195 170H705L750 210V500H155Z',ink,5,'#b5b9a6') + (open ? cavity(180,205,545,270) + path('M215 245H690V440H215Z','#568773',5,'#34594d') : rect(295,190,320,130,'#536b67',12) + rect(330,210,250,28,ink,4) + ribs(190,270,10,75,12,'#6d8078') + rect(210,395,180,47,ink,8) + rect(520,395,180,47,ink,8) + circle(655,340,18,'#ae6d55') + circle(605,340,12,'#6a9691')) + bolt(180,480)+bolt(725,480);
    case 12: return path('M205 470H710V525H180V490Z',ink,5,wood) + path('M235 435V160Q235 115 285 115H600Q675 115 675 205V450H550V260H345V435Z',ink,5,open?'#294447':'#507b70') + path('M240 165H575',brass,4) + circle(678,245,69,metal,brass,6) + circle(678,245,45,ink,steel,3) + path('M270 345V470H345',steel,7) + (open ? cavity(255,150,350,98,12)+cavity(555,275,100,165,12)+cavity(245,445,310,60,8) : ribs(370,155,5,180,13,brass)+rect(280,290,45,45,metal,6)+circle(415,215,24,brass,ink,3)) + path('M325 471H400',steel,5);
    case 13: return path('M220 300L280 235H620L680 300L725 510H175Z',ink,5,'#5b7773') + path('M220 180Q185 90 285 90H615Q710 90 680 180L595 195Q575 145 525 145H375Q325 145 305 195Z',ink,5,metal) + path('M240 205V260M660 205V260',brass,12) + (open ? cavity(205,285,490,205,38) : circle(450,380,115,metal,brass,5) + circle(450,380,70,'#405e5d',brass,3) + Array.from({length:10},(_,i)=>circle(450+88*Math.cos(i*Math.PI/5),380+88*Math.sin(i*Math.PI/5),15,'#dfd5b5',ink,2)).join('')) + path('M680 185Q805 230 740 320Q790 380 725 450',ink,11);
    case 14: return path('M215 325L610 125L690 245L280 400Z',ink,5,metal) + path('M600 115L665 95L735 235L680 265Z',ink,5,'#52757d') + `<ellipse cx="697" cy="176" rx="35" ry="78" transform="rotate(-27 697 176)" fill="${open?'#223940':glass}" stroke="${brass}" stroke-width="6"/>` + path('M220 325L160 355L195 414L280 400',steel,6,ink) + path('M410 325L465 365L520 295',brass,12) + path('M465 370V435L310 565M465 435L615 565M465 435L460 575',steel,12) + circle(465,370,30,metal,brass,4) + (open ? path('M260 330L604 160L650 230L300 370Z','#68898d',3,'#233b3e') : path('M357 195L485 132L510 182L380 245Z',ink,3,'#56757b'));
    case 15: return path('M250 330H650V520H250Z',ink,5,wood) + path('M230 330L265 300H630L675 330Z',ink,4,brass) + path('M590 295Q650 220 610 180Q520 120 390 150L335 70Q585 20 730 95Q760 240 650 275Z',ink,5,`url(#${ns}-horn)`) + `<ellipse cx="405" cy="108" rx="106" ry="53" transform="rotate(16 405 108)" fill="#6d5737" stroke="${brassLight}" stroke-width="8"/>` + (open ? cavity(270,345,360,155) : `<ellipse cx="435" cy="320" rx="145" ry="35" fill="${ink}" stroke="${steel}" stroke-width="5"/>${circle(435,320,15,brass)}${rect(280,370,120,75,'#664d35',5,brass,2)}`) + path('M655 420H722V455H760',steel,11) + circle(760,455,17,ink,brass,3) + feet([275,575],520);
    case 16: return feet([205,640],510) + path('M170 260L230 175H650L710 260V510H170Z',ink,5,'#58736f') + rect(210,175,455,73,metal,8,brass,3) + (open ? cavity(190,265,500,225) : Array.from({length:8},(_,i)=>rect(240+i*48,190,35,42,ink,3)+path(`M${249+i*48} 210h17`,brassLight,3)).join('') + Array.from({length:5},(_,r)=>Array.from({length:7},(_,c)=>rect(235+c*55,285+r*38,34,25,'#d0c5a5',5,ink,2)).join('')).join('')) + path('M710 330H765V390H790',steel,12) + circle(790,390,18,ink,brass,3);
    case 17: return feet([225,605],510) + rect(205,240,450,270,metal,18,brass,4) + rect(650,305,110,80,'#4e6970',12,steel,4) + `<ellipse cx="760" cy="345" rx="24" ry="48" fill="${glass}" stroke="${brass}" stroke-width="5"/>` + path('M280 255L260 140M550 260L595 145',steel,14) + reel(245,145,93) + reel(595,145,93) + (open ? cavity(222,260,412,230) : ribs(230,285,12,100,13,'#5c797a') + circle(500,375,63,ink,steel,5) + circle(500,375,35,brass,ink,3)) + path('M310 145L345 275V390L500 460L590 150',brass,4);
    case 18: return feet([295,555],540) + path('M280 300H620L650 540H250Z',ink,5,'#8d6552') + path('M295 120H605V300H295Z',ink,5,open?'#345155':glass) + path('M275 115Q450 72 625 115V140H275Z',ink,5,metal) + path('M280 300H620V335H280Z',ink,4,brass) + (open ? cavity(280,345,340,170) + path('M325 275L450 330L575 275',brass,6) : rect(510,358,72,42,ink,7,brass,4) + circle(450,400,43,metal,brass,5) + path('M425 400H475',ink,9) + path('M350 460Q450 430 550 460V515H350Z',ink,4,'#24383a') + [0,1,2,3,4,5,6,7,8].map(i=>circle(337+(i*53)%240,174+(i%3)*40,16,['#ccac72','#6d9b8e','#ae7966'][i%3],ink,2)).join(''));
    case 19: return circle(450,95,39,'none',brass,12) + rect(429,112,42,63,metal,8,brass,4) + circle(450,330,190,metal,brass,9) + (open ? circle(450,330,169,'#2c4240',brassLight,3) + path('M300 210Q450 255 600 210M300 450Q450 405 600 450','#7b805f',5) + circle(450,330,110,'none','#6e8074',2) : dial(450,330,168)) + rect(255,330,32,60,brass,5) + path('M630 275q105 0 96 80q-5 60-65 73',brass,9);
    default: return '';
  }
}

// Local mechanism drawings, positioned at the exported interaction coordinates.
function mechanism(kind) {
  switch (kind) {
    case 'gear': return gear(-12,0,29)+gear(28,15,20);
    case 'escapement': return gear(0,8,31)+path('M-35-30L-16-9L4-21L26-7L36-29',steel,7)+circle(0,-23,5,brass);
    case 'spring': return circle(0,0,40,'#665c42',brass,4)+path('M0 0c-7-9-18-1-12 9c8 15 31 4 27-13c-5-25-40-24-45 1c-7 37 46 50 63 16c18-37-29-73-60-44',brassLight,3);
    case 'balance': return circle(0,0,37,'none',brass,7)+path('M-32-16L32 16M-32 16L32-16',steel,4)+path('M0 0q-20-22-27 0q-3 26 27 27q35-3 28-35',brassLight,2)+circle(0,0,7,'#b86f64');
    case 'bearing': return circle(0,0,33,metalColor(),steel,4)+circle(0,0,20,ink,brass,4)+[0,60,120,180,240,300].map(a=>circle(26*Math.cos(a*Math.PI/180),26*Math.sin(a*Math.PI/180),4,brassLight,ink,1)).join('');
    case 'shaft': return rect(-42,-12,65,24,steel,4)+rect(20,-25,24,50,brass,5)+ribs(-30,-7,3,36,7,ink)+bolt(30,0);
    case 'speaker': return circle(0,0,54,ink,brass,4)+[40,29,19].map(r=>circle(0,0,r,'none','#6d8a88',3)).join('')+circle(0,0,12,'#a2b1a7');
    case 'capacitor': return rect(-35,-32,70,64,'#47665d',4,steel,3)+Array.from({length:7},(_,i)=>path(`M${-27+i*9}-24v48`,brassLight,4)).join('')+circle(0,0,9,ink,steel,2);
    case 'wire': return path('M-43-20H-14V22H42','#d8a467',7)+path('M-43 24H-24V-12H42','#8bb6ab',5)+rect(-48,-30,15,65,ink,3,steel,2)+rect(34,-25,16,58,brass,3)+bolt(41,12);
    case 'valve': return rect(-28,-38,56,75,'#7eaaa354',24,steel,4)+path('M-12 23V-12L0 10L12-12V23','#de9e68',4)+rect(-35,27,70,15,ink,3,brass,3)+[-18,0,18].map(x=>path(`M${x} 42v10`,steel,3)).join('');
    case 'coil': return rect(-39,-13,78,26,'#8a7755',8)+Array.from({length:11},(_,i)=>`<ellipse cx="${-30+i*6}" cy="0" rx="5" ry="22" fill="none" stroke="#d7a877" stroke-width="3"/>`).join('')+path('M-42 0h-10M42 0h10',steel,4);
    case 'switch': return rect(-34,-23,68,46,'#395b55',7,steel,3)+rect(-15,-16,35,32,ink,4,brass,2)+path('M3-9v18',brassLight,3)+path('M-43 0h9M34 0h9',steel,4);
    case 'socket': return path('M-25-31H25L31 25H-31Z',steel,3,'#dfd6b5')+ribs(-24,-15,5,48,8,brass)+path('M-12 30v12M12 30v12',steel,4);
    case 'reflector': return `<ellipse rx="48" ry="34" fill="#b6c4bb" stroke="${steel}" stroke-width="4"/>${path('M-38 0Q0 50 38 0M-34-12Q0 22 34-12','#e5ead2',3)}${circle(0,0,12,ink,brass,4)}`;
    case 'lens': return circle(0,0,43,ink,steel,6)+circle(0,0,32,'#365e6d',brass,4)+circle(0,0,22,'#6eacb4',ink,2)+path('M-20-16Q-8-29 7-22','#d4f0e6',5)+path('M9 23L23 7','#92c8c6',3);
    case 'sprocket': return gear(0,0,34)+[0,90,180,270].map(a=>circle(21*Math.cos(a*Math.PI/180),21*Math.sin(a*Math.PI/180),5,ink,steel,1)).join('');
    case 'spool': return `<ellipse cy="-23" rx="34" ry="10" fill="${steel}" stroke="${ink}" stroke-width="3"/>${rect(-27,-22,54,45,'#bfa17a',3)}${ribs(-27,-14,6,54,6,'#766650')}<ellipse cy="24" rx="34" ry="10" fill="${steel}" stroke="${ink}" stroke-width="3"/>${circle(0,24,6,ink)}`;
    case 'curtain': return rect(-45,-28,90,56,ink,3,steel,4)+Array.from({length:8},(_,i)=>path(`M${-38+i*10}-23v46`,'#5c777b',4)).join('')+rect(-48,-34,96,10,brass,2);
    case 'cylinder': return rect(-60,-23,120,46,brass,10)+`<ellipse cx="-53" rx="10" ry="23" fill="#e3c78d" stroke="${ink}" stroke-width="2"/>`+Array.from({length:20},(_,i)=>circle(-42+(i%10)*10,-12+Math.floor(i/10)*22+(i%3)*3,2,ink,ink,1)).join('')+path('M-70 0h12M60 0h12',steel,5);
    case 'comb': return rect(-49,-25,98,15,brass,3)+Array.from({length:12},(_,i)=>path(`M${-44+i*8}-10v${20+i*2}`,steel,5)).join('')+bolt(-35,-18)+bolt(35,-18);
    case 'governor': return path('M-46 0H46',steel,7)+circle(0,0,11,brass)+path('M-28-26L0 0L28-26M-28 26L0 0L28 26',brassLight,4)+[-28,28].map(x=>circle(x,-26,9,steel)+circle(x,26,9,steel)).join('');
    case 'hinge': return rect(-36,-18,72,36,brass,4)+path('M-8-18v36M8-18v36',ink,3)+bolt(-25,0)+bolt(25,0)+path('M0-23v46',steel,6);
    case 'belt': return path('M-37-24H36A25 25 0 0 1 36 26H-37A25 25 0 0 1-37-24Z','#8a7761',8)+circle(-36,1,20,steel,ink,3)+circle(36,1,20,brass,ink,3)+circle(-36,1,6,ink)+circle(36,1,6,ink);
    case 'head': return rect(-35,-22,70,44,steel,9)+rect(-21,-16,42,32,ink,3,brass,2)+path('M-10-11v22M10-11v22','#8fa7ac',3)+bolt(-28,0)+bolt(28,0);
    case 'roller': return rect(-48,-20,96,40,'#3e5659',17,steel,4)+path('M-60 0H60',brass,5)+path('M-30-15V15M30-15V15','#94aba3',2);
    case 'motor': return rect(-33,-26,66,52,steel,12)+path('M-48 0h15M33 0h20',brass,6)+ribs(-20,-17,5,40,8,'#4d696a')+path('M-20 28v12h55', '#d89e68',4);
    case 'latch': return path('M-36-22H5V10H38V28H-14V-5H-36Z',steel,3,brass)+bolt(-22,-13)+circle(24,19,5,ink);
    case 'cartridge': return path('M-30-24H30L20 17H-20Z',steel,3,'#b69b6c')+path('M0 16L-12 38L4 30',steel,4)+path('M-20-30v-9M20-30v-9','#9ab8b1',4);
    case 'weight': return path('M-52 0H48',steel,7)+rect(-28,-28,54,56,brass,7)+ribs(-22,-18,5,42,9,ink)+circle(40,0,9,steel);
    case 'ribbon': return circle(-42,0,28,ink,brass,4)+circle(42,0,28,ink,brass,4)+path('M-42-17H42M-42 17H42','#a76d66',8)+circle(-42,0,7,steel)+circle(42,0,7,steel);
    case 'typebars': return Array.from({length:11},(_,i)=>path(`M${-48+i*9} 30L${-27+i*5} -22`,steel,4)+rect(-32+i*5,-30,9,12,brass,1,ink,1)).join('')+path('M-50 30Q0 47 50 30',brass,6);
    case 'lever': return path('M-43 20L-10 20L18-25H44',steel,9)+circle(-12,18,12,brass)+rect(30,-38,27,25,ink,7,brass,2);
    case 'pendulum': return path('M0-42V30',steel,6)+circle(0,23,26,brass,brassLight,3)+path('M-15-42H15',brass,7);
    case 'hammer': return path('M-35 30L15-25',steel,5)+rect(3,-35,43,20,brass,8)+circle(-30,25,10,steel);
    case 'board': return rect(-42,-32,84,64,'#3f7663',5,steel,3)+[-1,1].map(d=>path(`M${d*8}-28V-14H${d*34}V16H${d*20}V28`,brass,2)).join('')+rect(-15,-15,30,30,ink,3,steel,2)+[-24,24].map(x=>circle(x,-23,4,'#bb8a62')).join('');
    case 'battery': return rect(-42,-29,84,58,ink,7,steel,3)+rect(-31,-21,25,42,'#9f775e',3,brass,2)+rect(7,-21,25,42,'#708d84',3,brass,2)+path('M-25-12h13M14 10h12M20 4v12',brassLight,3);
    case 'bulb': return path('M-21 13C-54-37 49-53 23 9L16 25H-16Z',steel,3,'#d8d5a052')+path('M-10 9L0-5L10 9M-8 14V27M8 14V27','#eed795',3)+rect(-18,23,36,22,brass,4)+ribs(-15,29,3,30,5,ink);
    case 'thread': return rect(-31,-28,62,56,steel,13)+ribs(-28,-20,7,56,7,'#52666a')+path('M-40 0h10M31 0h10',brass,6);
    case 'contacts': return rect(-45,-22,90,44,'#47655c',4,steel,3)+Array.from({length:10},(_,i)=>rect(-38+i*8,-18,4,36,brass,1,ink,0)).join('');
    case 'port': return rect(-39,-25,78,50,steel,6)+rect(-28,-15,56,30,ink,5)+Array.from({length:6},(_,i)=>circle(-20+i*8,0,2,brass,brass,1)).join('');
    case 'screw': return rect(-37,-29,74,58,'#5e7773',5,steel,2)+circle(0,0,22,steel,brass,3)+path('M-12 0H12M0-12V12',ink,5);
    case 'needle': return path('M0-43V33L-5 44L-6 24V-43',steel,4)+rect(-17,-25,34,22,brass,3)+path('M-25 35H23V23',steel,5);
    case 'tension': return circle(0,0,31,brass,steel,4)+circle(0,0,21,'#5f776f',brassLight,3)+path('M-37 15Q0-45 39-5','#e1d4b3',3)+bolt(0,0);
    case 'rack': return path('M-48 22H48',steel,8)+Array.from({length:12},(_,i)=>path(`M${-44+i*8} 22v-11`,brass,5)).join('')+gear(0,-13,24);
    case 'bells': return [-23,23].map(x=>path(`M${x-21} 5Q${x-18}-42 ${x}-34Q${x+21}-30 ${x+21} 5Z`,ink,3,brass)).join('')+path('M0-4V30M-12 30H12',steel,5);
    case 'capsule': return circle(0,0,36,steel,ink,3)+circle(0,0,27,'#655e46',brass,3)+[-20,-10,0,10,20].map(x=>path(`M${x}-20V20`,ink,2)).join('')+bolt(-29,0)+bolt(29,0);
    case 'bracket': return path('M-35-25V25H35V-25M-35 5H35',steel,8)+bolt(-35,0)+bolt(35,0)+circle(0,5,13,brass);
    case 'drum': return rect(-43,-28,86,56,brass,5)+Array.from({length:8},(_,i)=>path(`M${-35+i*10}-24v${18+i*4}`,steel,6)).join('')+path('M-55 0h12M43 0h12',steel,5);
    case 'register': return Array.from({length:5},(_,i)=>rect(-52+i*22,-25,19,50,ink,4,brass,2)+path(`M${-48+i*22}-14h10v28h-10z`,brassLight,2)).join('')+path('M-60 0h120',steel,2);
    case 'fan': return circle(0,0,39,ink,steel,3)+[0,90,180,270].map(a=>`<path d="M0-6Q-32-45-30-9Q-24 10 0 6Z" fill="#809f99" transform="rotate(${a})"/>`).join('')+circle(0,0,10,brass);
    case 'gate': return path('M-42-30H42L20 28H-20Z',steel,4,'#7c998e')+path('M-20 28H20',brass,8)+bolt(0,0);
    case 'slide': return rect(-42,-26,84,52,steel,4)+rect(-34,-8,68,16,ink,3)+circle(19,0,14,brass)+path('M-30 15H30',brass,3);
    case 'chute': return path('M-35-30H35L45 30H-45Z',steel,4,'#486d6c')+path('M-22-20L-30 20H30L22-20',brass,3)+path('M-45 30H45',steel,6);
    default: return gear(0,0,28);
  }
}
function metalColor() { return '#6e8586'; }
function escapeXML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])); }

/** Draw a closed device or its exposed mechanisms. `complete` and `selected` use component IDs. */
export function deviceSVG(id, { open = false, complete = [], selected = null, locale = 'en', working = false } = {}) {
  const index = typeof id === 'string' && !/^\d+$/.test(id) ? definitions.findIndex(d => d[2] === id) : Number(id);
  const device = devices[index];
  if (!device) throw new RangeError(`Unknown Repair Shop device: ${id}`);
  const ns = `repair-device-${index}`;
  const done = new Set(Array.isArray(complete) ? complete.map(c => typeof c === 'object' ? c.id : c) : []);
  const selectedId = typeof selected === 'object' && selected !== null ? selected.id : selected;
  const parts = open ? device.components.map((component, i) => {
    const fixed = done.has(component.id) || done.has(i);
    const active = selectedId === component.id || selectedId === i;
    const stateColor = active ? '#f3d581' : fixed ? '#9dd6ae' : '#9caba1';
    const halo = active ? `<circle r="57" fill="#eed08416" stroke="${stateColor}" stroke-width="3" stroke-dasharray="7 5"/>` : '';
    const status = fixed ? circle(37,-37,11,'#386853','#b5e8b8',2)+path('M32-37l4 4 7-9','#d3f3c9',2) : circle(37,-37,5,'#ac7959',ink,2);
    return `<g data-component="${escapeXML(component.id)}" data-operation="${component.operation}" transform="translate(${component.x} ${component.y})"><title>${escapeXML(component.label[locale] || component.label.en)}</title>${halo}<g opacity="${fixed?1:.89}">${mechanism(definitions[index][3][i][6])}</g>${status}</g>`;
  }).join('') : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620" class="${working?'device-live':'device-rest'}" data-device="${index}" role="img" aria-label="${escapeXML(device.name[locale] || device.name.en)}${open?(locale==='tr'?' — açık mekanizmalar':' — exposed mechanisms'):''}"><title>${escapeXML(device.name[locale] || device.name.en)}</title><defs><linearGradient id="${ns}-wood" x2="0.2" y2="1"><stop stop-color="#a18155"/><stop offset=".5" stop-color="#6b5037"/><stop offset="1" stop-color="#493b2e"/></linearGradient><linearGradient id="${ns}-metal" x2=".8" y2="1"><stop stop-color="#d0c6a4"/><stop offset=".25" stop-color="#899c95"/><stop offset=".65" stop-color="#536d6c"/><stop offset="1" stop-color="#2a4349"/></linearGradient><radialGradient id="${ns}-glass"><stop stop-color="#9bc4c6" stop-opacity=".85"/><stop offset=".45" stop-color="#406974" stop-opacity=".65"/><stop offset="1" stop-color="#172f3b" stop-opacity=".95"/></radialGradient><linearGradient id="${ns}-horn" x2=".8" y2="1"><stop stop-color="#f0d796"/><stop offset=".45" stop-color="#b8924c"/><stop offset="1" stop-color="#67573b"/></linearGradient></defs><ellipse cx="450" cy="562" rx="320" ry="24" fill="#0b151b" opacity=".45"/>${casing(index,open,ns)}${parts}</svg>`;
}
