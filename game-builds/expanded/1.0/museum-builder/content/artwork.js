/** Original, deterministic fictional museum illustrations. No DOM or dependencies.
 * Items are illustrations of invented collection objects, never archaeological claims.
 * Each category has ten base silhouettes; seeded proportions, facets, engraving,
 * inclusions, appendages and patterns distinguish every individual specimen.
 */
const FORMS = [
  ['jaw','leaf','shell','vertebra','track','fish','fern','egg','wing','antler'],
  ['vessel','mask','seal','tablet','flute','brooch','lamp','weaving','bell','figurine'],
  ['cluster','geode','slab','rosette','prism','nodule','stalactite','dendrite','flake','cube'],
  ['astrolabe','telescope','gear','balance','compass','microscope','armillary','pump','abacus','chronometer'],
  ['frame','sculpture','mosaic','bowl','tapestry','relief','mobile','fan','miniature','print'],
  ['meteor','probe','glass','starmap','antenna','lander','capsule','gyro','comet','sample'],
];
const PALETTES = [
  ['#d6c49a','#8a7760','#f0e1b7'],['#c8946d','#775d56','#e4c18d'],
  ['#79b6b2','#476f8d','#c8e4cf'],['#c5a566','#526e73','#e6d49c'],
  ['#cc927f','#5c7b80','#e8c6a1'],['#9caccc','#4b647e','#cadcdb'],
];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const finite = (v, fallback=0) => Number.isFinite(Number(v)) ? Number(v) : fallback;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const f = v => Number(v.toFixed(2));
const path = (d,fill='none',stroke='none',w=1,extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect = (x,y,w,h,fill,r=0,extra='') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" ${extra}/>`;
const circ = (x,y,r,fill,extra='') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${extra}/>`;
const ellipse = (x,y,rx,ry,fill,extra='') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${extra}/>`;
const group = (body,t,extra='') => `<g transform="${t}" ${extra}>${body}</g>`;
function rng(seed) {
  let n = finite(seed,1) >>> 0;
  return () => { n = (Math.imul(n,1664525)+1013904223) >>> 0; return n/4294967296; };
}
function polygon(cx,cy,rx,ry,n,random,rough=.15,phase=0) {
  const points = Array.from({length:n},(_,i)=>{
    const a=i*Math.PI*2/n+phase, r=1+(random()-.5)*rough;
    return [f(cx+Math.cos(a)*rx*r),f(cy+Math.sin(a)*ry*r)];
  });
  return 'M'+points.map(p=>p.join(' ')).join('L')+'Z';
}
function ring(cx,cy,r,color,w=2) { return circ(cx,cy,r,'none',`stroke="${color}" stroke-width="${w}"`); }
function spokes(cx,cy,r,n,color,phase=0) {
  return Array.from({length:n},(_,i)=>{const a=phase+i*Math.PI*2/n;return path(`M${cx} ${cy}l${f(Math.cos(a)*r)} ${f(Math.sin(a)*r)}`, 'none',color,1.4);}).join('');
}
function engraving(kind,random,accent,count) {
  let out='';
  for(let i=0;i<count;i++) {
    const x=52+random()*96,y=43+random()*73,z=3+random()*6;
    if(kind==='wave') out+=path(`M${f(x-z)} ${f(y)}q${f(z/2)} ${f(-z)} ${f(z)} 0t${f(z)} 0`,'none',accent,1.5);
    else if(kind==='leaf') out+=path(`M${f(x)} ${f(y+z)}q${f(-z)} ${f(-z)} 0 ${f(-2*z)}q${f(z)} ${f(z)} 0 ${f(2*z)}m0 0v${f(-2*z)}`,'none',accent,1.3);
    else if(kind==='star') out+=path(`M${f(x-z)} ${f(y)}h${f(z*2)}m${f(-z)} ${f(-z)}v${f(z*2)}`,'none',accent,1.3);
    else if(kind==='chevron') out+=path(`M${f(x-z)} ${f(y-z/2)}l${f(z)} ${f(z)} ${f(z)} ${f(-z)}`,'none',accent,1.6);
    else if(kind==='spiral') out+=path(`M${f(x-z)} ${f(y)}q0 ${f(-z*2)} ${f(z*1.7)} ${f(-z)}t${f(-z*.8)} ${f(z*1.2)}q${f(-z*.5)} ${f(-z*.3)} 0 ${f(-z*.7)}`,'none',accent,1.2);
    else out+=circ(x,y,1.3+random()*1.5,accent);
  }
  return out;
}

function fossil(form,p) {
  const {R,base,edge,light,v}=p;let b='',d='';
  if(form==='jaw') {
    b=path(`M35 ${77+v}Q42 117 100 117Q151 117 167 76L153 64Q128 91 99 91Q67 92 52 61Z`,base,edge,2);
    for(let i=0;i<7+v%3;i++){const x=54+i*13,y=88+Math.sin(i*.5)*7;d+=path(`M${x} ${f(y)}l4 ${-17-R()*12} 7 20Z`,light,edge,1);}
    d+=path('M47 93Q100 128 157 88','none',light,2);
  } else if(form==='leaf') {
    b=path(polygon(100,82,69,49,9,R,.18),base,edge,2);
    d+=path(`M60 116Q85 83 134 43Q153 100 99 111Z`,light,edge,1.5)+path('M57 121 134 43','none',edge,2);
    for(let i=0;i<7;i++){const x=70+i*8,y=111-i*9;d+=path(`M${x} ${y}l${-12-i*.7} ${-8-R()*7}m${12+i*.7} ${8+R()*7}l${14+R()*8} 1`,'none',edge,1);}
  } else if(form==='shell') {
    b=path(`M42 113Q26 45 100 ${25+v}Q175 43 158 113L105 129Z`,base,edge,2);
    for(let i=0;i<13;i++){const a=Math.PI+(i/12)*Math.PI;d+=path(`M100 121Q${f(100+Math.cos(a)*43)} 83 ${f(100+Math.cos(a)*59)} ${f(85+Math.sin(a)*50)}`,'none',i%2?edge:light,1.8);}
    d+=path('M47 112Q99 128 155 112','none',light,3);
  } else if(form==='vertebra') {
    b=path(`M77 55 84 ${24+v}H111L119 55 151 63 166 81 151 97 122 94 117 122H82L77 95 48 100 30 84 45 65Z`,base,edge,2);
    d+=ellipse(99,79,23+v/4,21,edge)+ellipse(99,77,15+v/4,13,'#223b40')+path('M81 109h34M88 39h18','none',light,2);
  } else if(form==='track') {
    b=path(polygon(100,81,71,51,8,R,.2),base,edge,2);
    d+=ellipse(99,95,21,16,edge);
    for(let i=0;i<3+(v%2);i++){const x=69+i*22;d+=ellipse(x,64+Math.abs(i-1)*7,8,16,edge,`transform="rotate(${(i-1)*18} ${x} 64)"`);}
    d+=path('M46 112 58 118M144 48l9 7','none',light,2);
  } else if(form==='fish') {
    b=path(polygon(100,83,76,46,8,R,.12),base,edge,2);
    d+=path('M51 81Q89 49 139 80Q93 111 51 81L30 64V99Z',light,edge,1.5)+path('M54 81H136','none',edge,2);
    for(let i=0;i<8;i++)d+=path(`M${65+i*8} 81l-4 ${-13+Math.abs(i-3)*2}m4 ${13-Math.abs(i-3)*2}l-4 ${13-Math.abs(i-3)*2}`,'none',edge,1.3);
    d+=circ(127,77,3,edge)+path('M85 63 99 48 107 62M86 97 98 108 106 97',light,edge,1);
  } else if(form==='fern') {
    b=path(polygon(100,82,58,57,8,R,.18),base,edge,2);d+=path(`M75 127Q90 77 ${114+v} 35`,'none',edge,3);
    for(let i=0;i<8;i++){const x=81+i*4.5,y=115-i*10;d+=path(`M${f(x)} ${y}q-25-2-28-15 20-3 28 15q24-2 26-16-18-3-26 16Z`,light,edge,.7);}
  } else if(form==='egg') {
    b=path(`M62 111Q44 80 76 38Q101 10 127 39Q157 79 138 112Q106 145 62 111Z`,base,edge,2);
    d+=path(`M61 85 77 77 82 61 100 69 111 ${48+v} 126 58 139 54`,'none',edge,2);
    for(let i=0;i<19;i++)d+=circ(69+R()*63,52+R()*60,1+R()*2,light);
  } else if(form==='wing') {
    b=path(polygon(100,82,74,47,9,R,.2),base,edge,2);d+=path('M48 108 89 81 145 48','none',edge,3);
    for(let i=0;i<10;i++){const x=60+i*8,y=101-i*4.8;d+=path(`M${x} ${f(y)}q-12-18 1-32q12 13-1 32q12 12 25 2q-4-17-25-2Z`,light,edge,.8);}
  } else {
    b=path(polygon(100,84,72,50,7,R,.18),base,edge,2);
    d+=path('M97 125 100 80 78 59 67 29M100 81 122 58 134 27M79 61 48 60 32 40M122 60 151 63 171 44','none',light,8);
    d+=path('M99 121 101 80M78 59 66 30M123 59 134 28','none',edge,1.6);
  }
  return [b,d];
}

function culture(form,p) {
  const {R,base,edge,light,v}=p;let b='',d='';
  if(form==='vessel') {
    b=path(`M76 28H124L119 47Q155 66 ${143+v/3} 110Q139 130 100 130Q60 130 55 110Q44 66 81 47Z`,base,edge,2);
    d+=path('M76 28Q100 35 124 28M61 83H139M62 105H139','none',light,3)+path('M79 38H121','none',edge,3);
    d+=path('M58 61Q29 53 40 84L55 94M143 61Q172 53 161 84L146 94','none',base,9);
  } else if(form==='mask') {
    b=path(`M54 37Q100 ${13+v} 146 37L141 105 100 136 58 105Z`,base,edge,2);
    d+=path('M64 64 86 58 90 73 66 75M110 73 114 58 137 64 134 75',edge)+path('M99 64 91 94H109M84 111Q100 119 117 111','none',light,3);
    d+=path('M60 45 69 52M132 52 141 45M100 34V49','none',light,3);
  } else if(form==='seal') {
    b=path(polygon(100,90,49+v/4,38,8,R,.05),base,edge,3)+rect(82,30,36,40,base,8,`stroke="${edge}" stroke-width="2"`)+ellipse(100,30,21,10,light);
    d+=ellipse(100,89,34,25,'none',`stroke="${light}" stroke-width="2"`)+path('M80 95 96 76 119 96 99 108Z','none',light,2);
  } else if(form==='tablet') {
    b=path(`M48 28 145 31 156 119 131 132 44 125 39 65Z`,base,edge,2);
    for(let row=0;row<5;row++)for(let col=0;col<6;col++){const x=58+col*14,y=49+row*14;d+=path(`M${x} ${y}l${2+R()*6} -3m-3 3 3 ${3+R()*3}`,'none',edge,1.8);}
  } else if(form==='flute') {
    b=path('M42 112 131 27 147 42 59 127Z',base,edge,2)+ellipse(139,35,11,5,edge,'transform="rotate(44 139 35)"');
    for(let i=0;i<6;i++)d+=circ(65+i*12,103-i*11,3+R(),edge)+circ(65+i*12,102-i*11,1,light);
    d+=path('M48 111 59 120M119 41 133 54','none',light,3);
  } else if(form==='brooch') {
    b=path(polygon(100,80,55,48,6+v%3,R,.08,Math.PI/6),base,edge,2)+circ(100,80,21,light,`stroke="${edge}" stroke-width="3"`);
    d+=path('M53 118 146 44','none',light,4)+path('M55 117 51 125 64 123','none',edge,2);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;d+=circ(100+Math.cos(a)*39,80+Math.sin(a)*34,4,edge);}
  } else if(form==='lamp') {
    b=path(`M53 74Q44 105 80 118H128Q153 105 141 78L170 65 161 52 130 64Q88 43 53 74Z`,base,edge,2);
    d+=ellipse(96,80,28,12,edge)+ellipse(96,78,17,6,light)+path('M56 73Q27 60 31 91 38 110 55 96','none',base,9)+path('M159 58q17-15 10-25','none',light,3);
  } else if(form==='weaving') {
    b=path('M47 31 153 36 144 126 53 130Z',base,edge,2);
    for(let i=0;i<12;i++)d+=path(`M${54+i*8} 39l-3 84`,'none',i%2?light:edge,1.8);
    for(let i=0;i<10;i++)d+=path(`M53 ${44+i*8}h92`,'none',i%2?edge:light,1.5);
    for(let i=0;i<10;i++)d+=path(`M${56+i*9} 127v${5+R()*7}`,'none',light,1.5);
  } else if(form==='bell') {
    b=path(`M67 113 76 52Q79 ${25+v} 100 26Q121 25 125 52L134 113 148 122H53Z`,base,edge,2);
    d+=ellipse(100,123,47,9,edge)+ellipse(100,121,33,5,light)+circ(100,130,6,base)+ring(100,29,9,light,3)+path('M76 77H127M73 96H131','none',light,2);
  } else {
    b=path(`M81 127 86 83 64 87 57 69 80 63 85 55Q65 27 96 23Q128 21 114 54L120 64 143 68 138 87 118 82 125 127Z`,base,edge,2);
    d+=path('M93 38h15M91 57h18M99 77V119M86 122h-9M118 122h9','none',light,2);
  }
  return [b,d];
}

