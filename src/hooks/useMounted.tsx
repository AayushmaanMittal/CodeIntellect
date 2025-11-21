"use client";
import { useEffect, useState } from "react";

// Checks if component is mounted
const useMounted = () => {
  // Initialize mounted state to false (component hasn't mounted yet)
  const [mounted, setMounted] = useState(false);

  // Set mounted to true after the initial render
  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
};

export default useMounted;