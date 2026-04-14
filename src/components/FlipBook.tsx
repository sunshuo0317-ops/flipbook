"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";

const PAGE_W = 595;
const PAGE_H = 842;

interface PInfo {
  src: string;
  side: "full" | "left" | "right";
}

const allPages: PInfo[] = [];
allPages.push({ src: "/book/cover.png", side: "full" });
for (let i = 1; i <= 20; i++) {
  const n = String(i).padStart(2, "0");
  allPages.push({ src: "/book/" + n + ".png", side: "left" });
  allPages.push({ src: "/book/" + n + ".png", side: "right" });
}
if (allPages.length % 2 !== 0) {
  allPages.push({ src: "", side: "full" });
}

const Page = React.forwardRef<HTMLDivElement, { p: PInfo }>(
  function PageInner(props, ref) {
    const { p } = props;
    return (
      <div
        ref={ref}
        style={{
          width: PAGE_W,
          height: PAGE_H,
          overflow: "hidden",
          position: "relative",
          backgroundColor: p.src ? "#fff" : "#f5f5f5",
        }}
      >
        {p.src ? <PageImg src={p.src} side={p.side} /> : null}
      </div>
    );
  }
);

function PageImg({ src, side }: { src: string; side: string }) {
  if (side === "full") {
    return (
      <img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    );
  }
  return (
    <div
      style={{
        width: PAGE_W * 2,
        height: PAGE_H,
        position: "absolute",
        top: 0,
        left: side === "left" ? 0 : -PAGE_W,
      }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
}

export default function FlipBook() {
  const bookRef = useRef<any>(null);
  const [cur, setCur] = useState(0);
  const total = allPages.length;

  const onFlip = useCallback((e: any) => setCur(e.data), []);
  const next = useCallback(() => bookRef.current?.pageFlip()?.flipNext(), []);
  const prev = useCallback(() => bookRef.current?.pageFlip()?.flipPrev(), []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [next, prev]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e8f0f8 0%, #dce8f0 50%, #edf2f7 100%)",
        userSelect: "none",
      }}
    >
      <div style={{ transform: "scale(0.65)", transformOrigin: "center" }}>
        {/* @ts-expect-error react-pageflip types */}
        <HTMLFlipBook
          ref={bookRef}
          width={PAGE_W}
          height={PAGE_H}
          showCover={true}
          maxShadowOpacity={0.4}
          drawShadow={true}
          flippingTime={800}
          onFlip={onFlip}
          usePortrait={false}
          mobileScrollSupport={true}
          size="fixed"
          minWidth={PAGE_W}
          maxWidth={PAGE_W}
          minHeight={PAGE_H}
          maxHeight={PAGE_H}
          autoSize={false}
          style={{}}
        >
          {allPages.map((p, i) => (
            <Page key={i} p={p} />
          ))}
        </HTMLFlipBook>
      </div>
      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 20, color: "#5a7d8a", fontSize: 14, fontFamily: "system-ui, sans-serif" }}>
        <button onClick={prev} style={{ background: "none", border: "none", fontSize: 28, color: "#5a7d8a", opacity: cur === 0 ? 0.3 : 0.7, cursor: cur === 0 ? "default" : "pointer", padding: "4px 16px" }}>{"\u2039"}</button>
        <span style={{ minWidth: 80, textAlign: "center", opacity: 0.6 }}>
          {Math.floor(cur / 2) + 1} / {Math.ceil(total / 2)}
        </span>
        <button onClick={next} style={{ background: "none", border: "none", fontSize: 28, color: "#5a7d8a", opacity: cur >= total - 2 ? 0.3 : 0.7, cursor: cur >= total - 2 ? "default" : "pointer", padding: "4px 16px" }}>{"\u203A"}</button>
      </div>
    </div>
  );
}
