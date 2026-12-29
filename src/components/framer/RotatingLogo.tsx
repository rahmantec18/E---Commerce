import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface RotatingLogoProps {
  color?: string;
  size?: number;
  className?: string;
}

export const RotatingLogo: React.FC<RotatingLogoProps> = ({
  color = '#111110',
  size = 120,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      camera.position.z = 5.4;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Build sculpted geometric KOVA "K" mark using ExtrudeGeometry
      const group = new THREE.Group();

      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        metalness: 0.78,
        roughness: 0.22,
      });

      const accentMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#FF4D2A'),
        metalness: 0.45,
        roughness: 0.28,
      });

      const extrudeSettings: THREE.ExtrudeGeometryOptions = {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 4,
      };

      // Left vertical pillar
      const stem = new THREE.Shape();
      stem.moveTo(-1.05, -1.2);
      stem.lineTo(-0.42, -1.2);
      stem.lineTo(-0.42, 1.2);
      stem.lineTo(-1.05, 1.2);
      stem.closePath();

      // Upper diagonal arm
      const upperArm = new THREE.Shape();
      upperArm.moveTo(-0.28, 0.1);
      upperArm.lineTo(0.42, 1.2);
      upperArm.lineTo(1.12, 1.2);
      upperArm.lineTo(0.18, -0.05);
      upperArm.closePath();

      // Lower diagonal arm
      const lowerArm = new THREE.Shape();
      lowerArm.moveTo(-0.28, -0.08);
      lowerArm.lineTo(0.22, -0.05);
      lowerArm.lineTo(1.16, -1.2);
      lowerArm.lineTo(0.42, -1.2);
      lowerArm.closePath();

      const stemMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(stem, extrudeSettings), material);
      const upperMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(upperArm, extrudeSettings), material);
      const lowerMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(lowerArm, extrudeSettings), material);
      const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.045, 16, 80), accentMat);
      orbitRing.rotation.x = Math.PI * 0.36;
      orbitRing.rotation.y = Math.PI * 0.18;

      stemMesh.position.z = -0.21;
      upperMesh.position.z = -0.21;
      lowerMesh.position.z = -0.21;

      group.add(stemMesh, upperMesh, lowerMesh, orbitRing);
      scene.add(group);

      // Studio lighting rig
      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 5, 6);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xff6a4a, 1.4);
      rim.position.set(-5, -2, -3);
      scene.add(rim);

      const fill = new THREE.DirectionalLight(0x93c5fd, 1.1);
      fill.position.set(-4, 4, 2);
      scene.add(fill);

      // Pointer drag-to-spin interaction
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let velY = 0.012;
      let velX = 0;

      const onDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
      };
      const onMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        velY = dx * 0.008;
        velX = dy * 0.005;
        group.rotation.y += dx * 0.012;
        group.rotation.x += dy * 0.008;
        prevX = e.clientX;
        prevY = e.clientY;
      };
      const onUp = () => {
        isDragging = false;
      };

      renderer.domElement.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        if (!isDragging) {
          group.rotation.y += velY;
          group.rotation.x += velX;
          velY += (0.011 - velY) * 0.03;
          velX *= 0.94;
          group.rotation.x *= 0.97;
        }
        orbitRing.rotation.z += 0.008;
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        renderer?.domElement.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        renderer?.dispose();
      };
    } catch {
      // Fallback if WebGL unavailable
      container.innerHTML = `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:${Math.round(size * 0.45)}px;">K</div>`;
    }
  }, [color, size]);

  return (
    <div
      ref={containerRef}
      title="Drag to spin KOVA 3D logo"
      className={`cursor-grab select-none active:cursor-grabbing ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
