"use client";

import { createContext, useContext, useMemo } from "react";

const AvailablePhotosContext = createContext<Set<string>>(new Set());

/** Disponibiliza, no cliente, o conjunto de fotos que existem em /public/photos. */
export function PhotosProvider({
  available,
  children,
}: {
  available: string[];
  children: React.ReactNode;
}) {
  const set = useMemo(() => new Set(available), [available]);
  return (
    <AvailablePhotosContext.Provider value={set}>
      {children}
    </AvailablePhotosContext.Provider>
  );
}

export function useAvailablePhotos(): Set<string> {
  return useContext(AvailablePhotosContext);
}
