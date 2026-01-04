
import React, { useEffect, useRef } from 'react';
import { MOCK_TICKERS } from '../constants';

const FountainBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    window.addEventListener('resize', resize);
    resize();

    interface LightLine {
      offset: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      width: number;
      spread: number;
    }

    interface FloatingTicker {
      offset: number;
      y: number;
      symbol: string;
      price: string;
      change: number;
      speed: number;
      opacity: number;
      spread: number;
      fontSize: number;
    }

    // Initialize lines with 50% reduced speed
    const lines: LightLine[] = Array.from({ length: 80 }, () => ({
      offset: (Math.random() - 0.5) * 10,
      y: Math.random() * height,
      length: Math.random() * 200 + 100,
      speed: (Math.random() * 5 + 4) * 0.5, // Reduced speed
      opacity: Math.random() * 0.5 + 0.2,
      width: Math.random() * 1.5 + 0.5,
      spread: (Math.random() - 0.5) * 8,
    }));

    // Initialize tickers with 50% reduced speed
    const tickers: FloatingTicker[] = Array.from({ length: 45 }, () => {
      const data = MOCK_TICKERS[Math.floor(Math.random() * MOCK_TICKERS.length)];
      return {
        offset: (Math.random() - 0.5) * 5,
        y: Math.random() * height,
        symbol: data.symbol,
        price: data.price,
        change: data.change,
        speed: (Math.random() * 3 + 2) * 0.5, // Reduced speed
        opacity: Math.random() * 0.8 + 0.2,
        spread: (Math.random() - 0.5) * 10,
        fontSize: Math.floor(Math.random() * 4) + 11, // 11px to 14px
      };
    });

    const draw = () => {
      ctx.fillStyle = '#010409';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;

      // 1. Draw Light Lines (the streaks)
      lines.forEach((line) => {
        const progress = Math.max(0, 1 - (line.y / height));
        const curve = Math.pow(progress, 1.8) * line.spread * 150;
        const currentX = centerX + line.offset + curve;

        const gradient = ctx.createLinearGradient(currentX, line.y, currentX, line.y - line.length);
        const alpha = line.opacity * (1 - progress * 0.5);
        
        gradient.addColorStop(0, `rgba(6, 182, 212, 0)`);
        gradient.addColorStop(0.5, `rgba(34, 211, 238, ${alpha})`);
        gradient.addColorStop(1, `rgba(6, 182, 212, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = line.width;
        ctx.beginPath();
        ctx.moveTo(currentX, line.y);
        ctx.lineTo(currentX, line.y - line.length);
        ctx.stroke();

        line.y -= line.speed;
        if (line.y + line.length < 0) {
          line.y = height + 100;
          line.offset = (Math.random() - 0.5) * 10;
        }
      });

      // 2. Draw Tickers (the "fountain with numbers")
      tickers.forEach((ticker) => {
        const progress = Math.max(0, 1 - (ticker.y / height));
        const curve = Math.pow(progress, 1.6) * ticker.spread * 200;
        const currentX = centerX + ticker.offset + curve;
        
        const fadeOut = ticker.y < 200 ? ticker.y / 200 : 1;
        const currentOpacity = ticker.opacity * Math.max(0, fadeOut);

        ctx.font = `bold ${ticker.fontSize}px Inter`;
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity * 0.7})`;
        ctx.fillText(ticker.symbol, currentX, ticker.y);
        
        const color = ticker.change >= 0 ? '52, 211, 153' : '248, 113, 113';
        ctx.font = `${ticker.fontSize - 1}px Inter`;
        ctx.fillStyle = `rgba(${color}, ${currentOpacity})`;
        ctx.fillText(ticker.price, currentX, ticker.y + ticker.fontSize + 2);
        
        ticker.y -= ticker.speed;
        if (ticker.y < -50) {
          ticker.y = height + 100;
          ticker.offset = (Math.random() - 0.5) * 5;
          const data = MOCK_TICKERS[Math.floor(Math.random() * MOCK_TICKERS.length)];
          ticker.symbol = data.symbol;
          ticker.price = data.price;
          ticker.change = data.change;
        }
      });

      // 3. Central Source Glow
      const coreGlow = ctx.createRadialGradient(centerX, height, 0, centerX, height, 250);
      coreGlow.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      coreGlow.addColorStop(0.5, 'rgba(6, 182, 212, 0.1)');
      coreGlow.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(centerX - 250, height - 250, 500, 250);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default FountainBackground;
