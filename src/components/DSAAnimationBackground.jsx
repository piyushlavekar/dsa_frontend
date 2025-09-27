// src/components/DSAAnimationBackground.jsx
import React, { useRef, useEffect } from "react";

const DSAAnimationBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // ===== Base particle network settings =====
    const NODE_COUNT = 30;
    const NODE_RADIUS = 3;
    const EDGE_THRESHOLD = 150;
    const TRAVERSAL_SPEED = 2000;

    let nodes = [];
    let edges = [];

    // ===== Helper for random velocity =====
    const randVel = () => (Math.random() - 0.5) * 0.4;

    // ===== Chapter Draw Functions =====
    const drawArray = (ctx, x, y) => {
      ctx.strokeStyle = "#38bdf8";
      const w = 20, h = 20;
      for (let i = 0; i < 6; i++) ctx.strokeRect(x + i * (w + 2), y, w, h);
    };

    const drawLinkedList = (ctx, x, y) => {
      ctx.strokeStyle = "#f472b6";
      const w = 25, h = 20;
      for (let i = 0; i < 4; i++) {
        ctx.strokeRect(x + i * (w + 30), y, w, h);
        ctx.beginPath();
        ctx.moveTo(x + w + i * (w + 30), y + h / 2);
        ctx.lineTo(x + w + 20 + i * (w + 30), y + h / 2);
        ctx.stroke();
      }
    };

    const drawStack = (ctx, x, y) => {
      ctx.strokeStyle = "#22c55e";
      const w = 30, h = 20;
      for (let i = 0; i < 5; i++) ctx.strokeRect(x, y - i * (h + 2), w, h);
    };

    const drawQueue = (ctx, x, y) => {
      ctx.strokeStyle = "#facc15";
      const w = 25, h = 20;
      for (let i = 0; i < 6; i++) ctx.strokeRect(x + i * (w + 2), y, w, h);
    };

    const drawTree = (ctx, x, y) => {
      ctx.strokeStyle = "#a855f7";
      const r = 8;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      [[-30, 30], [30, 30]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + r);
        ctx.lineTo(x + dx, y + dy - r);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    const drawGraph = (ctx, x, y) => {
      ctx.strokeStyle = "#ef4444";
      const pts = [
        [x, y],
        [x + 30, y - 20],
        [x + 40, y + 20],
        [x + 15, y + 35]
      ];
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
      }
      pts.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    const drawDynamicProgramming = (ctx, x, y) => {
      ctx.strokeStyle = "#38bdf8";
      ctx.fillStyle = "rgba(56,189,248,0.15)";
      const size = 18;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          ctx.strokeRect(x + c * size, y + r * size, size, size);
        }
      }
    };

    const drawRecursionTree = (ctx, x, y) => {
      ctx.strokeStyle = "#f59e0b";
      const r = 6;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      [-30, 30].forEach(dx => {
        ctx.beginPath();
        ctx.moveTo(x, y + r);
        ctx.lineTo(x + dx, y + 25);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + dx, y + 25, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      [-50, -10, 10, 50].forEach((dx,i) => {
        const parentX = i<2 ? x-30 : x+30;
        const parentY = y+25;
        const childX  = parentX + dx/2;
        const childY  = y + 50;
        ctx.beginPath();
        ctx.moveTo(parentX, parentY + r);
        ctx.lineTo(childX, childY - r);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(childX, childY, r, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    const drawSorting = (ctx, x, y) => {
      ctx.fillStyle = "#4ade80";
      const bars = [10, 25, 15, 30, 20];
      bars.forEach((h, i) => {
        ctx.fillRect(x + i * 8, y + (30 - h), 6, h);
      });
    };

    const drawSearching = (ctx, x, y) => {
      ctx.strokeStyle = "#f87171";
      ctx.strokeRect(x, y, 80, 20);
      ctx.beginPath();
      ctx.moveTo(x + 40, y);
      ctx.lineTo(x + 40, y + 20);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 40, y + 10, 12, 0, Math.PI * 2);
      ctx.stroke();
    };

    // List of all chapters to float
    const chapters = [
      drawArray,
      drawLinkedList,
      drawStack,
      drawQueue,
      drawTree,
      drawGraph,
      drawDynamicProgramming,
      drawRecursionTree,
      drawSorting,
      drawSearching
    ];

    const chapterObjs = [];
    const DIAGRAM_SIZE = 100;

    const setup = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;

      // base nodes
      nodes = [];
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: randVel(),
          vy: randVel(),
          color: "rgba(255,255,255,0.2)"
        });
      }

      // edges
      edges = [];
      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (dist < EDGE_THRESHOLD) edges.push({ from: nodes[i], to: nodes[j] });
        }
      }

      // floating chapter diagrams
      chapterObjs.length = 0;
      chapters.forEach(drawFn => {
        chapterObjs.push({
          draw: drawFn,
          x: Math.random() * (canvas.width - DIAGRAM_SIZE),
          y: Math.random() * (canvas.height - DIAGRAM_SIZE),
          vx: randVel(),
          vy: randVel()
        });
      });
    };

    const resizeObserver = new ResizeObserver(setup);
    resizeObserver.observe(canvas.parentElement);
    setup();

    // traversal highlight
    let currentNodeIndex = 0;
    const traversalInterval = setInterval(() => {
      nodes[currentNodeIndex].color = "rgba(255,255,255,0.2)";
      currentNodeIndex = (currentNodeIndex + 1) % NODE_COUNT;
      nodes[currentNodeIndex].color = "rgba(56,189,248,1)";
    }, TRAVERSAL_SPEED);

    let animationFrameId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // base nodes
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, NODE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      });

      edges.forEach(e => {
        const dist = Math.hypot(e.from.x - e.to.x, e.from.y - e.to.y);
        const op = 1 - dist / EDGE_THRESHOLD;
        ctx.beginPath();
        ctx.moveTo(e.from.x, e.from.y);
        ctx.lineTo(e.to.x, e.to.y);
        ctx.strokeStyle = `rgba(255,255,255,${op * 0.1})`;
        ctx.stroke();
      });

      // chapter diagrams
      chapterObjs.forEach(obj => {
        obj.x += obj.vx;
        obj.y += obj.vy;
        if (obj.x < 0 || obj.x > canvas.width - DIAGRAM_SIZE) obj.vx *= -1;
        if (obj.y < 0 || obj.y > canvas.height - DIAGRAM_SIZE) obj.vy *= -1;
        obj.draw(ctx, obj.x, obj.y);
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(traversalInterval);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 0
      }}
    />
  );
};

export default DSAAnimationBackground;
