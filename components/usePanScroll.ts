"use client";

import { useCallback, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

/**
 * Lets a horizontally-scrollable element also be panned by mouse drag.
 * Touch is left alone entirely (native `touch-action: pan-x` scrolling is
 * already smooth and any pointer handling here would only fight it).
 */
export function usePanScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, startScroll: 0, pointerId: -1 });

  const onPointerDown = useCallback((e: ReactPointerEvent<T>) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    drag.current = { startX: e.clientX, startScroll: el.scrollLeft, pointerId: e.pointerId };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<T>) => {
      const el = ref.current;
      if (!el || !dragging || drag.current.pointerId !== e.pointerId) return;
      const dx = e.clientX - drag.current.startX;
      el.scrollLeft = drag.current.startScroll - dx;
    },
    [dragging],
  );

  const endDrag = useCallback((e: ReactPointerEvent<T>) => {
    const el = ref.current;
    if (el && drag.current.pointerId === e.pointerId) {
      el.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  }, []);

  return {
    ref,
    dragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerLeave: endDrag,
      onPointerCancel: endDrag,
    },
  };
}