function mineral(form,p) {
  const {R,base,edge,light,v}=p;let b='',d='';
  if(form==='cluster') {
    for(let i=0;i<5;i++){const x=40+i*29,h=45+R()*56,w=13+R()*8;b+=path(`M${f(x-w)} 122V${f(122-h+19)}L${x} ${f(122-h)} ${f(x+w)} ${f(122-h+20)}V122Z`,base,edge,1.5);d+=path(`M${x} ${f(122-h)}V122M${f(x-w)} ${f(122-h+19)}l${f(w)} 12 ${f(w)} -11`,'none',light,1.3);}
  } else if(form==='geode') {
    b=path(polygon(100,81,67,53,10,R,.24),edge,light,1.5)+path(polygon(100,81,54,41,12,R,.18),base,light,1.5);
    d+=path(polygon(100,81,29,25,8,R,.3),'#263d50',light,2);
    for(let i=0;i<17;i++){const a=i*Math.PI*2/17,x=100+Math.cos(a)*42,y=81+Math.sin(a)*33;d+=path(`M${f(x)} ${f(y)}l${f(Math.cos(a+1)*11)} ${f(Math.sin(a+1)*11)} ${f(-Math.cos(a)*18)} ${f(-Math.sin(a)*15)}Z`,light,edge,.5);}
  } else if(form==='slab') {
    b=path(polygon(100,85,71,43,7,R,.18),base,edge,2);
    for(let i=0;i<8;i++){const y=53+i*9;d+=path(`M40 ${y}Q80 ${y-15+R()*16} 110 ${y+4}T159 ${y-4}`,'none',i%2?light:edge,2+R()*3);}
  } else if(form==='rosette') {
    for(let i=0;i<11;i++){const a=i*360/11;b+=group(ellipse(100,60,12+R()*5,33,base,`stroke="${edge}" stroke-width="1.5"`),`rotate(${f(a)} 100 83)`);}
    d+=circ(100,83,18,light,`stroke="${edge}" stroke-width="2"`)+ring(100,83,9,edge,1);
  } else if(form==='prism') {
    b=path(`M72 50 104 ${18+v/2} 139 49V115L105 138 72 114Z`,base,edge,2);
    d+=path('M104 19 105 78 139 49M72 50 105 78V138','none',light,2)+path('M77 58V107','none',light,4);
  } else if(form==='nodule') {
    b=path(polygon(100,84,67,48,12,R,.28),base,edge,2);
    for(let i=0;i<22;i++){const x=54+R()*93,y=49+R()*64;d+=ellipse(x,y,2+R()*8,2+R()*5,i%3?light:edge,`opacity="${f(.4+R()*.5)}"`);}
  } else if(form==='stalactite') {
    b=path('M38 28H163L145 51 134 120 122 139 109 83 101 124 92 130 80 64 68 113 56 119 45 51Z',base,edge,2);
    d+=path('M48 40 61 97M80 43 91 105M117 43 126 114M144 40 135 91','none',light,2);
  } else if(form==='dendrite') {
    b=path(polygon(100,81,71,52,8,R,.15),base,edge,2);
    d+=path('M93 123 104 39M100 75 72 55 58 32M101 87 130 65 145 38M97 106 66 91 41 93M102 63 123 51 125 33','none',edge,3);
    for(let i=0;i<12;i++){const x=48+R()*102,y=40+R()*74;d+=path(`M${f(x)} ${f(y)}l-7-9m7 9 9-7`,'none',edge,1.2);}
  } else if(form==='flake') {
    for(let i=0;i<6;i++)b+=path(polygon(100+(i-3)*3,82-i*3,64-i*3,39,6,R,.12,.13),base,edge,1.2);
    d+=path('M54 72 102 47 149 74 101 103Z','none',light,2)+path('M102 47V103','none',light,1);
  } else {
    b=path(`M45 53 101 ${22+v/3} 157 53V113L101 141 45 113Z`,base,edge,2);
    d+=path('M45 53 101 82 157 53M101 82V141','none',light,2);
    for(let i=0;i<4;i++)d+=path(`M${54+i*10} ${65+i*5}v36M${111+i*10} ${89-i*5}v28`,'none',light,.8);
  }
  return [b,d];
}

