import * as T from "three";
export function skyDome() {
  const uniforms = {
    haze: { value: new T.Color(0xc9ae8e) },
    zenith: { value: new T.Color(0x758993) },
    light: { value: new T.Color(0xffe2a8) },
    sunDir: { value: new T.Vector3(-0.72, 0.24, -0.64) },
    band: { value: 0 },
    cover: { value: 0.3 },
    night: { value: 0 },
    time: { value: 0 },
  };
  const mat = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    fog: false,
    uniforms,
    vertexShader:
      "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 v;uniform vec3 haze,zenith,light,sunDir;uniform float time,band,cover,night;
float hash(vec2 p){return fract(sin(dot(p,vec2(123.4,79.7)))*43758.54);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 dir=normalize(v);float y=max(.0,dir.y);
vec3 sd=normalize(sunDir);float s=max(0.,dot(normalize(vec3(dir.x,max(dir.y,0.),dir.z)),sd));
vec3 sky=mix(haze,zenith,smoothstep(0.,.62,y));
float low=1.-smoothstep(0.,.38,y);
sky+=light*(.55*pow(s,5.)*low+.22*pow(s,32.));
float strip=exp(-pow((y-.035)/.05,2.));
sky=mix(sky,light,clamp(band*strip*(.4+.6*pow(s,1.5)),0.,1.));
float disc=smoothstep(.9994,.9998,s)*step(-.02,sd.y);
vec2 p=dir.xz/(y+.18)*1.8+vec2(time*.00008,0);
float clouds=noise(p)*.5+noise(p*2.1)*.27+noise(p*4.4)*.14+noise(p*8.6)*.08;
float edge=mix(.66,.36,cover);
float c=smoothstep(edge,edge+.26,clouds)*smoothstep(0.,.16,y)*mix(.85,1.,cover);
c*=1.-band*.85*(1.-smoothstep(.04,.2,y));
vec3 cloudCol=mix(haze*.78,zenith*.92+light*.12,smoothstep(.0,.6,y));
cloudCol=mix(cloudCol,light*.95,pow(s,3.)*.55*(1.-cover*.6));
vec3 col=mix(sky+light*disc*(1.-cover),cloudCol,c);
float star=step(.9965,hash(floor(dir.xz/(y+.05)*120.)))*night*smoothstep(.08,.3,y)*(1.-c);
col+=vec3(star*.8);
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`,
  });
  const g = new T.Mesh(new T.SphereGeometry(224, 32, 14), mat);
  g.renderOrder = -2;
  return { g, uniforms };
}
export function texture(url: string, repeat = 1) {
  const t = new T.TextureLoader().load(url);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  return t;
}
export function planarUV(g: T.BufferGeometry, scale: number) {
  const p = g.getAttribute("position"),
    n = g.getAttribute("normal"),
    uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)),
      ny = Math.abs(n.getY(i)),
      nz = Math.abs(n.getZ(i)),
      xx = p.getX(i),
      yy = p.getY(i),
      zz = p.getZ(i);
    let a = xx,
      b = yy;
    if (ny > 0.72) {
      a = xx;
      b = zz;
    } else if (nx > nz) a = zz;
    uv[i * 2] = a / scale;
    uv[i * 2 + 1] = b / scale;
  }
  g.setAttribute("uv", new T.BufferAttribute(uv, 2));
}
export function flattenStatic(group: T.Group) {
  const solids = group.children.filter((c): c is T.Mesh => c instanceof T.Mesh),
    position: number[] = [],
    normal: number[] = [],
    colour: number[] = [];
  for (const m of solids) {
    m.updateMatrix();
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrix);
    const p = g.getAttribute("position"),
      n = g.getAttribute("normal"),
      c = (m.material as T.MeshStandardMaterial).color;
    for (let i = 0; i < p.count; i++) {
      position.push(p.getX(i), p.getY(i), p.getZ(i));
      normal.push(n.getX(i), n.getY(i), n.getZ(i));
      colour.push(c.r, c.g, c.b);
    }
    g.dispose();
    m.geometry.dispose();
    (m.material as T.Material).dispose();
    group.remove(m);
  }
  if (!position.length) return;
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normal, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colour, 3));
  const mesh = new T.Mesh(
    g,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.93 }),
  );
  mesh.castShadow = true;
  group.add(mesh);
}

export function leafSpray() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  let seed = 4611;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  ctx.lineCap = "round";
  for (let b = 0; b < 14; b++) {
    const ang = (b / 14) * Math.PI * 2,
      len = 46 + rand() * 62,
      x = 128 + Math.cos(ang) * len,
      y = 128 + Math.sin(ang) * len;
    ctx.strokeStyle = "#514631";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(128, 130);
    ctx.quadraticCurveTo(120 + (x - 128) * 0.44, 120 + (y - 128) * 0.44, x, y);
    ctx.stroke();
    for (let j = 0; j < 20; j++) {
      const f = 0.3 + rand() * 0.78,
        lx = 128 + (x - 128) * f + (rand() - 0.5) * 38,
        ly = 130 + (y - 130) * f + (rand() - 0.5) * 36;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang + rand() * 2);
      const size = 2.2 + rand() * 4.6;
      ctx.fillStyle = [
        "#b78338",
        "#ba8943",
        "#c79448",
        "#977335",
        "#c9a04e",
        "#8f733b",
        "#a66c36",
        "#b48448",
      ][Math.floor(rand() * 8)];
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.quadraticCurveTo(0, -size * 0.8, size * 0.9, 0);
      ctx.quadraticCurveTo(-size * 0.2, size * 0.65, -size, 0);
      ctx.fill();
      ctx.restore();
    }
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function faceSurface(id: number) {
  const crops = [
      [0.41, 0.1, 0.41, 0.53],
      [0.34, 0.1, 0.44, 0.53],
      [0.35, 0.04, 0.42, 0.56],
      [0.32, 0.08, 0.51, 0.55],
      [0.29, 0.07, 0.45, 0.6],
      [0.35, 0.05, 0.44, 0.54],
    ],
    r = crops[id];
  const pts: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  for (let j = 0; j <= 12; j++) {
    const v = j / 12,
      yy = 1.425 + v * 0.45,
      shape = Math.pow(Math.max(0.003, Math.sin(v * Math.PI)), 0.38);
    for (let i = 0; i <= 12; i++) {
      const u = i / 12,
        angle = (u - 0.5) * 2.65,
        x = Math.sin(angle) * 0.169 * shape,
        z = Math.cos(angle) * 0.177 * shape;
      pts.push(x, yy, z + 0.022);
      uv.push(r[0] + u * r[2], 1 - (r[1] + (1 - v) * r[3]));
      if (i < 12 && j < 12) {
        const n = j * 13 + i;
        idx.push(n, n + 1, n + 13, n + 1, n + 14, n + 13);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return new T.Mesh(
    g,
    new T.MeshStandardMaterial({
      map: texture("/art/resident-" + id + ".webp"),
      roughness: 1,
      side: T.DoubleSide,
    }),
  );
}
export function contactShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!,
    g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, "rgba(22,28,21,.58)");
  g.addColorStop(0.58, "rgba(21,27,22,.31)");
  g.addColorStop(1, "rgba(20,25,20,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}
