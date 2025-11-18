import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";

export default function ViewChapter() {
  const { id } = useParams();
  const [chapter, setChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("No chapter id provided.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await API.get(`/chapters/${id}`, { signal: controller.signal });
        if (cancelled) return;
        setChapter(res.data);
      } catch (err) {
        if (cancelled) return;
        if (err.name === "CanceledError" || err.name === "AbortError") return;
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Failed to load chapter. Try again."
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [id]);

  if (loading) return <div style={{ padding: 24 }}>Loading chapter...</div>;
  if (error) return <div style={{ padding: 24, color: "red" }}>{error}</div>;
  if (!chapter) return <div style={{ padding: 24 }}>No chapter found.</div>;

  return (
    <div style={{ padding: 20, fontFamily: "Inter, sans-serif", maxWidth: 900 }}>
      <h2 style={{ marginBottom: 12 }}>{chapter.title}</h2>
      <div style={{ fontSize: 13, color: "#666", marginBottom: 18 }}>
        {chapter.author ? `By ${chapter.author}` : null}
        {chapter.publishedAt && ` • ${new Date(chapter.publishedAt).toLocaleDateString()}`}
      </div>
      <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
        {chapter.content}
      </div>
    </div>
  );
}