function science(form,p) {
  const {R,base,edge,light,v}=p;let b='',d='';
  if(form==='astrolabe') {
    b=circ(100,84,48,base,`stroke="${edge}" stroke-width="3"`)+ring(100,30,10,base,4);
    d+=ring(100,84,39,light,1.5)+ring(100,84,24,edge,1.5)+spokes(100,84,37,12,edge,v*.1)+path('M63 115 139 51','none',light,5)+circ(100,84,6,edge);
  } else if(form==='telescope') {
    b=path('M43 62 139 27 151 60 55 95Z',base,edge,2)+ellipse(145,44,9,18,edge,'transform="rotate(-20 145 44)"');
    d+=path('M93 83V116M92 115 60 137M93 115 124 137M81 51 93 81M126 34 137 63','none',light,4)+ellipse(145,44,5,12,'#456877','transform="rotate(-20 145 44)"');
  } else if(form==='gear') {
    const n=10+v%5,pts=[];for(let i=0;i<n*4;i++){const a=i*Math.PI*2/(n*4),r=i%4<2?51:43;pts.push([f(100+Math.cos(a)*r),f(80+Math.sin(a)*r)]);}
    b=path('M'+pts.map(x=>x.join(' ')).join('L')+'Z',base,edge,2);d+=ring(100,80,31,light,3)+ring(100,80,13,edge,5)+spokes(100,80,31,5,edge,v*.15);
  } else if(form==='balance') {
    b=path('M91 131V47H109V131Z',base,edge,2)+rect(67,128,67,10,base,3)+circ(100,43,9,base);
    d+=path(`M39 ${55+v/3} 161 ${49-v/3}`,'none',light,5)+path('M45 57 27 103H65L45 57M153 53 134 99H173L153 53','none',light,2)+path('M25 104Q46 128 66 104M133 100Q154 123 174 100',base,edge,2);
  } else if(form==='compass') {
    b=circ(100,82,51,base,`stroke="${edge}" stroke-width="3"`)+circ(100,82,41,'#294c56');
    d+=ring(100,82,36,light,1)+spokes(100,82,33,16,edge)+group(path('M100 47 110 82 100 116 89 82Z',light,edge,1),`rotate(${v*5} 100 82)`)+circ(100,82,5,base)+ring(100,24,8,base,3);
  } else if(form==='microscope') {
    b=path('M65 125H143L150 137H48Z',base,edge,2)+path('M117 128Q158 90 121 57L111 70Q136 98 106 125Z',base,edge,2)+path('M80 35 102 24 124 69 102 80Z',base,edge,2);
    d+=path('M103 78 107 88M72 105H128M84 110V128','none',light,5)+circ(122,85,9,light,`stroke="${edge}" stroke-width="2"`)+path('M78 32 99 22','none',light,6);
  } else if(form==='armillary') {
    b=rect(75,132,50,8,base,4)+path('M100 133V108','none',base,8);
    d+=ring(100,76,43,light,3)+ellipse(100,76,43,17,'none',`stroke="${base}" stroke-width="4" transform="rotate(${23+v} 100 76)"`)+ellipse(100,76,17,43,'none',`stroke="${base}" stroke-width="4" transform="rotate(-24 100 76)"`)+circ(100,76,10,light)+path('M100 27V125','none',edge,2);
  } else if(form==='pump') {
    b=rect(60,64,56,62,base,7,`stroke="${edge}" stroke-width="2"`)+path('M115 77H141V99H155V66H115Z',base,edge,2);
    d+=path('M86 65V31M61 31H133M49 130H135','none',light,7)+rect(70,76,35,39,edge,3)+path('M77 103V88H99','none',light,2);
  } else if(form==='abacus') {
    b=rect(40,32,120,101,base,7,`stroke="${edge}" stroke-width="2"`)+rect(49,42,102,80,edge,2);
    for(let row=0;row<5;row++){const y=51+row*15;d+=path(`M54 ${y}H146`,'none',light,1.4);for(let col=0;col<5;col++)d+=ellipse(62+col*16+((col+row)%3?0:5),y,5,7,base);}
  } else {
    b=rect(51,33,98,106,base,13,`stroke="${edge}" stroke-width="2"`)+ring(100,26,9,base,4)+circ(100,83,38,light);
    d+=ring(100,83,31,edge,1)+spokes(100,83,28,12,edge)+path(`M100 59V83L${121-v/2} ${94+v/2}`,'none',edge,3)+circ(100,83,4,base)+rect(86,117,27,6,edge,2);
  }
  return [b,d];
}

