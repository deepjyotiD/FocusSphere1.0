import { useEffect, useRef } from 'react';
import { useStore, MODES } from '@/store/useStore';
import styles from './Cursor.module.css';

const TRAIL_COLORS = ['#8B5CF6', '#a78bfa', '#06B6D4', '#c4b5fd', '#EC4899'];
const isMobile     = 'ontouchstart' in window;

/**
 * Custom cursor — desktop only. Renders nothing on touch devices.
 * Uses imperative DOM manipulation for 60fps performance.
 */
export function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const mode    = useStore(s => s.mode);

  useEffect(() => {
    if (isMobile) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let trailTick = 0, lastTX = 0, lastTY = 0;
    let rafId;

    /* Lagging ring */
    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      rafId = requestAnimationFrame(animRing);
    };
    animRing();

    /* Mouse move */
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
      glow.style.left = mx + 'px';
      glow.style.top  = my + 'px';
      spawnTrail(mx, my);
    };

    /* Particle trail */
    const spawnTrail = (x, y) => {
      const dx = x - lastTX, dy = y - lastTY;
      if (dx * dx + dy * dy < 80) return;
      lastTX = x; lastTY = y; trailTick++;

      const p    = document.createElement('div');
      p.className = styles.trail;
      const sz   = 3 + Math.random() * 5;
      const col  = TRAIL_COLORS[trailTick % TRAIL_COLORS.length];
      const ox   = (Math.random() - 0.5) * 16;
      const oy   = (Math.random() - 0.5) * 16;
      const dur  = (0.4 + Math.random() * 0.35).toFixed(2);
      p.style.cssText = `left:${x+ox}px;top:${y+oy}px;width:${sz}px;height:${sz}px;background:${col};animation-duration:${dur}s`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 750);
    };

    /* Click ripple */
    const onClick = (e) => {
      ['ripple', 'rippleFill'].forEach((cls, i) => {
        const el = document.createElement('div');
        el.className    = styles[cls];
        el.style.left   = e.clientX + 'px';
        el.style.top    = e.clientY + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), i === 0 ? 600 : 380);
      });
      dot.style.transform  = 'translate(-50%,-50%) scale(2.2)';
      ring.style.transform = 'translate(-50%,-50%) scale(1.5)';
      setTimeout(() => {
        dot.style.transform  = '';
        ring.style.transform = '';
      }, 180);
    };

    /* Hover state changes */
    const BTN = 'button,input,[role="button"],.taskItem';
    const TXT = 'input[type=text],input[type=range],textarea';

    const onEnterBtn = () => { dot.dataset.state  = 'btn'; ring.dataset.state = 'btn'; };
    const onLeaveBtn = () => { dot.dataset.state  = '';    ring.dataset.state = ''; };
    const onEnterTxt = () => { dot.dataset.state  = 'txt'; ring.dataset.state = 'txt'; };
    const onLeaveTxt = () => { dot.dataset.state  = '';    ring.dataset.state = ''; };

    const bindHover = () => {
      document.querySelectorAll(BTN).forEach(el => {
        if (el._cursorBound) return;
        el._cursorBound = true;
        el.addEventListener('mouseenter', onEnterBtn);
        el.addEventListener('mouseleave', onLeaveBtn);
      });
      document.querySelectorAll(TXT).forEach(el => {
        if (el._cursorBound) return;
        el._cursorBound = true;
        el.addEventListener('mouseenter', onEnterTxt);
        el.addEventListener('mouseleave', onLeaveTxt);
      });
    };
    bindHover();
    const observer = new MutationObserver(bindHover);
    observer.observe(document.body, { childList: true, subtree: true });

    const onLeave  = () => { dot.style.opacity = '0'; ring.style.opacity = '0'; };
    const onEnterDoc = () => { dot.style.opacity = '1'; ring.style.opacity = '1'; };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('click', onClick);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnterDoc);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnterDoc);
    };
  }, []);

  /* Glow color tracks mode */
  useEffect(() => {
    if (isMobile || !glowRef.current) return;
    const col = MODES[mode].color;
    glowRef.current.style.background = `radial-gradient(circle, ${col}22 0%, transparent 70%)`;
  }, [mode]);

  if (isMobile) return null;

  return (
    <>
      <div ref={dotRef}  className={styles.dot}  />
      <div ref={ringRef} className={styles.ring} />
      <div ref={glowRef} className={styles.glow} />
    </>
  );
}
