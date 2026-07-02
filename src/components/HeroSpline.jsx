import React, { useEffect, useRef } from 'react';

export default function HeroSpline() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = canvas.width;
    let height = canvas.height;

    // Resize handler
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      width = canvas.width;
      height = canvas.height;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Grid details
    const gridCols = 16;
    const gridRows = 16;
    const spacing = 22; // spacing between vertices
    const perspective = 300;

    // 3D camera angles
    let angleY = -0.5; // Yaw
    let angleX = 0.55;  // Pitch (isometric slant)
    
    let targetAngleY = -0.5;
    let targetAngleX = 0.55;
    
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let velocityY = 0;
    let velocityX = 0;

    // Mouse coordinates in canvas space
    let rawMouseX = -9999;
    let rawMouseY = -9999;

    // Wave animation clock
    let time = 0;

    // Mouse listeners
    const onMouseDown = (e) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      velocityY = 0;
      velocityX = 0;
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      // Track screen coords for 3D distortion
      rawMouseX = e.clientX - rect.left - rect.width / 2;
      rawMouseY = e.clientY - rect.top - rect.height / 2;

      if (isDragging) {
        const deltaX = e.clientX - lastMouseX;
        const deltaY = e.clientY - lastMouseY;
        
        targetAngleY += deltaX * 0.005;
        targetAngleX += deltaY * 0.005;
        
        velocityY = deltaX * 0.005;
        velocityX = deltaY * 0.005;
        
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
      } else {
        // Gentle hover parallax tilt
        targetAngleY = -0.5 + (rawMouseX / rect.width) * 0.3;
        targetAngleX = 0.55 + (rawMouseY / rect.height) * 0.3;
      }
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onMouseLeave = () => {
      isDragging = false;
      targetAngleX = 0.55;
      targetAngleY = -0.5;
      rawMouseX = -9999;
      rawMouseY = -9999;
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('mouseleave', onMouseLeave);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Spin physics damping
      if (!isDragging) {
        velocityY *= 0.95;
        velocityX *= 0.95;
        
        targetAngleY += velocityY;
        targetAngleX += velocityX;
      }

      angleY += (targetAngleY - angleY) * 0.08;
      angleX += (targetAngleX - angleX) * 0.08;

      // Limit pitch to prevent upside down flips
      targetAngleX = Math.max(0.1, Math.min(Math.PI / 2.2, targetAngleX));

      time += 0.035;

      // 1. Generate 3D grid points dynamically
      const points = [];
      const colOffset = ((gridCols - 1) * spacing) / 2;
      const rowOffset = ((gridRows - 1) * spacing) / 2;

      for (let r = 0; r < gridRows; r++) {
        points[r] = [];
        for (let c = 0; c < gridCols; c++) {
          // Centered grid coordinate positions
          const x3d = c * spacing - colOffset;
          const z3d = r * spacing - rowOffset;

          // Wave propagation math (Sine wave radiating from center)
          const distFromCenter = Math.sqrt(x3d * x3d + z3d * z3d);
          let y3d = Math.sin(distFromCenter * 0.045 - time) * 16;

          // Mouse coordinate displacement (gauusian ripple effect)
          // To estimate projected mouse coordinates, we measure relative distance on the 2D plane
          if (rawMouseX !== -9999) {
            // Apply camera rotations to baseline (x3d, 0, z3d) to see where it projects
            const cosY = Math.cos(angleY);
            const sinY = Math.sin(angleY);
            const rx1 = x3d * cosY - z3d * sinY;
            const rz1 = x3d * sinY + z3d * cosY;

            const cosX = Math.cos(angleX);
            const sinX = Math.sin(angleX);
            const ry2 = - rz1 * sinX;
            const rz2 = rz1 * cosX;

            const scale = perspective / (perspective + rz2);
            const screenX = rx1 * scale;
            const screenY = ry2 * scale;

            // Calculate distance to projected mouse
            const dx = screenX - rawMouseX;
            const dy = screenY - rawMouseY;
            const mouseDist = Math.sqrt(dx * dx + dy * dy);

            // Pull points up or down based on proximity to pointer
            if (mouseDist < 80) {
              const force = (1 - mouseDist / 80) * 18;
              y3d += Math.cos(time * 2.5) * force;
            }
          }

          // Apply rotation around Y (Yaw)
          const cosY = Math.cos(angleY);
          const sinY = Math.sin(angleY);
          const rx1 = x3d * cosY - z3d * sinY;
          const rz1 = x3d * sinY + z3d * cosY;

          // Apply rotation around X (Pitch)
          const cosX = Math.cos(angleX);
          const sinX = Math.sin(angleX);
          const ry2 = y3d * cosX - rz1 * sinX;
          const rz2 = y3d * sinX + rz1 * cosX;

          // Project to 2D
          const scale = perspective / (perspective + rz2);
          points[r][c] = {
            x: centerX + rx1 * scale,
            y: centerY + ry2 * scale,
            z: rz2,
            yVal: y3d // Save height for coloring
          };
        }
      }

      // 2. Draw Grid Lines (connecting horizontal and vertical segments)
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          const p = points[r][c];
          const depthFactor = (p.z + 160) / 320; // 0 (front) to 1 (back)

          // Connect to right neighbor
          if (c < gridCols - 1) {
            const pRight = points[r][c + 1];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pRight.x, pRight.y);

            // Coloring based on height (peaks glow purple, valleys fade to dark)
            const avgY = (p.yVal + pRight.yVal) / 2;
            const glowVal = Math.max(0, Math.min(255, Math.floor(100 + avgY * 6)));
            
            ctx.strokeStyle = `rgba(124, 58, 237, ${(0.12 + (1 - depthFactor) * 0.42) * (0.35 + glowVal / 280)})`;
            ctx.lineWidth = 0.5 + (1 - depthFactor) * 0.8;
            ctx.stroke();
          }

          // Connect to bottom neighbor
          if (r < gridRows - 1) {
            const pBottom = points[r + 1][c];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pBottom.x, pBottom.y);

            const avgY = (p.yVal + pBottom.yVal) / 2;
            const glowVal = Math.max(0, Math.min(255, Math.floor(100 + avgY * 6)));

            ctx.strokeStyle = `rgba(124, 58, 237, ${(0.12 + (1 - depthFactor) * 0.42) * (0.35 + glowVal / 280)})`;
            ctx.lineWidth = 0.5 + (1 - depthFactor) * 0.8;
            ctx.stroke();
          }
        }
      }

      // 3. Highlight critical intersections (Pulse nodes)
      for (let r = 0; r < gridRows; r += 2) {
        for (let c = 0; c < gridCols; c += 2) {
          const p = points[r][c];
          const depthFactor = (p.z + 160) / 320;
          
          if (p.yVal > 8) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2 + (1 - depthFactor) * 2, 0, Math.PI * 2);
            ctx.fillStyle = '#7c3aed';
            ctx.shadowColor = 'rgba(124, 58, 237, 0.35)';
            ctx.shadowBlur = 3 + (1 - depthFactor) * 4;
            ctx.fill();
            ctx.shadowBlur = 0;
          } else if (p.yVal < -8) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.5 + (1 - depthFactor) * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(139, 92, 246, 0.5)';
            ctx.fill();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div className="hero-visual w-full h-[400px] lg:h-[620px] overflow-hidden bg-transparent flex items-center justify-center select-none relative">
      {/* Dynamic Backlight Glows */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-[#8b5cf6]/14 blur-[120px] pointer-events-none" />
      <div className="absolute w-[250px] h-[250px] rounded-full bg-[#7c3aed]/10 blur-[100px] pointer-events-none translate-x-[50px] -translate-y-[30px]" />
      
      <canvas 
        ref={canvasRef} 
        className="w-full h-full max-w-[550px] max-h-[550px] cursor-grab active:cursor-grabbing relative z-10"
      />
    </div>
  );
}
