"use client";

import { useEffect, useState } from "react";

export function useNavHash() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    function syncHash() {
      setHash(window.location.hash);
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  function updateHashFromHref(href: string) {
    const hashIndex = href.indexOf("#");
    setHash(hashIndex >= 0 ? href.slice(hashIndex) : "");
  }

  return { hash, updateHashFromHref };
}

