/** 白い画面をゆっくり流れる、青から緑の光の帯。点滅はしない。 */
const FRAG = `#version 300 es
precision highp float; uniform vec2 size,mouse; uniform float time; out vec4 o;
vec3 spectrum(float t){
  t=clamp(t,0.,1.)*3.;
  vec3 a=vec3(.36,.28,1.), b=vec3(.06,.52,1.), c=vec3(.02,.84,.95), d=vec3(.22,.95,.60);
  return t<1.?mix(a,b,smoothstep(0.,1.,t)):t<2.?mix(b,c,smoothstep(0.,1.,t-1.)):mix(c,d,smoothstep(0.,1.,t-2.));
}
void main(){
  vec2 p=gl_FragCoord.xy/size; float a=size.x/size.y, x=p.x*max(a,.8); vec3 col=vec3(1.);
  float m=p.x-mouse.x, near=exp(-m*m*8.);
  for(int i=0;i<8;i++){
    float k=float(i), y=.52-k*.070+p.x*.20
      +.11*sin(x*1.25+time*.19+k*.42)+.045*sin(x*2.7-time*.24+k*.95)+.018*sin(x*5.3+time*.3+k*2.1);
    y+=near*clamp(mouse.y-y,-.3,.3)*(.32-k*.03);
    float d=p.y-y, fold=.5+.5*sin(x*1.7-time*.13+k*2.4);
    // 上側は鋭く、下側は長く尾を引く。fold で布のように表情が変わる
    float edge=mix(.0035,.05,fold*fold), tail=.07+.17*fold;
    float glow=d>0.?exp(-d/edge):exp(d/tail);
    float hue=p.x*.8+.16*sin(x*.9+time*.11+k*.7)+(k-3.)*.035;
    col=mix(col,spectrum(hue),glow*(.20+.30*(1.-fold)));
    // 折り目に乗る白い光
    col=mix(col,vec3(1.),exp(-abs(d+edge)/.006)*(1.-fold)*.42);
  }
  col=mix(vec3(1.),col,smoothstep(0.,.20,p.y));
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;
  o=vec4(col,1.);
}`;

const MAX_PIXELS = 450_000;

/** 画面に入って初めて準備する。見えていない波のために、ページを開く速さを落とさない */
export function startLight(canvas: HTMLCanvasElement) {
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    run(canvas);
  }, { rootMargin: '200px' }).observe(canvas);
}

function run(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { antialias: false });
  if (!gl) return;
  const prog = gl.createProgram()!;
  const shaders = [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 q; void main(){ gl_Position=vec4(q,0.,1.); }'], [gl.FRAGMENT_SHADER, FRAG]] as const;
  for (const [type, src] of shaders) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const q = gl.getAttribLocation(prog, 'q');
  gl.enableVertexAttribArray(q);
  gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
  const [size, mouse, clock] = ['size', 'mouse', 'time'].map(n => gl.getUniformLocation(prog, n));

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const at = { x: 0.7, y: 0.4, tx: 0.7, ty: 0.4 };
  let raf = 0, last = 0, moved = -1e4, time = 8, onScreen = false;

  function frame(ms: number) {
    raf = 0;
    // 流れはゆっくりなので、カーソルが動いていない間は約30fpsで足りる
    if (!still.matches && ms - moved > 1500 && ms - last < 30) return queue();
    const dt = Math.min(0.05, Math.max(0, (ms - last) / 1000));
    last = ms;
    if (!still.matches) time += dt;
    const ease = 1 - Math.exp(-dt * 2);
    at.x += (at.tx - at.x) * ease;
    at.y += (at.ty - at.y) * ease;
    // もともと柔らかい光なので、小さく描いて引き伸ばしても見た目はほぼ変わらない
    const dpr = Math.min(devicePixelRatio, 1.5, Math.sqrt(MAX_PIXELS / (canvas.clientWidth * canvas.clientHeight)));
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl!.viewport(0, 0, w, h);
    }
    gl!.uniform2f(size, w, h);
    gl!.uniform2f(mouse, at.x, at.y);
    gl!.uniform1f(clock, time);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    canvas.dataset.ready = '';
    if (!still.matches) queue();
  }
  function queue() {
    if (!raf && onScreen) raf = requestAnimationFrame(frame);
  }

  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; queue(); }).observe(canvas);
  addEventListener('resize', queue);
  canvas.parentElement!.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || still.matches) return;
    moved = performance.now();
    const box = canvas.getBoundingClientRect();
    at.tx = (e.clientX - box.left) / box.width;
    at.ty = 1 - (e.clientY - box.top) / box.height;
  });
}
