"use client";

import { createContext, useContext } from "react";

export interface SceneContextValue {
  codeMode: boolean;
  openPopup: (id: string) => void;
}

export const SceneContext = createContext<SceneContextValue>({
  codeMode: false,
  openPopup: () => {},
});

export function useSceneContext(): SceneContextValue {
  return useContext(SceneContext);
}
