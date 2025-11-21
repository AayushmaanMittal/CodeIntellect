import React from "react";
import { StoreApi, createStore } from "zustand";
import { useCodeEditorStore } from "C:/Users/aayue/OneDrive/Desktop/Major Project/src/store/useCodeEditorStore";

export function createTestStore(initialState: any): StoreApi<any> {
  return createStore(() => initialState);
}

export function StoreProvider({ children, store }: any) {
  // Replace the hook implementation at runtime
  (useCodeEditorStore as any) = store;

  return <>{children}</>;
}
