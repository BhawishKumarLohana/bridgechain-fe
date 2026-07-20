"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getTokenSnapshot() {
  return localStorage.getItem("bridgechain_token");
}

function getRoleSnapshot() {
  return localStorage.getItem("bridgechain_role");
}

function getServerSnapshot() {
  return null;
}

export function useToken() {
  return useSyncExternalStore(subscribe, getTokenSnapshot, getServerSnapshot);
}

export function useRole() {
  return useSyncExternalStore(subscribe, getRoleSnapshot, getServerSnapshot);
}