function art(form,p) {
  const {R,base,edge,light,v}=p;let b='',d='';
  if(form==='frame'||form==='miniature'||form==='print') {
    const w=form==='miniature'?46:63,h=form==='print'?46:53;
    b=rect(100-w,80-h,w*2,h*2,base,form==='miniature'?16:3,`stroke="${edge}" stroke-width="2"`)+rect(107-w,87-h,w*2-14,h*2-14,edge,3);
    d+=circ(120,60,12+v/4,light)+path(`M${109-w} ${72+h} ${76-v/2} 75 104 103 126 85 ${91+w} ${72+h}Z`,base,light,1);
    if(form==='print')for(let i=0;i<8;i++)d+=path(`M${49+i*12} 116l22-55`,'none',light,.6);
    else d+=path(`M${104-w} ${85-h}h${w*2-8}v${h*2-10}`,'none',light,1.3);
  } else if(form==='sculpture') {
    b=path(`M68 131 83 91Q61 75 76 58Q61 27 97 25Q131 25 116 58Q143 72 118 91L134 131Z`,base,edge,2)+rect(61,131,80,9,base,2);
    d+=path(`M90 34Q80 48 94 58L88 87 109 109 105 128M112 35l-8 15`,'none',light,2);
  } else if(form==='mosaic') {
    b=path(polygon(100,82,69,53,7,R,.13),edge,light,1.2);
    for(let row=0;row<8;row++)for(let col=0;col<10;col++){const x=43+col*12,y=37+row*12;const color=(row+col+v)%4===0?light:(row*col+v)%3===0?base:'#577f82';d+=rect(x+R()*1.7,y+R()*1.7,10+R(),10+R(),color,.5);}
  } else if(form==='bowl') {
    b=path('M36 63Q47 127 100 133Q155 126 165 63Z',base,edge,2)+ellipse(100,63,65,20,light,`stroke="${edge}" stroke-width="2"`)+ellipse(100,63,52,13,edge);
    d+=path('M51 88Q100 116 151 88M65 113Q100 129 135 113','none',light,2.5);
  } else if(form==='tapestry') {
    b=path('M43 29H157L150 127 50 127Z',base,edge,2)+path('M36 27H165','none',light,5);
    d+=path('M100 44 133 80 100 117 66 80Z',edge,light,2)+path('M100 58 120 80 100 103 80 80Z',base,light,1);
    for(let i=0;i<12;i++)d+=path(`M${51+i*9} 127v${5+R()*9}`,'none',light,1.4);
  } else if(form==='relief') {
    b=path('M43 132V62Q43 23 100 23Q157 23 157 62V132Z',base,edge,2);
    d+=path('M58 119V66Q58 40 100 40Q142 40 142 66V119Z','none',light,3)+circ(100,68,14,light)+path('M99 83 79 116H124L104 83M83 98 67 84M119 97 134 82','none',light,7);
  } else if(form==='mobile') {
    b=path(`M99 24V42M45 ${56+v/4} 150 ${48-v/4}`,'none',base,5);
    for(let i=0;i<4;i++){const x=51+i*31,y=52-i*2,h=30+R()*31;d+=path(`M${x} ${y}v${f(h)}`,'none',light,1.5);d+=path(polygon(x,y+h+12,12,17,3+i%3,R,.08),i%2?base:light,edge,1);}
  } else {
    b=path('M30 64Q100-10 170 64L106 133H94Z',base,edge,2);
    for(let i=0;i<10;i++){const a=Math.PI+Math.PI*i/9;d+=path(`M100 130 ${f(100+Math.cos(a)*68)} ${f(78+Math.sin(a)*45)}`,'none',light,1.4);}
    d+=path('M96 128v13h10v-13','none',edge,3)+path('M48 65Q100 27 152 65','none',light,3);
  }
  return [b,d];
}

