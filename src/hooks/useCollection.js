"use client";

import { useEffect, useState } from "react";
import { getCollection } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase";
import { uniqueByPortfolioIdentity } from "@/lib/utils";

export function useCollection(collectionName, { orderBy, direction, dedupe = true } = {}) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);
  const key = JSON.stringify([collectionName, orderBy, direction, dedupe, revision]);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let active = true;
    getCollection(collectionName, { orderBy, direction })
      .then((rows) => {
        if (!active) return;
        const items = dedupe ? uniqueByPortfolioIdentity(rows) : rows;
        setResult({ key, items, error: "" });
      })
      .catch((err) => {
        if (!active) return;
        console.error(`Could not load ${collectionName}`, err);
        setResult({ key, items: [], error: "Please check your connection and try again." });
      });
    return () => { active = false; };
  }, [key, collectionName, orderBy, direction, dedupe]);

  const current = result?.key === key ? result : null;
  return {
    items: current?.items ?? [],
    loading: isFirebaseConfigured && !current,
    error: current?.error ?? "",
    reload: () => setRevision((value) => value + 1)
  };
}
