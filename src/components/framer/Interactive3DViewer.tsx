import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Play, Pause, RefreshCw } from 'lucide-react';
import type { CoreCategoryId } from '../../types';

interface Interactive3DViewerProps {
  category: CoreCategoryId;
  colorHex: string;
  productName: string;
  imageFallback?: string;
  className?: string;
  compact?: boolean;
}

export const Interactive3DViewer: React.FC<Interactive3DViewerProps> = ({
  category,
  colorHex,
  productName,
  className = '',
  compact = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);
  const resetSignalRef = useRef(0);
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    resetSignalRef.current = resetCount;
  }, [resetCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;

    try {
      const width = Math.max(240, container.clientWidth);
      const height = Math.max(240, container.clientHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
      camera.position.set(0, 1.15, 5.2);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const modelGroup = new THREE.Group();
      const primaryColor = new THREE.Color(colorHex || '#333333');

      const mainMat = new THREE.MeshStandardMaterial({
        color: primaryColor,
        roughness: category === 'tech' ? 0.25 : category === 'wellness' ? 0.18 : 0.62,
        metalness: category === 'tech' ? 0.72 : category === 'living' ? 0.45 : 0.1,
      });

      const accentMat = new THREE.MeshStandardMaterial({
        color: category === 'tech' ? 0x2563eb : category === 'streetwear' ? 0xff4d2a : 0xd4b07c,
        metalness: 0.6,
        roughness: 0.28,
      });

      const darkMat = new THREE.MeshStandardMaterial({
        color: 0x1a1d22,
        roughness: 0.65,
        metalness: 0.25,
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: primaryColor,
        roughness: 0.12,
        metalness: 0.05,
        transmission: 0.65,
        thickness: 0.6,
        transparent: true,
        opacity: 0.9,
      });

      if (category === 'tech') {
        // Sculptural Over-Ear Studio Headphones / Hardware
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(1.02, 0.13, 20, 64, Math.PI),
          mainMat
        );
        band.position.y = 0.2;
        const leftCup = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.26, 40), mainMat);
        leftCup.rotation.z = Math.PI / 2;
        leftCup.position.set(-1.02, -0.15, 0);

        const rightCup = leftCup.clone();
        rightCup.position.set(1.02, -0.15, 0);

        const leftPad = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.13, 18, 40), darkMat);
        leftPad.rotation.y = Math.PI / 2;
        leftPad.position.set(-0.84, -0.15, 0);

        const rightPad = leftPad.clone();
        rightPad.position.set(0.84, -0.15, 0);

        const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 32), accentMat);
        dial.rotation.z = Math.PI / 2;
        dial.position.set(1.16, -0.15, 0);

        modelGroup.add(band, leftCup, rightCup, leftPad, rightPad, dial);
      } else if (category === 'wellness') {
        // Frosted Amber Glass Dropper Serum Vessel
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.64, 1.55, 48), glassMat);
        bottle.position.y = -0.22;

        const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.62, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2), glassMat);
        shoulder.scale.y = 0.42;
        shoulder.position.y = 0.55;

        const collar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.3, 0.32, 0.34, 36),
          new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.45 })
        );
        collar.position.y = 0.94;

        const bulb = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.17, 0.28, 12, 24),
          new THREE.MeshStandardMaterial({ color: 0xebe5da, roughness: 0.58 })
        );
        bulb.position.y = 1.25;

        // Plinth stone
        const plinth = new THREE.Mesh(
          new THREE.BoxGeometry(2.1, 0.28, 2.1),
          new THREE.MeshStandardMaterial({ color: 0xe3dacb, roughness: 0.9 })
        );
        plinth.position.y = -1.16;

        modelGroup.add(bottle, shoulder, collar, bulb, plinth);
      } else if (category === 'living') {
        // Sculptural Cordless Brass & Opal Dome Lamp
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.16, 48), accentMat);
        base.position.y = -1.05;

        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 1.55, 32), accentMat);
        stem.position.y = -0.22;

        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(1.02, 48, 28, 0, Math.PI * 2, 0, Math.PI / 1.9),
          new THREE.MeshStandardMaterial({
            color: 0xfff8eb,
            emissive: 0xffc978,
            emissiveIntensity: 0.35,
            roughness: 0.25,
          })
        );
        dome.position.y = 0.35;

        const glowBulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.26, 24, 24),
          new THREE.MeshBasicMaterial({ color: 0xffebd1 })
        );
        glowBulb.position.y = 0.42;

        modelGroup.add(base, stem, dome, glowBulb);
      } else {
        // Streetwear: Architectural Modular Crossbody / Monolith Pack
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.85, 0.58), mainMat);
        const frontPocket = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.85, 0.22), mainMat);
        frontPocket.position.set(0, -0.32, 0.34);

        const strap = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.08, 12, 48, Math.PI), darkMat);
        strap.position.set(0, 0.78, 0);
        strap.scale.x = 0.75;

        const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.1), accentMat);
        buckle.position.set(0, 0.35, 0.34);

        const tag = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.04), accentMat);
        tag.position.set(0.45, 0.65, 0.3);

        modelGroup.add(body, frontPocket, strap, buckle, tag);
      }

      // Subtle floating shadow ring pedestal
      const floorRing = new THREE.Mesh(
        new THREE.RingGeometry(1.25, 1.32, 64),
        new THREE.MeshBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      floorRing.rotation.x = -Math.PI / 2;
      floorRing.position.y = -1.35;
      scene.add(floorRing);

      scene.add(modelGroup);

      // Studio 3-point lighting
      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xdbeafe, 1.3);
      rimLight.position.set(-5, 3, -4);
      scene.add(rimLight);

      const warmFill = new THREE.DirectionalLight(0xffe4b5, 0.8);
      warmFill.position.set(0, -4, 3);
      scene.add(warmFill);

      // Pointer drag-orbit controls
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let lastReset = resetSignalRef.current;

      const onDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        renderer?.domElement.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        modelGroup.rotation.y += dx * 0.012;
        modelGroup.rotation.x = Math.max(-0.85, Math.min(0.85, modelGroup.rotation.x + dy * 0.01));
        prevX = e.clientX;
        prevY = e.clientY;
      };
      const onUp = () => {
        isDragging = false;
      };

      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        camera.position.z = Math.max(3.1, Math.min(7.5, camera.position.z + e.deltaY * 0.004));
      };

      renderer.domElement.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

      resizeObserver = new ResizeObserver(() => {
        if (!container || !renderer) return;
        const w = Math.max(200, container.clientWidth);
        const h = Math.max(200, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      let t = 0;
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        t += 0.016;

        if (resetSignalRef.current !== lastReset) {
          lastReset = resetSignalRef.current;
          modelGroup.rotation.set(0, 0, 0);
          camera.position.z = 5.2;
        }

        if (!isDragging && autoRotateRef.current) {
          modelGroup.rotation.y += 0.009;
        }
        modelGroup.position.y = Math.sin(t * 1.4) * 0.06;
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver?.disconnect();
        renderer?.domElement.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        renderer?.domElement.removeEventListener('wheel', onWheel);
        renderer?.dispose();
      };
    } catch {
      container.innerHTML = `<div style="display:flex;height:100%;align-items:center;justify-content:center;font-size:12px;opacity:0.6;">3D Preview unavailable in this browser</div>`;
    }
  }, [category, colorHex]);

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background:
          category === 'streetwear'
            ? 'radial-gradient(circle at 50% 45%, #2a2a32 0%, #0e0e11 100%)'
            : 'radial-gradient(circle at 50% 40%, #ffffff 0%, var(--surface-alt) 100%)',
      }}
    >
      <div
        ref={containerRef}
        aria-label={`Interactive 3D preview of ${productName}`}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating 3D Controls HUD */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between">
        <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          <Rotate3d className="h-3.5 w-3.5" />
          Interactive 3D
        </span>

        {!compact && (
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              title={autoRotate ? 'Pause auto-rotate' : 'Auto-rotate'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-105"
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setResetCount((c) => c + 1)}
              title="Reset view"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-105"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1 font-mono-label text-[10px] text-white/90 backdrop-blur-md">
        Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
};
