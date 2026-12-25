"use client";

import { useSyncExternalStore } from "react";

function subscribeToYearChange(onStoreChange) {
  const now = new Date();
  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const timeout = setTimeout(onStoreChange, nextYear.getTime() - now.getTime());
  return () => clearTimeout(timeout);
}

function getCurrentYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return null;
}

export default function Footer() {
  const year = useSyncExternalStore(subscribeToYearChange, getCurrentYear, getServerYear);

  return (
    <footer className="footer">
      <div className="container footer-content">
        <span>© {year ?? ""} Revina Chitra Sagita</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}