function space(form,p) {
  const {R,base,edge,light,v}=p;let b='',d='';
  if(form==='meteor'||form==='glass') {
    b=path(polygon(100,83,65,51,form==='glass'?7:12,R,.32),base,edge,2);
    if(form==='meteor')for(let i=0;i<15;i++){const x=55+R()*90,y=48+R()*67,r=3+R()*8;d+=ellipse(x,y,r,r*.7,edge)+path(`M${f(x-r)} ${f(y)}q${f(r)} ${f(-r)} ${f(r*2)} 0`,'none',light,1);}
    else {d+=path('M47 65 92 48 134 99 74 121 47 65 151 47 134 99 164 111','none',light,1.5);for(let i=0;i<5;i++)d+=path(`M${62+i*19} 70l${12+v/3} 33`,'none',edge,1);}
  } else if(form==='probe') {
    b=path('M80 59 101 47 122 59V94L102 107 80 94Z',base,edge,2)+rect(29,61,49,34,edge,2)+rect(125,61,49,34,edge,2);
    for(let i=0;i<4;i++)d+=path(`M${35+i*11} 65v26M${131+i*11} 65v26`,'none',light,1);
    d+=path('M32 78H75M128 78H171M102 48V30M88 28Q101 42 115 28M101 107V129','none',light,2)+circ(102,81,10,light,`stroke="${edge}" stroke-width="2"`);
  } else if(form==='starmap') {
    b=path('M41 32 156 30 163 129 37 133Z',base,edge,2)+rect(47,40,105,82,'#293e56',1);
    const pts=Array.from({length:7},()=>[56+R()*85,51+R()*60]);d+=path('M'+pts.map(x=>x.map(f).join(' ')).join('L'),'none',light,1.2);for(const [x,y] of pts)d+=circ(x,y,2+R()*2,light);
    d+=path('M100 43V120M49 81H150','none',base,.5);
  } else if(form==='antenna') {
    b=path('M47 46Q100 24 153 46Q129 109 100 109Q70 109 47 46Z',base,edge,2)+path('M100 109V133M70 135H130','none',base,8);
    d+=path('M51 46Q100 68 149 46M100 53V103M61 53 100 102 140 53M100 65V28','none',light,2)+circ(100,26,5,light);
  } else if(form==='lander') {
    b=path('M72 50 100 32 129 50 137 95H64Z',base,edge,2)+path('M68 94 46 130M132 94 155 130','none',base,6);
    d+=path('M34 132H59M142 132H169M88 96V128M110 97V128','none',light,3)+rect(84,55,31,23,edge,3)+path('M100 35V19M100 20l16-7','none',light,2)+ellipse(100,105,19,7,edge);
  } else if(form==='capsule') {
    b=path(`M63 111 75 57 100 ${21+v/3} 128 57 140 111 126 132H77Z`,base,edge,2);
    d+=path('M76 57H128M65 109H138M77 125H127','none',light,2)+circ(101,78,15,edge,`stroke="${light}" stroke-width="3"`)+path('M101 67V88M91 78H111','none',base,1);
  } else if(form==='gyro') {
    b=rect(67,129,66,9,base,4)+path('M100 128V110','none',base,5);
    d+=ring(100,78,44,base,4)+ellipse(100,78,44,19,'none',`stroke="${light}" stroke-width="3" transform="rotate(${24+v} 100 78)"`)+ellipse(100,78,19,43,'none',`stroke="${base}" stroke-width="4" transform="rotate(-30 100 78)"`)+path('M66 104 134 52','none',edge,4)+ellipse(100,78,18,12,light);
  } else if(form==='comet') {
    b=path('M54 121Q50 83 144 28L131 61 171 49 149 80 174 86 102 127Z',base,edge,2);
    d+=path('M69 114 138 45M81 118 150 67M91 122 154 88','none',light,2)+ellipse(80,111,25,19,edge)+ellipse(76,107,14,10,light);
  } else {
    b=rect(59,43,82,87,base,10,`stroke="${edge}" stroke-width="2"`)+rect(65,30,70,19,edge,4)+rect(69,55,62,58,'#355967',5);
    d+=path(polygon(100,94,22,17,7,R,.3),light,edge,1.5)+path('M77 61V94M65 38H133M72 121H128','none',light,2)+rect(83,133,35,6,edge,2);
  }
  return [b,d];
}

