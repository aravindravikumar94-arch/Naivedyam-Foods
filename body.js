// A shallow projection mesh keeps the real livery legible as the camera moves.
// The studio photograph remains the fallback for reduced motion and low power devices.
const stage = document.querySelector("#studio"),
  photo = stage.querySelector("img");
if (
  !matchMedia("(prefers-reduced-motion:reduce)").matches &&
  !navigator.connection?.saveData
) {
  const canvas = document.createElement("canvas");
  if (canvas.getContext("webgl2", { alpha: true, antialias: true }))
    start(canvas).catch(() => canvas.remove());
}
async function start(canvas) {
  const T = await import("./vendor/three.module.min.js");
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-330, 330, 137.5, -137.5, 1, 1500);
  camera.position.z = 700;
  const texture = await new T.TextureLoader().loadAsync("assets/ace.webp");
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const geo = new T.PlaneGeometry(660, 275, 330, 138);
  const pos = geo.attributes.position;
  const ramp = (x, a, b) => T.MathUtils.smoothstep(x, a, b);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + 330,
      y = 137.5 - pos.getY(i);
    const body =
      ramp(x, 132, 225) *
      (1 - ramp(x, 520, 600)) *
      ramp(y, -22, 24) *
      (1 - ramp(y, 228, 279));
    const cab =
      ramp(x, 54, 130) *
      (1 - ramp(x, 220, 280)) *
      ramp(y, 68, 162) *
      (1 - ramp(y, 227, 288));
    const window =
      ramp(x, 280, 325) *
      (1 - ramp(x, 477, 513)) *
      ramp(y, 75, 105) *
      (1 - ramp(y, 142, 174));
    const roof = ramp(y, 10, 37) * (1 - ramp(y, 75, 94)) * body;
    pos.setZ(
      i,
      body * (75 - 0.065 * (x - 250)) + cab * 70 - window * 30 + roof * 18,
    );
  }
  const mesh = new T.Mesh(geo, new T.MeshBasicMaterial({ map: texture }));
  scene.add(mesh);
  canvas.setAttribute("aria-hidden", "true");
  let tx = 0,
    ty = 0,
    frame = 0;
  function paint() {
    frame = 0;
    mesh.rotation.y += (tx - mesh.rotation.y) * 0.11;
    mesh.rotation.x += (ty - mesh.rotation.x) * 0.11;
    renderer.render(scene, camera);
    if (
      Math.abs(tx - mesh.rotation.y) + Math.abs(ty - mesh.rotation.x) >
      0.0001
    )
      frame = requestAnimationFrame(paint);
  }
  function move(x, y) {
    tx = x;
    ty = y;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function size() {
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    move(0, 0);
  }
  new ResizeObserver(size).observe(stage);
  stage.onpointermove = (e) => {
    if (+stage.dataset.view) return;
    const b = stage.getBoundingClientRect();
    move(
      ((e.clientX - b.left) / b.width - 0.5) * 0.19,
      ((e.clientY - b.top) / b.height - 0.5) * 0.12,
    );
  };
  stage.onpointerleave = () => move(0, 0);
  size();
  stage.append(canvas);
  canvas.addEventListener("webglcontextlost", () => canvas.remove());
}
