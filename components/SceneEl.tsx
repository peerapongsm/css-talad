"use client";

import type { CSSProperties, ReactNode } from "react";
import { getSceneElement } from "@/lib/sceneData";
import { useSceneContext } from "./SceneContext";

interface SceneElProps {
  id: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  /** adds a subtle hover/focus scale — for elements with no bespoke animation */
  scaleOnHover?: boolean;
}

/**
 * Wraps one interactive scene piece: shows a Thai name tooltip on
 * hover/focus (pure CSS via ::after + attr(data-label)), and — while
 * "ดูโค้ด" mode is on — turns clicks into opening the code popup for this
 * element's registry entry instead.
 */
export default function SceneEl({ id, className, style, children, scaleOnHover }: SceneElProps) {
  const info = getSceneElement(id);
  const { codeMode, openPopup } = useSceneContext();

  return (
    <div
      className={`scene-el${scaleOnHover ? " el-scale" : ""}${className ? ` ${className}` : ""}`}
      style={style}
      data-el-id={id}
      data-label={info?.label ?? id}
      tabIndex={0}
      role="button"
      aria-label={info?.label ?? id}
      onClick={() => {
        if (codeMode) openPopup(id);
      }}
      onKeyDown={(e) => {
        if (codeMode && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          openPopup(id);
        }
      }}
    >
      {children}
    </div>
  );
}