/** Return a self-contained SVG. damage is a 0..1 fraction, not a condition percent. */
export function artifactSVG(item, {damage=0,highlight=false,locale='en'}={}) {
  const c=clamp(Math.trunc(finite(item?.c)),0,5), id=Math.trunc(finite(item?.id));
  const k=Math.max(0,Math.trunc(finite(item?.k,Math.floor(id/6))));
  const seed=(finite(item?.visual?.seed,id*7919+12347)>>>0),R=rng(seed);
  const palette=(Array.isArray(item?.visual?.palette)?item.visual.palette:PALETTES[c]).map((x,i)=>/^#[\da-f]{6}$/i.test(x)?x:PALETTES[c][i%3]);
  const [tone,edge,light]=[palette[0]||PALETTES[c][0],palette[1]||PALETTES[c][1],palette[2]||PALETTES[c][2]];
  const key=`ma${Math.abs(id)}x${seed}`,base=`url(#${key}body)`;
  const form=FORMS[c].includes(item?.form)?item.form:FORMS[c][k%10];
  const v=3+Math.floor(R()*15),p={R,base,edge,light,v};
  const [body,detail]=[fossil,culture,mineral,science,art,space][c](form,p);
  // Impressions, veins, mosaic tiles and glass facets stop at their physical edge.
  const clipDetail=(c===0&&['leaf','fern','wing'].includes(form))||(c===2&&form==='slab')||(c===4&&['mosaic','print'].includes(form))||(c===5&&form==='glass');
  const visibleDetail=clipDetail?`<g clip-path="url(#${key}clip)">${detail}</g>`:detail;
  const motif=['wave','leaf','star','chevron','spiral','dots'].includes(item?.motif)?item.motif:'dots';
  const count=clamp(Math.trunc(finite(item?.visual?.marks,7)),3,18);
  const pattern=engraving(motif,R,light,count);
  const sx=clamp(finite(item?.visual?.width,1),.8,1.12),sy=clamp(finite(item?.visual?.height,1),.8,1.06);
  const tilt=clamp(finite(item?.visual?.tilt,0),-9,9);
  const transform=`translate(100 81) rotate(${tilt}) scale(${sx} ${sy}) translate(-100 -81)`;
  const dmg=clamp(finite(damage),0,1);let wear='';
  if(dmg>0) {
    const W=rng(seed^0x6ac3f12b);
    for(let i=0;i<Math.ceil(dmg*6);i++) {
      const x=47+W()*106,y=35+W()*83;
      wear+=path(`M${f(x)} ${f(y)}l${f(7+W()*11)} ${f(5+W()*10)} -5 10 11 9 -2 10`,'none','#3c3835',.9+dmg*1.2,`opacity="${f(.3+dmg*.5)}"`);
    }
    for(let i=0;i<Math.ceil(dmg*20);i++)wear+=ellipse(38+W()*124,32+W()*101,2+W()*8,1+W()*5,'#8d7757',`opacity="${f(.15+dmg*.3)}"`);
  }
  const title=item?.name?.[locale]||item?.name?.en||(locale==='tr'?'Kurmaca müze eseri':'Fictional museum artifact');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" width="200" height="160" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><defs><linearGradient id="${key}body" x2="75%" y2="100%"><stop stop-color="${light}"/><stop offset=".33" stop-color="${tone}"/><stop offset="1" stop-color="${edge}"/></linearGradient><clipPath id="${key}clip">${body}</clipPath></defs>${highlight?ellipse(100,87,81,61,light,'opacity=".12"'):''}${ellipse(100,145,53*sx,5,'#071719','opacity=".24"')}<g transform="${transform}">${body}${visibleDetail}<g clip-path="url(#${key}clip)" opacity=".36">${pattern}</g><g clip-path="url(#${key}clip)">${wear}</g></g></svg>`;
}

export const artifactForms = FORMS.map(forms => [...forms]);
