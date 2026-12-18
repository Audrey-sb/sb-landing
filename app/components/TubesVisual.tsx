"use client";

import { useEffect, useRef } from "react";

type TubeSpec = {
  color: string;
  radius: number; // ring radius
  wave: number; // wave amplitude
  lobes: number; // number of waves around the ring
  height: number; // vertical sweep
  phase: number;
  speed: number;
  thickness: number;
  tilt: [number, number, number];
};

// Brand colours: gold, blue, white (mirrors the tokens in globals.css).
const TUBES: TubeSpec[] = [
  { color: "#ffc605", radius: 2.5, wave: 0.7, lobes: 3, height: 1.1, phase: 0, speed: 0.55, thickness: 0.26, tilt: [0.5, 0.2, 0.1] },
  { color: "#0061ff", radius: 2.2, wave: 0.6, lobes: 2, height: 1.3, phase: 2.1, speed: -0.42, thickness: 0.24, tilt: [-0.4, 0.6, 0.5] },
  { color: "#ffffff", radius: 1.8, wave: 0.5, lobes: 4, height: 0.9, phase: 4.2, speed: 0.7, thickness: 0.2, tilt: [0.9, -0.5, -0.3] },
];

const POINTS = 72;
const TUBULAR = 180;
const RADIAL = 20;

/**
 * Glossy gold / blue / white tubes looping and twisting in 3D (three.js, loaded on demand).
 * Falls back to a soft gradient if WebGL is unavailable and renders a single still frame
 * under prefers-reduced-motion.
 */
export default function TubesVisual() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import(
        "three/addons/environments/RoomEnvironment.js"
      );
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // WebGL unavailable: the gradient backdrop stays.
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      const envMap = pmrem.fromScene(envScene, 0.04).texture;
      scene.environment = envMap;

      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
      camera.position.set(0, 0, 10.5);

      const group = new THREE.Group();
      scene.add(group);

      const meshes = TUBES.map((spec) => {
        const material = new THREE.MeshPhysicalMaterial({
          color: spec.color,
          metalness: 0.05,
          roughness: 0.16,
          clearcoat: 1,
          clearcoatRoughness: 0.04,
          envMapIntensity: 1.35,
        });
        const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material);
        mesh.rotation.set(...spec.tilt);
        group.add(mesh);
        return { spec, mesh, material };
      });

      const buildGeometry = (spec: TubeSpec, t: number) => {
        const pts: import("three").Vector3[] = [];
        for (let i = 0; i < POINTS; i++) {
          const u = (i / POINTS) * Math.PI * 2;
          const w = spec.phase + t * spec.speed;
          const r = spec.radius + spec.wave * Math.cos(spec.lobes * u + w);
          pts.push(
            new THREE.Vector3(
              r * Math.cos(u),
              spec.height * Math.sin(2 * u - w * 0.8),
              r * Math.sin(u),
            ),
          );
        }
        const curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
        return new THREE.TubeGeometry(curve, TUBULAR, spec.thickness, RADIAL, true);
      };

      const update = (t: number) => {
        for (const m of meshes) {
          m.mesh.geometry.dispose();
          m.mesh.geometry = buildGeometry(m.spec, t);
        }
      };

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pointer = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };

      let raf = 0;
      let visible = true;
      const clock = new THREE.Clock();
      let last = 0;

      const frame = () => {
        raf = 0;
        const t = clock.getElapsedTime();
        // ~40fps geometry updates keep the main thread light.
        if (t - last > 1 / 40) {
          last = t;
          update(t);
        }
        group.rotation.y += (pointer.x * 0.5 + t * 0.12 - group.rotation.y) * 0.05;
        group.rotation.x += (pointer.y * 0.3 - group.rotation.x) * 0.05;
        renderer.render(scene, camera);
        schedule();
      };
      const schedule = () => {
        if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
      };

      let io: IntersectionObserver | undefined;
      const onVisibility = () => schedule();

      if (reduced) {
        update(1.5);
        group.rotation.set(0.25, 0.6, 0);
        renderer.render(scene, camera);
      } else {
        window.addEventListener("pointermove", onPointer, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);
        io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) schedule();
        });
        io.observe(el);
        schedule();
      }

      cleanup = () => {
        if (raf) cancelAnimationFrame(raf);
        ro.disconnect();
        io?.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        meshes.forEach((m) => {
          m.mesh.geometry.dispose();
          m.material.dispose();
        });
        envMap.dispose();
        envScene.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={host}
      role="img"
      aria-label="Animated 3D visual of glossy gold, blue and white tubes looping through each other"
      className="h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,97,255,0.25),transparent_62%)]"
    />
  );
}
