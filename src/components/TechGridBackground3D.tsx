"use client";

import { useEffect, useRef } from "react";

export default function TechGridBackground3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || 800);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || 800;
    };

    window.addEventListener("resize", handleResize);

    // 3D Sphere / Tech Ring Parameters (Rotating 360 Degrees)
    let rotationAngle = 0;
    const sphereRadius = Math.min(width, height) * 0.38;
    const numRings = 14;
    const pointsPerRing = 28;

    // Generate 3D Sphere Wireframe Vertices
    interface Point3D {
      x: number;
      y: number;
      z: number;
    }

    const vertices: Point3D[] = [];
    for (let i = 0; i < numRings; i++) {
      const phi = (Math.PI * (i + 1)) / (numRings + 1); // Elevation
      for (let j = 0; j < pointsPerRing; j++) {
        const theta = (2 * Math.PI * j) / pointsPerRing; // Azimuth
        vertices.push({
          x: sphereRadius * Math.sin(phi) * Math.cos(theta),
          y: sphereRadius * Math.cos(phi) * 0.65, // slightly flattened for perspective
          z: sphereRadius * Math.sin(phi) * Math.sin(theta),
        });
      }
    }

    // 3D Perspective Plane Grid Lines
    const gridCols = 24;
    const gridRows = 20;
    const gridSpacing = 70;
    let gridOffsetZ = 0;

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.62; // Center more towards right behind the video/card
      const centerY = height * 0.48;
      const fov = 480; // Field of view for deep 3D perspective

      // 1. Draw Deep 3D Perspective Ground Grid (recieves into distance)
      ctx.save();
      const horizonY = height * 0.28;
      gridOffsetZ = (gridOffsetZ + 0.4) % gridSpacing;

      // Draw Perspective Grid Lines converging to Horizon
      for (let i = -gridCols / 2; i <= gridCols / 2; i++) {
        const startX = centerX + i * gridSpacing * 3.8;
        const startY = height;
        const endX = centerX + i * gridSpacing * 0.35;
        const endY = horizonY;

        const grad = ctx.createLinearGradient(startX, startY, endX, endY);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.7)");
        grad.addColorStop(0.5, "rgba(15, 212, 192, 0.15)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0.0)");

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }

      // Draw Horizontal Grid Bars advancing forward in depth
      for (let j = 0; j < gridRows; j++) {
        const depth = j * gridSpacing + gridOffsetZ;
        const scale = fov / (fov + depth * 1.8);
        const y = horizonY + (height - horizonY) * Math.pow(j / gridRows, 1.8);
        const halfWidth = (width * 0.8) * Math.pow(j / gridRows, 1.6);

        const alpha = Math.sin((j / gridRows) * Math.PI) * 0.45;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha + 0.15})`;
        ctx.lineWidth = 1;
        ctx.moveTo(centerX - halfWidth, y);
        ctx.lineTo(centerX + halfWidth, y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Draw 360-Degree Rotating 3D Technology Wireframe Geometry
      rotationAngle += 0.006; // Continuous 360-degree rotation speed
      const cosY = Math.cos(rotationAngle);
      const sinY = Math.sin(rotationAngle);
      const cosX = Math.cos(0.38); // Fixed 3D tilt for perspective depth
      const sinX = Math.sin(0.38);

      // Project vertices to 2D screen coordinates
      const projected = vertices.map((v) => {
        // Rotate around Y axis (360 degrees)
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;

        // Tilt on X axis
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;

        // 3D Perspective Projection
        const scale = fov / (fov + z2 + 350);
        return {
          x: centerX + x1 * scale,
          y: centerY + y2 * scale,
          z: z2,
          scale,
        };
      });

      // Draw Wireframe Connecting Lines (Latitude rings)
      ctx.lineWidth = 1;
      for (let i = 0; i < numRings; i++) {
        ctx.beginPath();
        for (let j = 0; j < pointsPerRing; j++) {
          const idx = i * pointsPerRing + j;
          const nextIdx = i * pointsPerRing + ((j + 1) % pointsPerRing);
          const p1 = projected[idx];
          const p2 = projected[nextIdx];

          // Fade out back-facing lines for realistic 3D depth
          const avgZ = (p1.z + p2.z) / 2;
          const alpha = Math.max(0.04, Math.min(0.45, (avgZ + sphereRadius) / (2 * sphereRadius)));

          ctx.strokeStyle = avgZ > 0 
            ? `rgba(15, 212, 192, ${alpha * 0.8})` 
            : `rgba(255, 255, 255, ${alpha * 0.9})`;

          if (j === 0) {
            ctx.moveTo(p1.x, p1.y);
          } else {
            ctx.lineTo(p1.x, p1.y);
          }
          ctx.lineTo(p2.x, p2.y);
        }
        ctx.stroke();
      }

      // Draw Wireframe Connecting Lines (Longitude ribs)
      for (let j = 0; j < pointsPerRing; j += 2) {
        ctx.beginPath();
        for (let i = 0; i < numRings - 1; i++) {
          const idx1 = i * pointsPerRing + j;
          const idx2 = (i + 1) * pointsPerRing + j;
          const p1 = projected[idx1];
          const p2 = projected[idx2];

          const avgZ = (p1.z + p2.z) / 2;
          const alpha = Math.max(0.03, Math.min(0.35, (avgZ + sphereRadius) / (2 * sphereRadius)));
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;

          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
        ctx.stroke();
      }

      // Draw Glowing Technology Intersection Nodes on the front face
      for (let k = 0; k < projected.length; k += 3) {
        const p = projected[k];
        if (p.z > -sphereRadius * 0.2) {
          const nodeAlpha = Math.min(0.85, (p.z + sphereRadius * 0.5) / (1.5 * sphereRadius));
          
          // Outer subtle glow
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(15, 212, 192, ${nodeAlpha * 0.7})`;
          ctx.fill();

          // Core white bright center
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.2 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${nodeAlpha})`;
          ctx.fill();
        }
      }

      // 3. Subtle 360-Degree Orbital Outer Tech Rings
      ctx.save();
      const ringAngles = [rotationAngle * 1.2, -rotationAngle * 0.8];
      ringAngles.forEach((ang, rIdx) => {
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY,
          sphereRadius * (1.25 + rIdx * 0.15),
          sphereRadius * (0.45 + rIdx * 0.08),
          ang,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = rIdx === 0 
          ? "rgba(15, 212, 192, 0.22)" 
          : "rgba(255, 255, 255, 0.35)";
        ctx.setLineDash([8, 12]);
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);
      });
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* 3D Canvas Rendering rotating 360-degree white tech grid wireframe */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-85 mix-blend-multiply"
      />

      {/* Radial Depth Vignette: soft vignette to give intense 3D perspective depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_48%,transparent_35%,rgba(231,231,228,0.75)_80%,#e7e7e4_100%)]" />

      {/* Subtle Top & Bottom Fade */}
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#e7e7e4] to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#e7e7e4] to-transparent" />
    </div>
  );
}
