/* Люди из радиоприёмника. Реквизит лепится вместе с телом, крупные
   детали сидят на костях головы и туловища. Координаты в рост человека. */
(function () {
  'use strict';
  const LC = window.LC, S = LC.S, PI = Math.PI;
  const ink = '#292737', paper = '#fff0cc', ivory = '#fff6e2', brass = '#efb543',
    rust = '#ad542c', blue = '#254867', red = '#d73837', sea = '#31a69c';

  function clay(sc, B, parent) {
    function put(shape, color, at, scale, rot, bone = parent, gloss = .2) {
      sc.add(shape, { at, scale: scale || 1, rot: rot || [0, 0, 0], color, bone: B(bone), gloss, lump: .003 });
    }
    const ball = (c, a, scale, bone, rot) => put(S.ball(13, 9), c, a, scale, rot, bone, .42);
    const box = (c, a, w, h, d, r, rot, bone) => put(S.box(w, h, d, r, 2), c, a, 1, rot, bone);
    const line = (c, path, r, bone) => put(S.tube(path, r, { radial: 7, segs: Math.max(4, path.length * 2), cap: .75 }), c, [0, 0, 0], 1, null, bone);
    const ring = (c, a, R, r, bone, tilt = PI / 2) => put(S.torus(R, r, 21, 7), c, a, 1, [tilt, 0, 0], bone, .55);
    const eye = (x, y, z, k = 1, bone = parent) => {
      ball(ivory, [x, y, z], [.112*k, .101*k, .052*k], bone);
      ball(ink, [x, y, z + .045*k], [.053*k, .069*k, .027*k], bone);
      ball('#ffffff', [x - .018*k, y + .032*k, z + .067*k], .016*k, bone);
    };
    return { put, ball, box, line, ring, eye };
  }
  function satchel(sc, m, B, tickets) {
    const { box, ball, line, ring } = clay(sc, B, 'chest');
    const y = m.chest - .17, z = m.front(y) + .065;
    line('#683625', [[.17,m.sh,.03],[.12,m.chest+.05,m.front(m.chest,.1)+.01],[-.08,y+.03,z]], .038);
    box(tickets ? '#82452b' : blue, [-.071,y,z], .46,.32,.16,.05);
    box(tickets ? '#b96733' : '#3d77a2', [-.071,y+.047,z+.063], .477,.22,.07,.03);
    if (tickets) {
      for (let i = 0; i < 3; i++) {
        const x = -.21 + .13*i;
        ring([red,sea,brass][i], [x,y+.065,z+.104], .048,.024);
        box(paper, [x,y-.08,z+.116], .094,.19+i*.038,.015,.006, [0,0,.03*i]);
        for (let j = 0; j < 3; j++) box(rust, [x,y-.045-j*.043,z+.128], .064,.014,.01,.004);
      }
    } else {
      box(paper, [-.08,y+.041,z+.102], .278,.157,.021,.01);
      line(blue, [[-.21,y+.11,z+.114],[-.08,y+.01,z+.116],[.046,y+.11,z+.114]], .01);
      ball(red, [-.08,y+.01,z+.128], [.031,.031,.013]);
      for (const x of [-.26,.12]) ball(brass, [x,y+.012,z+.103], .021);
    }
  }
  function camera(sc, m, B) {
    const { line, box, ball, ring } = clay(sc, B, 'chest');
    const y = m.chest - .08, z = m.front(y) + .065;
    for (const x of [-.16,.16]) line('#693b29', [[x,m.sh+.044,.026],[x*1.1,y+.14,z-.1],[x,y,z]], .024);
    box('#292939', [0,y,z], .51,.27,.189,.04);
    box('#b7c5c6', [0,y+.105,z], .514,.078,.203,.02);
    ball(red, [.172,y+.16,z], [.042,.022,.042]);
    box(ink, [-.132,y+.205,z], .208,.145,.12,.021);
    box(paper, [-.132,y+.205,z+.064], .18,.109,.04,.019);
    ring(ink, [0,y,z+.13], .103,.047);
    ring('#c4bcb6', [0,y,z+.173], .104,.021);
    ball('#29445d', [0,y,z+.174], [.09,.09,.04]);
    ball('#97e2e8', [-.031,y+.025,z+.21], [.024,.028,.01]);
  }
  function loaf(sc, m, B) {
    const { ball, line } = clay(sc, B, 'chest');
    m.top = m.headY + .69*m.hs;
    const y = m.chest - .12, z = m.front(y)+.059;
    ball('#c47024', [0,y,z], [.32,.124,.082], 'chest', [0,0,.17]);
    for (let j = -1; j <= 1; j++) {
      const x = .134*j;
      line('#ffd980', [[x-.027,y+.022*j-.055,z+.071],[x,y+.022*j,z+.078],[x+.038,y+.022*j+.072,z+.056]], .022);
    }
  }
  function television(sc, m, B) {
    const { box, ball, line, eye } = clay(sc, B, 'head'), y = m.headY;
    box('#844831', [0,y,0], .84,.627,.49,.092);
    box(ink, [0,y,.199], .799,.551,.15,.067);
    box('#99cdc1', [-.063,y,.254], .585,.465,.092,.046);
    for (let i = 0; i < 6; i++) box([paper,brass,sea,'#5b8399',red,'#865180'][i], [-.288+.09*i,y,.299], .091,.378,.02,.008);
    eye(-.068,y,.316,1.43,'lens');
    for (const k of [-1,1]) {
      const x = k*.208;
      line(ink, [[0,y+.3,0],[x,y+.46,0],[x*1.4,y+.52,0]], .019);
      ball(brass, [x*1.4,y+.52,0], .04);
      ball(brass, [.309,y+.126*k,.278], [.059,.059,.03]);
    }
    for (let i = -1; i <= 1; i++) box('#9e7874', [.309,y+i*.036,.28], .106,.016,.027,.007);
    m.top = y + .5;
  }
  function clock(sc, m, B) {
    const { ball, ring, line, box, eye } = clay(sc, B, 'head'), y = m.headY;
    ball('#268579', [0,y,0], [.384,.385,.235]);
    ball(paper, [0,y,.16], [.341,.34,.094]);
    ring(brass, [0,y,.184], .314,.033);
    for (let i = 0; i < 12; i++) {
      const a = i * PI / 6;
      box(ink,[.268*Math.sin(a),y+.268*Math.cos(a),.219], .023,.055,.024,.01,[0,0,-a]);
    }
    for (const s of [-1,1]) {
      line(ink, [[s*.15,y+.17,0],[s*.28,y+.4,0]], .032);
      ball(red, [s*.265,y+.339,0], [.158,.086,.129], 'head', [0,0,-s*.59]);
      ball(brass, [s*.316,y+.4,0], .034);
      eye(.115*s,y-.083,.24,.68);
    }
    line(red, [[0,y-.045,.268],[0,y+.266,.268]], .014,'minute');
    line(ink, [[0,y,.27],[-.136,y+.076,.27]], .025,'hour');
    ball(brass, [0,y,.29], .037);
    m.top = y + .445;
  }
  function helmet(sc, m, B) {
    const { ball, ring, line, eye } = clay(sc, B, 'head'), y = m.headY;
    ball('#b8622d', [0,y,0], [.377,.391,.377]);
    ring(brass, [0,y-.235,0], .332,.064,'head',0);
    ring('#73412f', [0,y,.277], .251,.048);
    ball('#203341', [0,y,.286], [.235,.235,.11]);
    ring(brass, [0,y,.319], .23,.033);
    for (let i = 0; i < 10; i++) {
      const a = PI*i/5;
      ball(ink, [.238*Math.sin(a),y+.238*Math.cos(a),.346], .013);
    }
    eye(-.052,y+.024,.391,.99,'lens'); eye(.109,y-.055,.371,.48,'lens');
    for (const s of [-1,1]) ball(brass, [s*.374,y,0], [.063,.113,.11]);
    line('#433339', [[-.37,y,-.02],[-.51,y+.053,-.08],[-.53,y-.25,-.2],[-.28,y-.37,-.31],[0,y-.4,-.33]], .044);
  }
  function tub(sc, m, B) {
    const { put, ball, box, line, ring } = clay(sc, B, 'hips');
    m.top = m.headY + .55*m.hs;
    const y = m.hip, water = '#6fcdd6';
    put(S.lathe([[0,-.165],[.38,-.16],[.475,-.105],[.57,.14],[.552,.172],[.46,.13],[0,.1]],26),
      ivory,[0,y,0],[1.44,1,.97]);
    put(S.torus(.543,.05,30,7), '#bcdbe6',[0,y+.147,0],[1.46,1,.98]);
    ball(water, [0,y+.127,0],[.733,.05,.472]);
    for (const sx of [-1,1]) {
      for (const sz of [-1,1]) {
        ball(brass, [.424*sx,y-.185,.231*sz], [.068,.098,.075]);
        ball(brass, [.433*sx,y-.244,.241*sz], [.081,.051,.081]);
      }
      for (let i=0;i<5;i++) {
        const a = i*.38;
        ball(i%2 ? '#c1f3eb' : ivory, [.59*sx*Math.cos(a),y+.166+.032*(i%2),.438*Math.sin(a)], .063+.023*(i%3));
      }
    }
    line(brass, [[-.68,y+.134,0],[-.7,y+.339,0],[-.59,y+.37,0],[-.58,y+.29,0]], .042);
    ball(red, [-.7,y+.376,0], [.063,.03,.063]);
    const d = [.502,y+.285,.329];
    ball('#ffd234', d, [.15,.096,.105]);
    ball('#ffe146', [d[0]-.054,d[1]+.11,d[2]], .091);
    ball('#f46326', [d[0]-.138,d[1]+.093,d[2]+.025], [.063,.026,.057]);
    ball(ink, [d[0]-.082,d[1]+.127,d[2]+.087], .018);
    ring(brass, [0,y-.006,.506], .049,.015);
    for (let i=0;i<3;i++) {
      const x = .044+.074*i, z = m.front(m.chest,x);
      box([sea,red,ivory][i], [x,m.chest,z+.026], .055,.128,.03,.01,null,'chest');
      ball(brass, [x,m.chest-.065,z+.051], [.042,.042,.016],'chest');
    }
  }
  function lights(sc, m, B) {
    const { box, ball, ring } = clay(sc, B, 'head'), y = m.headY;
    box('#283742',[0,y,0],.49,.918,.395,.092);
    for (let i = 0; i < 3; i++) {
      const l = y+.284*(1-i);
      ring(ink, [0,l,.199], .134,.031);
      ball('#161d27', [0,l,.182], [.137,.137,.041]);
      ball(['#ff3334','#ffc02b','#37e099'][i], [0,l,.195], [.126,.126,.063], 'light'+i);
      ball(ivory, [-.042,l+.046,.241], .024, 'light'+i);
      box('#434556', [0,l+.133,.214], .335,.048,.193,.022,[.24,0,0]);
    }
    m.top = y + .47;
  }
  function lunar(sc, m, B) {
    const { put, line, ball, eye } = clay(sc, B, 'head'), y = m.headY;
    // Убывающий месяц, вылепленный из одной заострённой колбаски.
    const path = [], radii = [];
    for (let i = 0; i <= 20; i++) {
      const a = -2.04 + 4.08*i/20;
      path.push([.073-.268*Math.cos(a)+.11*Math.abs(Math.sin(a)), y+.363*Math.sin(a), 0]);
      radii.push(.014 + .199*Math.pow(Math.sin(PI*i/20),.85));
    }
    put(S.tube(path,radii,{radial:14,segs:23}), '#ffdb72',[0,0,0]);
    eye(-.162,y+.042,.197,.96,'lens');
    line('#854842', [[-.247,y-.099,.167],[-.165,y-.133,.184],[-.108,y-.112,.181]], .015);
    ball('#de9142',[-.27,y+.137,.133],.041);
    line(brass, [[.29,y+.334,0],[.29,y+.11,0]], .009);
    put(S.puff(S.star(5,.105,.05),.047),ivory,[.29,y+.036,0]);
    for (const s of [-1,1]) put(S.puff(S.star(5,.057,.024),.023), paper,
      [.111*s,m.chest+.04*s,m.front(m.chest+.04*s,.111)+.009],1,null,'chest');
    m.top = y+.425;
  }
  function calendar(sc, m, B) {
    const { box, line, ring, eye } = clay(sc, B, 'head'), y = m.headY;
    box('#76353e',[0,y,-.028],.722,.806,.297,.069);
    for (let i = 0; i < 4; i++) {
      box(i%2 ? paper : '#d7b87e',[0,y+.011*i,.114+.031*i],.684,.78,.054,.024,[0,0,i%2 ? -.031 : .018]);
    }
    box(red,[0,y+.318,.212],.709,.176,.093,.027);
    for (const k of [-1,1]) ring('#414654',[k*.19,y+.372,.22], .071,.023);
    line(red,[[-.162,y+.094,.251],[-.098,y+.177,.251],[.076,y+.18,.251],[.152,y+.08,.251],[.081,y-.034,.251],[-.143,y-.214,.251],[.169,y-.214,.251]],.044);
    eye(.105,y-.055,.273,.82,'lens');
    for (let i = 0; i < 7; i++) box(i === 1 ? red : ink, [-.206+.068*i,y-.297,.241], .041,.022,.013,.005);
    m.top = y+.464;
  }
  // Точка хвата для голов, которые не носят шапок.
  function grip(h, color) {
    return (m) => {
      const y = m.headY + h;
      return { bone:'head', look:{ color, gloss:.35 },
        path:(r) => [[y-.073,0,.118,.074],[y+.044,0,.081,.05],[y+.12,0,1.21*r,r]],
        tip:[0,y+.208,0] };
    };
  }
  function eyeRig(d, m) { d.lens = ['head',[0,m.headY,0]]; }
  function glance(b, t, p) {
    const v = b.lens;
    v.position.x = v.userData.rest.x + .028 * Math.sin(t*1.56);
    v.scale.y = Math.sin(t*2.7 + p.ph) > .986 ? .1 : p.scare ? 1.16 : .96;
  }
  LC.locals = (mk) => ({
    baker: {
      zone:0, rar:0, price:12, kg:[66,128], pull:.75, bait:['cookie','noodle'], size:.6, swim:'walk', tilt:0, v:.56,
      look:r => mk(r, { hair:'sides', hat:'chef', top:'#ae5035', bottom:'#344763', mustache:1.28, nose:'big', smile:.66, fat:1.25, blush:1.12, shoe:'slipper', acc:[['apron',{}]], extra:loaf })
    },
    post: {
      zone:0, rar:0, price:11, kg:[46,72], pull:.72, bait:['sale','stamp'], size:.555, swim:'crawl', tilt:1, v:1.45,
      look:r => mk(r, { hair:'bob', hat:'cap', hatC:blue, hatC2:brass, top:'#568abd', collar:1, bottom:blue, lash:1, lipC:'#b7323a', leg:1.06, shoe:'boot', acc:[['skirt',{c:blue,hem:.37,flare:1.24}]], extra:(s,m,b)=>satchel(s,m,b,false) })
    },
    lifeguard: {
      zone:0, rar:1, price:22, kg:[68,113], pull:1.02, bait:['noodle','phone'], size:.61, swim:'frog', tilt:1, v:1.2,
      look:r => mk(r, { hair:'curly', hairC:'#ac5c2c', hat:'headband', hatC:red, top:brass, sleeve:0, bottom:red, pants:.38, shoe:'sandal', fat:1.08, wide:1.35, shades:1, glasses:1.08, mustache:1, acc:[['ring',{c:red,c2:ivory}],['tag',{c:red}]] })
    },
    ticket: {
      zone:1, rar:0, price:30, kg:[54,104], pull:1.04, bait:['money','sale'], size:.61, swim:'walk', tilt:0, v:.74,
      look:r => mk(r, { hair:'perm', hairC:'#974424', glasses:1.03, lash:1, lipC:'#ad2935', top:'#a33236', bottom:'#5b2435', collar:paper, smile:-.7, brow:1.4, shoe:'boot', acc:[['skirt',{c:'#792939',hem:.28,flare:1.2}]], extra:(s,m,b)=>satchel(s,m,b,true) })
    },
    photographer: {
      zone:1, rar:1, price:45, kg:[51,86], pull:.85, bait:['mirror','phone'], size:.6, swim:'belly', tilt:-1, v:.64,
      look:r => mk(r, { hair:'curly', hairC:ink, glasses:1.27, glassC:ink, beard:1, top:'#b49054', bottom:'#445948', shoe:'boot', leg:1.12, fat:.85, extra:camera })
    },
    tv: {
      zone:2, rar:2, price:167, kg:[43,124], pull:1.1, bait:['phone','coffee'], size:.64, swim:'sitfloat', tilt:0, v:.7, odd:true,
      look:r => mk(r, { head:0, top:'#efe4cf', collar:1, bottom:'#352939', shoe:'polish', acc:[['coat',{c:'#64364f',hem:.53}],['tie',{c:'#ec5346'}]], extra:television }),
      scruff:grip(.33,'#683729'), rig:eyeRig, after:glance
    },
    alarm: {
      zone:3, rar:2, price:415, kg:[19,57], pull:1.08, bait:['coffee','hope'], size:.58, swim:'jelly', tilt:0, v:.58, odd:true,
      look:r => mk(r, { head:0, top:sea, bottom:'#286f73', shoe:'slipper', shoeC:red, acc:[['buttons',{}]], extra:clock }),
      scruff:grip(.368,brass),
      rig(d,m) {
        d.hour = ['head',[0,m.headY,.268]];
        d.minute = ['head',[0,m.headY,.27]];
      },
      after(b,t,p) {
        b.minute.rotation.z = -Math.floor(t*(p.scare ? 24 : 4))*PI/12;
        b.hour.rotation.z = -Math.floor(t/2)*PI/6;
      }
    },
    diver: {
      zone:4, rar:3, price:1550, kg:[134,218], pull:1.53, bait:['hope','stamp'], size:.74, swim:'walk', tilt:0, v:.37, odd:true,
      look:r => mk(r, { head:0, top:'#486356', bottom:'#47554a', fat:1.42, armR:1.3, legR:1.31, cuff:rust, gloves:'#573534', shoe:'boot', shoeC:ink, acc:[['belt',{c:'#593f28'}],['backpack',{c:rust,w:.4,h:.5,d:.2}]], extra:helmet }),
      scruff:grip(.372,rust), rig:eyeRig, after:glance
    },
    admiral: {
      legend:true, zone:0, rar:4, price:52, kg:[183,288], pull:1.06, bait:[], size:.79, swim:'float', tilt:0, v:.4,
      look:r => mk(r, { hair:'sides', hairC:ivory, beard:1, mustache:1.3, nose:'big', eyeOdd:1, hat:'uniform', hatC:ivory, hatC2:brass, top:blue, collar:paper, bottom:blue, gloves:ivory, shoe:'boot', fat:1.36, leg:.78, extra:tub })
    },
    traffic: {
      legend:true, zone:1, rar:4, price:142, kg:[62,90], pull:1.23, bait:[], size:.71, swim:'walk', tilt:0, v:.7, odd:true,
      look:r => mk(r, { head:0, top:blue, bottom:ink, collar:1, shoe:'polish', gloves:ivory, acc:[['belt',{}],['tag',{c:brass}],['tie',{c:ink}]], extra:lights }),
      scruff:grip(.45,ink),
      rig(d,m) { for (let i=0;i<3;i++) d['light'+i] = ['head',[0,m.headY+.284*(1-i),.195]]; },
      after(b,t,p) {
        const color = p.signal === undefined ? Math.floor(t/1.35)%3 : p.signal;
        for (let i=0;i<3;i++) b['light'+i].position.z = b['light'+i].userData.rest.z - (i === color ? 0 : .129);
      }
    },
    moon: {
      legend:true, zone:2, rar:4, price:380, kg:[7,19], pull:1.17, bait:[], size:.76, swim:'jelly', tilt:0, v:.36, odd:true,
      look:r => mk(r, { head:0, top:'#574583', bottom:'#493974', shoe:'slipper', shoeC:brass, acc:[['skirt',{c:'#4b387b',hem:.21,flare:1.37}]], extra:lunar }),
      scruff:grip(.355,'#ffdb72'), rig:eyeRig, after:glance
    },
    tuesday: {
      legend:true, zone:4, rar:4, price:2600, kg:[2,2], pull:1.16, bait:[], size:.79, swim:'sitfloat', tilt:0, v:.45, odd:true,
      look:r => mk(r, { head:0, top:paper, bottom:ink, collar:1, leg:1.13, shoe:'polish', gloves:ink, acc:[['coat',{c:'#483646',hem:.5}],['tie',{c:red}]], extra:calendar }),
      scruff:grip(.412,red), rig:eyeRig, after:glance
    }
  });
})();
