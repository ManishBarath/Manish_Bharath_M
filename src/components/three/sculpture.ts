import {
  DirectionalLight,
  Group,
  HemisphereLight,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  Vector2,
  WebGLRenderer,
} from "three";

export function mount(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.16, 1.16, 1.16, -1.16, 0.1, 10);
  camera.position.z = 4;

  const key = new DirectionalLight(0xfff6ed, 2.6);
  key.position.set(-3, 5, 3);
  const edge = new DirectionalLight(0xffdaba, 2.2);
  edge.position.set(3, 2, -2);
  const form = new Group();
  scene.add(form, key, edge, new HemisphereLight(0xfff5ee, 0xa14939, 1.65));

  // Revolve a bevelled profile. Each slice shares the same geometry and material.
  const profile = [
    [0, -0.041],
    [0.96, -0.041],
    [0.99, -0.035],
    [1, -0.022],
    [1, 0.022],
    [0.99, 0.035],
    [0.96, 0.041],
    [0, 0.041],
  ];
  const geometry = new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    96,
  );
  const material = new MeshStandardMaterial({
    color: 0xff461e,
    roughness: 0.32,
    metalness: 0.16,
  });
  const slices = Array.from({ length: 19 }, (_, i) => {
    const mesh = new Mesh(geometry, material);
    const height = (i - 9) * 0.103;
    const radius = Math.sqrt(1 - height * height);
    mesh.scale.set(radius, 1, radius * 0.78);
    mesh.position.y = height;
    form.add(mesh);
    return mesh;
  });

  const portrait = host.parentElement!;
  let frame = 0,
    last = 0,
    elapsed = 0;
  let visible = false;
  let x = 0,
    y = 0,
    scroll = 0;
  let targetX = 0,
    targetY = 0,
    targetScroll = 0;
  const duration = 3100;
  let shape = Number(host.dataset.shape);
  let shapeTime = 1100;
  const starts = slices.map((mesh) => ({
    x: 0,
    width: mesh.scale.x,
    depth: mesh.scale.z,
    turn: 0,
  }));
  const turns = slices.map(() => 0);
  const morph = new MutationObserver(() => {
    shape = Number(host.dataset.shape);
    shapeTime = 0;
    slices.forEach(({ position, scale }, i) => {
      starts[i] = {
        x: position.x,
        width: scale.x,
        depth: scale.z,
        turn: turns[i],
      };
    });
    request();
  });
  morph.observe(host, { attributeFilter: ["data-shape"] });

  function request() {
    if (visible && !frame && !document.hidden)
      frame = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    frame = 0;
    const dt = Math.min(now - last, 50);
    last = now;
    elapsed = Math.min(duration, elapsed + dt);
    const ease = 1 - Math.exp(-dt / 145);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    scroll += (targetScroll - scroll) * ease;
    const intro = (1 - elapsed / duration) ** 3;
    form.rotation.set(
      0.24 + y * 0.36 + scroll * 0.28,
      0,
      -0.36 + x * 0.38 + intro * 0.6,
    );
    shapeTime = Math.min(1100, shapeTime + dt);
    let radius = 0;
    slices.forEach((slice, i) => {
      const h = (i - 9) / 9;
      const sphere = Math.sqrt(1 - (h * 0.927) ** 2);
      const width =
        shape === 0 ? sphere : shape === 1 ? 0.73 : 0.46 + 0.48 * h * h;
      const depth =
        shape === 0 ? width * 0.78 : shape === 1 ? 0.43 : width * 0.94;
      const offset = shape === 1 ? 0.21 * Math.sin(h * Math.PI) : 0;
      const start = starts[i];
      const time = Math.max(0, Math.min(1, (shapeTime - i * 15) / 830));
      const mix = time * time * (3 - 2 * time);
      slice.scale.x = start.width + (width - start.width) * mix;
      slice.scale.z = start.depth + (depth - start.depth) * mix;
      slice.position.x = start.x + (offset - start.x) * mix;
      turns[i] = start.turn + ((shape === 1 ? h * 1.3 : 0) - start.turn) * mix;
      slice.rotation.y =
        (i - 9) * 0.17 +
        turns[i] +
        x * 2.2 +
        scroll * 3 -
        intro * 3.6 +
        Math.sin(mix * Math.PI) * 1.4;
      slice.position.y = (i - 9) * (0.103 + 0.013 * scroll);
      // Include the bevel and any lateral offset. A sphere around the stack
      // fits all pointer angles, including halfway through a shape change.
      radius = Math.max(
        radius,
        Math.hypot(
          Math.abs(slice.position.x) + Math.max(slice.scale.x, slice.scale.z),
          Math.abs(slice.position.y) + 0.041,
        ),
      );
    });
    form.scale.setScalar(Math.min(1, 1.055 / radius));
    renderer.render(scene, camera);
    if (!host.dataset.ready) host.dataset.ready = "true";
    const moving =
      Math.abs(targetX - x) +
        Math.abs(targetY - y) +
        Math.abs(targetScroll - scroll) >
      0.001;
    if (elapsed < duration || shapeTime < 1100 || moving) request();
  }

  function pointer(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const rect = portrait.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width - 0.5;
    targetY = (event.clientY - rect.top) / rect.height - 0.5;
    request();
  }
  function center() {
    targetX = targetY = 0;
    request();
  }
  function onScroll() {
    if (!visible) return;
    targetScroll = Math.min(
      1,
      Math.max(0, window.scrollY / window.innerHeight),
    );
    request();
  }
  function resize() {
    const size = Math.min(
      1200,
      Math.round(host.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    renderer.setSize(size, size, false);
    request();
  }
  function lost() {
    delete host.dataset.ready;
    cancelAnimationFrame(frame);
    frame = 0;
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) onScroll();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  const sizes = new ResizeObserver(resize);
  host.append(canvas);
  resize();
  sizes.observe(host);
  observer.observe(host);
  portrait.addEventListener("pointermove", pointer);
  portrait.addEventListener("pointerleave", center);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", request);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", resize);
  return () => {
    lost();
    morph.disconnect();
    observer.disconnect();
    sizes.disconnect();
    portrait.removeEventListener("pointermove", pointer);
    portrait.removeEventListener("pointerleave", center);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", request);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", resize);
    canvas.remove();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
