import React, { useEffect, useState } from "react";
import API from "../utils/api";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export default function Memories({ token }) {
  const [items, setItems] = useState([]);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // load memories (server first, fallback to localStorage)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setError("");
      try {
        const res = await API.get("/memories");
        if (cancelled) return;
        setItems(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        // fallback to structured localStorage (array of { id, img, note, date })
        const s = JSON.parse(localStorage.getItem("memories") || "[]");
        setItems(s);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  // preview selected file
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    let mounted = true;
    fileToDataUrl(file)
      .then((d) => mounted && setPreview(d))
      .catch(() => mounted && setPreview(null));
    return () => {
      mounted = false;
    };
  }, [file]);

  const upload = async () => {
    setError("");
    if (!file) return setError("Please pick an image to upload.");
    setLoading(true);
    try {
      // try server upload with FormData
      const fd = new FormData();
      fd.append("image", file);
      fd.append("note", note || "");
      const res = await API.post("/memories", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // server should return the new list or the created item
      if (Array.isArray(res.data)) {
        setItems(res.data);
      } else if (res.data && res.data.id) {
        setItems((prev) => [res.data, ...prev]);
      } else {
        // re-fetch as a fallback
        const list = await API.get("/memories");
        setItems(Array.isArray(list.data) ? list.data : []);
      }

      setFile(null);
      setNote("");
    } catch (err) {
      // fallback: save base64 into localStorage and update state
      try {
        const dataUrl = await fileToDataUrl(file);
        const arr = JSON.parse(localStorage.getItem("memories") || "[]");
        const item = {
          id: Date.now(),
          img: dataUrl,
          note: note || "",
          date: new Date().toISOString(),
          _local: true,
        };
        arr.unshift(item);
        localStorage.setItem("memories", JSON.stringify(arr));
        setItems(arr);
        setFile(null);
        setNote("");
      } catch (e) {
        setError("Upload failed. Try a smaller image or check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  const removeLocal = (id) => {
    const arr = JSON.parse(localStorage.getItem("memories") || "[]");
    const filtered = arr.filter((x) => x.id !== id);
    localStorage.setItem("memories", JSON.stringify(filtered));
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const styles = {
    container: { padding: 24, background: "#F8D7E3", minHeight: "80vh", borderRadius: 12 },
    card: { background: "#FFF8FC", padding: 12, borderRadius: 12, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" },
    img: { width: "100%", borderRadius: 10, marginBottom: 8, objectFit: "cover" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 18 },
  };

  return (
    <div style={styles.container}>
      <h2 style={{ color: "#7B4DAA", marginBottom: 8 }}>Memories</h2>

      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            style={{ display: "block", marginBottom: 8 }}
          />
          {preview ? (
            <img src={preview} alt="preview" style={{ width: 120, height: 80, objectFit: "cover", borderRadius: 8, marginBottom: 8 }} />
          ) : null}
          <input
            placeholder="Add a note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ display: "block", width: "100%", padding: 8, borderRadius: 8, border: "1px solid #E3D7F8" }}
          />
        </div>

        <div>
          <button
            onClick={upload}
            disabled={loading}
            style={{
              padding: "10px 14px",
              background: loading ? "#c6b6e6" : "#7B4DAA",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>

      {error && <div style={{ color: "red", marginTop: 12 }}>{error}</div>}

      <div style={styles.grid}>
        {items.length === 0 && <div style={styles.card}>No memories yet. Upload one ❤️</div>}
        {items.map((it) => (
          <div key={it.id} style={styles.card}>
            {it.img && <img src={it.img} alt="mem" style={styles.img} />}
            <div style={{ fontSize: 14, color: "#7B4DAA" }}>{it.note}</div>
            <div style={{ fontSize: 12, color: "#999", marginTop: 6 }}>
              {new Date(it.date || it._created || Date.now()).toLocaleString()}
              {it._local ? " • (saved locally)" : ""}
            </div>
            {it._local && (
              <div style={{ marginTop: 8 }}>
                <button onClick={() => removeLocal(it.id)} style={{ padding: "6px 8px", borderRadius: 8 }}>
                  Remove local
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
