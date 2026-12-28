// Small WebGL viewer: drag to rotate, scroll or pinch to zoom. No outside libraries.
const loaded = new WeakMap();

const scripts = {};
const addScript = (src) => scripts[src] ||= new Promise((onload, fail) => {
  document.head.append(Object.assign(document.createElement("script"), { src, onload, onerror: () => { delete scripts[src]; fail(new Error("Could not load " + src)); } }));
});

// quality "light" is model.js; "hd" is the four files in model_hd, with 4K textures
async function view3d(canvas, quality, status = () => {}) {
  if (loaded.has(canvas)) return loaded.get(canvas)(quality, status);
  const gl = canvas.getContext("webgl2");
  let yaw = 0.5, pitch = 0, zoom = 1, parts = [], queued = false, wanted;
  const models = {};
  const draw = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(render);
  };

  const shader = (type, source) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, "#version 300 es\nprecision highp float;\n" + source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, `
    layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 t;
    uniform mat3 R; uniform vec2 S; out vec3 N; out vec2 T; out vec3 Q;
    void main() { vec3 q = R * p; float w = 4.0 - q.z; N = R * n; T = t; Q = q; gl_Position = vec4(q.xy * S, -q.z * w * 0.3, w); }`));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `
    in vec3 N; in vec2 T; in vec3 Q; uniform sampler2D map, bump; uniform float metal, bumpy; out vec4 o;
    void main() {
      vec3 n = normalize(N) * (gl_FrontFacing ? 1.0 : -1.0);
      if (bumpy > 0.5) {  // normal map, with the tangent frame worked out from screen derivatives
        vec3 dp1 = dFdx(Q), dp2 = dFdy(Q); vec2 du1 = dFdx(T), du2 = dFdy(T);
        vec3 a = cross(dp2, n), b = cross(n, dp1);
        vec3 t = a * du1.x + b * du2.x, s = a * du1.y + b * du2.y;
        float k = inversesqrt(max(max(dot(t, t), dot(s, s)), 1e-30));
        vec3 m = texture(bump, T).rgb * 2.0 - 1.0;
        n = normalize(mat3(t * k, s * k, n) * m);
      }
      vec3 base = pow(texture(map, T).rgb, vec3(2.2));
      float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.65))), 0.0);
      float fill = max(dot(n, normalize(vec3(0.8, 0.0, 0.5))), 0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 3.0);
      float gloss = pow(max(dot(n, normalize(vec3(-0.25, 0.3, 1.0))), 0.0), 24.0) * metal;
      vec3 c = base * (0.35 + 2.2 * key + 0.7 * fill) + rim * 0.08 + gloss * 0.35;
      o = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
    }`));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.uniform1i(gl.getUniformLocation(prog, "map"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "bump"), 1);

  const render = () => {
    queued = false;
    const w = Math.round(canvas.clientWidth * devicePixelRatio), h = Math.round(canvas.clientHeight * devicePixelRatio);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    const [c, s, a, b] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    gl.uniformMatrix3fv(gl.getUniformLocation(prog, "R"), false, [c, s * b, -s * a, 0, a, b, s, -c * b, c * a]);
    const fit = 3.5 * zoom * Math.min(1, w / h);
    gl.uniform2f(gl.getUniformLocation(prog, "S"), fit * h / w, fit);
    for (const part of parts) {
      gl.uniform1f(gl.getUniformLocation(prog, "metal"), part.metal ? 1 : 0);
      gl.uniform1f(gl.getUniformLocation(prog, "bumpy"), part.bump ? 1 : 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, part.bump);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, part.tex);
      gl.bindVertexArray(part.vao);
      gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_INT, 0);
    }
    canvas.dataset.parts = parts.length;
  };

  const fingers = new Map();
  const spread = () => { const [a, b] = fingers.values(); return Math.hypot(a.x - b.x, a.y - b.y); };
  const scale = (k) => { zoom = Math.min(6, Math.max(0.5, zoom * k)); draw(); };
  canvas.onpointerdown = (e) => { canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); };
  canvas.onpointerup = canvas.onpointercancel = (e) => fingers.delete(e.pointerId);
  canvas.onpointermove = (e) => {
    const last = fingers.get(e.pointerId);
    if (!last) return;
    const before = fingers.size === 2 ? spread() : 0;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 2) return scale(spread() / (before || 1));
    yaw += (e.clientX - last.x) * 0.01;
    pitch = Math.min(1.5, Math.max(-1.5, pitch + (e.clientY - last.y) * 0.01));
    draw();
  };
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); scale(Math.exp(-e.deltaY * 0.001)); }, { passive: false });
  new ResizeObserver(draw).observe(canvas);

  // the models arrive as scripts, which also works when the page is opened from disk
  const buffer = async (text) => (await fetch("data:application/octet-stream;base64," + text)).arrayBuffer();
  const texture = async (url) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return tex;
  };

  const build = async (m, hd) => {
    const [v, idx] = await Promise.all([buffer(m.v), buffer(m.i)]);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    // size, type, normalised, offset. The HD file packs a vertex into 16 bytes instead of 32.
    const layout = hd ? [[3, gl.SHORT, true, 0], [3, gl.BYTE, true, 8], [2, gl.UNSIGNED_SHORT, true, 12]]
      : [[3, gl.FLOAT, false, 0], [3, gl.FLOAT, false, 12], [2, gl.FLOAT, false, 24]];
    layout.forEach(([size, type, norm, offset], k) => {
      gl.enableVertexAttribArray(k);
      gl.vertexAttribPointer(k, size, type, norm, hd ? 16 : 32, offset);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, tex: await texture(m.tex), bump: m.bump ? await texture(m.bump) : null, metal: m.metal, count: idx.byteLength / 4 };
  };

  const load = async (name, say) => {
    const built = [];
    if (name === "hd") {
      for (let i = 0; i < 4; i++) {
        say("You can rotate it now. 4K detail is loading: " + (i + 1) + " of 4");
        await addScript("model_hd/" + i + ".js");
        built.push(await build(window.HD[i], true));
        delete window.HD[i];
        delete scripts["model_hd/" + i + ".js"];
      }
    } else {
      say("Loading 3D model");
      await addScript("model.js");
      for (const m of window.MODEL) built.push(await build(m, false));
    }
    return built;
  };

  const select = async (name, status) => {
    wanted = name;
    const say = (text) => { if (wanted === name) status(text); };
    try {
      if (name === "hd" && !models.hd) {
        // show the light model at once, so nobody waits at a black screen
        say("Loading 3D model");
        const light = await (models.light ||= load("light", say));
        if (wanted !== name) return;
        parts = light;
        draw();
      }
      models[name] ||= load(name, say);
      const built = await models[name];
      if (wanted !== name) return;
      parts = built;
      say("");
      draw();
    } catch (error) {
      delete models[name];
      say(parts.length ? "The 4K version could not load. Showing the light one." : "The 3D model could not load.");
      console.error(error);
    }
  };
  loaded.set(canvas, select);
  return select(quality, status);
}
