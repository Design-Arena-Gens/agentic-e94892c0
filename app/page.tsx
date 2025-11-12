'use client';

import { useEffect, useRef } from 'react';

export default function ShivaTandav() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to window size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system for lightning and dust
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      type: 'lightning' | 'dust' | 'spark';
      color: string;
    }

    const particles: Particle[] = [];
    let animationFrame: number;

    // Lightning bolt data
    interface Lightning {
      points: { x: number; y: number }[];
      life: number;
      maxLife: number;
      width: number;
    }

    const lightningBolts: Lightning[] = [];

    // Snake eyes glow
    interface SnakeEye {
      x: number;
      y: number;
      glowIntensity: number;
      pulseSpeed: number;
    }

    const snakeEyes: SnakeEye[] = [];

    // Initialize snake eyes
    const initSnakeEyes = () => {
      snakeEyes.push(
        { x: canvas.width * 0.42, y: canvas.height * 0.25, glowIntensity: 0, pulseSpeed: 0.05 },
        { x: canvas.width * 0.46, y: canvas.height * 0.25, glowIntensity: Math.PI, pulseSpeed: 0.05 }
      );
    };

    // Create lightning bolt
    const createLightning = () => {
      const startX = canvas.width * (0.3 + Math.random() * 0.4);
      const startY = 0;
      const endY = canvas.height;
      const points: { x: number; y: number }[] = [{ x: startX, y: startY }];

      let currentX = startX;
      let currentY = startY;
      const segments = 20 + Math.floor(Math.random() * 15);

      for (let i = 0; i < segments; i++) {
        currentY += (endY - startY) / segments;
        currentX += (Math.random() - 0.5) * 100;
        points.push({ x: currentX, y: currentY });
      }

      lightningBolts.push({
        points,
        life: 0,
        maxLife: 15 + Math.random() * 10,
        width: 2 + Math.random() * 3
      });
    };

    // Create particles
    const createParticles = (x: number, y: number, count: number, type: 'lightning' | 'dust' | 'spark') => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = type === 'dust' ? 1 + Math.random() * 3 : 3 + Math.random() * 5;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: type === 'dust' ? 2 + Math.random() * 4 : 1 + Math.random() * 3,
          life: 0,
          maxLife: 30 + Math.random() * 40,
          type,
          color: type === 'lightning' ? `rgba(100, 200, 255, ${0.5 + Math.random() * 0.5})` :
                 type === 'spark' ? `rgba(255, 200, 50, ${0.7 + Math.random() * 0.3})` :
                 `rgba(150, 130, 100, ${0.3 + Math.random() * 0.4})`
        });
      }
    };

    // Create dust storms
    const createDustStorm = () => {
      const centerX = canvas.width * 0.5;
      const centerY = canvas.height * 0.7;
      const radius = 150 + Math.random() * 100;

      for (let i = 0; i < 5; i++) {
        const angle = Math.random() * Math.PI * 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        createParticles(x, y, 8, 'dust');
      }
    };

    // Draw divine Shiva figure
    const drawShiva = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Dark atmospheric background with vortex
      const bgGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, canvas.width * 0.8);
      bgGradient.addColorStop(0, 'rgba(10, 5, 25, 0.95)');
      bgGradient.addColorStop(0.5, 'rgba(15, 10, 35, 0.9)');
      bgGradient.addColorStop(1, 'rgba(5, 0, 15, 1)');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Divine aura
      ctx.save();
      const auraGradient = ctx.createRadialGradient(centerX, centerY * 0.9, 0, centerX, centerY * 0.9, 350);
      auraGradient.addColorStop(0, 'rgba(100, 50, 200, 0.4)');
      auraGradient.addColorStop(0.5, 'rgba(50, 100, 255, 0.2)');
      auraGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = auraGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Shiva's silhouette - powerful stance
      ctx.save();
      ctx.shadowColor = 'rgba(100, 150, 255, 0.8)';
      ctx.shadowBlur = 40;

      // Head with third eye glow
      ctx.beginPath();
      ctx.arc(centerX, centerY * 0.6, 50, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(20, 20, 40, 0.9)';
      ctx.fill();

      // Third eye - divine glow
      ctx.beginPath();
      ctx.arc(centerX, centerY * 0.55, 8, 0, Math.PI * 2);
      const eyeGradient = ctx.createRadialGradient(centerX, centerY * 0.55, 0, centerX, centerY * 0.55, 15);
      eyeGradient.addColorStop(0, 'rgba(255, 200, 100, 1)');
      eyeGradient.addColorStop(0.5, 'rgba(255, 100, 50, 0.8)');
      eyeGradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
      ctx.fillStyle = eyeGradient;
      ctx.fill();

      // Jata (matted hair) with cosmic energy
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const length = 60 + Math.random() * 40;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY * 0.6);
        ctx.lineTo(
          centerX + Math.cos(angle) * length,
          centerY * 0.6 + Math.sin(angle) * length - 80
        );
        ctx.strokeStyle = `rgba(30, 30, 60, ${0.7 + Math.random() * 0.3})`;
        ctx.lineWidth = 8 + Math.random() * 4;
        ctx.stroke();
      }

      // Crescent moon in hair
      ctx.beginPath();
      ctx.arc(centerX + 40, centerY * 0.45, 20, 0.2, Math.PI - 0.2);
      ctx.strokeStyle = 'rgba(220, 220, 255, 0.9)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Body - powerful torso
      ctx.fillStyle = 'rgba(25, 25, 50, 0.85)';
      ctx.fillRect(centerX - 60, centerY * 0.7, 120, 200);

      // Arms in Tandav pose
      ctx.save();
      // Right arm raised
      ctx.translate(centerX + 60, centerY * 0.8);
      ctx.rotate(-Math.PI / 3);
      ctx.fillRect(0, 0, 30, 120);
      ctx.restore();

      // Left arm extended
      ctx.save();
      ctx.translate(centerX - 60, centerY * 0.8);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-30, 0, 30, 100);
      ctx.restore();

      // Trishul (trident) in hand
      ctx.strokeStyle = 'rgba(200, 200, 220, 0.9)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(centerX - 150, centerY * 0.7);
      ctx.lineTo(centerX - 150, centerY * 1.2);
      ctx.stroke();

      // Trident prongs
      ctx.beginPath();
      ctx.moveTo(centerX - 160, centerY * 0.7);
      ctx.lineTo(centerX - 150, centerY * 0.6);
      ctx.lineTo(centerX - 140, centerY * 0.7);
      ctx.moveTo(centerX - 150, centerY * 0.6);
      ctx.lineTo(centerX - 150, centerY * 0.65);
      ctx.stroke();

      // Damaru (drum) in other hand
      ctx.fillStyle = 'rgba(150, 100, 50, 0.8)';
      ctx.beginPath();
      ctx.arc(centerX + 140, centerY * 0.75, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX + 140, centerY * 0.85, 15, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Snake on shoulders - with glowing eyes
      ctx.save();
      ctx.strokeStyle = 'rgba(100, 200, 100, 0.7)';
      ctx.lineWidth = 12;

      // Snake body curve
      ctx.beginPath();
      ctx.moveTo(centerX - 80, centerY * 0.7);
      ctx.quadraticCurveTo(centerX - 40, centerY * 0.65, centerX, centerY * 0.68);
      ctx.quadraticCurveTo(centerX + 40, centerY * 0.71, centerX + 80, centerY * 0.7);
      ctx.stroke();

      // Snake head
      ctx.beginPath();
      ctx.arc(centerX + 90, centerY * 0.68, 15, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(80, 180, 80, 0.8)';
      ctx.fill();

      // Hood patterns
      for (let i = 0; i < 5; i++) {
        const hoodX = centerX + 70 + i * 10;
        const hoodY = centerY * 0.6;
        ctx.beginPath();
        ctx.arc(hoodX, hoodY, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(150, 220, 150, 0.5)';
        ctx.fill();
      }

      ctx.restore();
    };

    // Animation loop
    let time = 0;
    const animate = () => {
      time++;

      drawShiva();

      // Draw snake eyes with blue divine glow
      snakeEyes.forEach(eye => {
        eye.glowIntensity += eye.pulseSpeed;
        const intensity = (Math.sin(eye.glowIntensity) + 1) / 2;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 150, 255, 1)';
        ctx.shadowBlur = 20 + intensity * 30;

        const eyeGradient = ctx.createRadialGradient(eye.x, eye.y, 0, eye.x, eye.y, 12);
        eyeGradient.addColorStop(0, `rgba(100, 200, 255, ${0.9 + intensity * 0.1})`);
        eyeGradient.addColorStop(0.5, `rgba(50, 150, 255, ${0.7 + intensity * 0.3})`);
        eyeGradient.addColorStop(1, 'rgba(0, 100, 255, 0)');

        ctx.beginPath();
        ctx.arc(eye.x, eye.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = eyeGradient;
        ctx.fill();

        // Pupil
        ctx.beginPath();
        ctx.arc(eye.x, eye.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 240, 255, ${0.9 + intensity * 0.1})`;
        ctx.fill();

        ctx.restore();
      });

      // Generate lightning periodically
      if (Math.random() < 0.05) {
        createLightning();
      }

      // Draw lightning bolts
      lightningBolts.forEach((bolt, index) => {
        bolt.life++;
        const alpha = 1 - bolt.life / bolt.maxLife;

        if (bolt.life >= bolt.maxLife) {
          lightningBolts.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.shadowColor = 'rgba(100, 200, 255, 0.8)';
        ctx.shadowBlur = 20;
        ctx.strokeStyle = `rgba(150, 220, 255, ${alpha * 0.9})`;
        ctx.lineWidth = bolt.width;
        ctx.lineCap = 'round';

        ctx.beginPath();
        bolt.points.forEach((point, i) => {
          if (i === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();

        // Inner bright core
        ctx.strokeStyle = `rgba(220, 240, 255, ${alpha})`;
        ctx.lineWidth = bolt.width / 2;
        ctx.beginPath();
        bolt.points.forEach((point, i) => {
          if (i === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();

        ctx.restore();

        // Create sparks along lightning
        if (bolt.life < 5 && Math.random() < 0.3) {
          const randomPoint = bolt.points[Math.floor(Math.random() * bolt.points.length)];
          createParticles(randomPoint.x, randomPoint.y, 3, 'spark');
        }
      });

      // Generate dust storms
      if (Math.random() < 0.08) {
        createDustStorm();
      }

      // Update and draw particles
      particles.forEach((p, index) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // gravity for dust
        p.vx *= 0.98; // air resistance

        if (p.life >= p.maxLife) {
          particles.splice(index, 1);
          return;
        }

        const alpha = 1 - p.life / p.maxLife;

        ctx.save();
        if (p.type === 'lightning' || p.type === 'spark') {
          ctx.shadowColor = p.type === 'lightning' ? 'rgba(100, 200, 255, 0.8)' : 'rgba(255, 200, 50, 0.8)';
          ctx.shadowBlur = 10;
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Ambient energy sparks around Shiva
      if (Math.random() < 0.15) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 200 + Math.random() * 150;
        const x = canvas.width / 2 + Math.cos(angle) * distance;
        const y = canvas.height / 2 + Math.sin(angle) * distance;
        createParticles(x, y, 2, 'spark');
      }

      animationFrame = requestAnimationFrame(animate);
    };

    initSnakeEyes();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      background: '#000',
      position: 'relative'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%'
        }}
      />
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(200, 200, 255, 0.9)',
        fontSize: '28px',
        fontWeight: 'bold',
        textShadow: '0 0 20px rgba(100, 150, 255, 0.8), 0 0 40px rgba(100, 150, 255, 0.5)',
        fontFamily: 'system-ui, sans-serif',
        textAlign: 'center',
        zIndex: 10,
        pointerEvents: 'none'
      }}>
        ॐ नमः शिवाय ॐ
      </div>
      <div style={{
        position: 'absolute',
        bottom: '30px',
        right: '30px',
        color: 'rgba(150, 150, 200, 0.7)',
        fontSize: '14px',
        fontFamily: 'system-ui, sans-serif',
        textShadow: '0 0 10px rgba(100, 150, 255, 0.5)',
        zIndex: 10,
        pointerEvents: 'none'
      }}>
        8K HDR Cinematic
      </div>
    </div>
  );
}
