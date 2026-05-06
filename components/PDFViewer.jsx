"use client";

import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist/build/pdf.min.mjs";

export default function PDFViewer({ url }) {
  const canvasRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    let renderTask = null;
    let isCancelled = false;

    const renderPdf = async () => {
      try {
        setLoading(true);
        setError(false);
        const loadingTask = pdfjsLib.getDocument(url);
        const pdf = await loadingTask.promise;
        if (isCancelled) return;

        const page = await pdf.getPage(1);
        if (isCancelled) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        const viewport = page.getViewport({ scale: 1.0 });
        const desiredWidth = canvas.parentElement.clientWidth || 300;
        const scale = desiredWidth / viewport.width;
        const scaledViewport = page.getViewport({ scale });

        canvas.height = scaledViewport.height;
        canvas.width = scaledViewport.width;

        const renderContext = {
          canvasContext: context,
          viewport: scaledViewport,
        };

        renderTask = page.render(renderContext);
        await renderTask.promise;
        
        if (!isCancelled) setLoading(false);
      } catch (err) {
        if (!isCancelled) {
          console.error("Error rendering PDF:", err);
          setError(true);
          setLoading(false);
        }
      }
    };

    renderPdf();

    return () => {
      isCancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [url]);

  return (
    <div className="relative w-full bg-wm-black flex items-center justify-center overflow-hidden" style={{ minHeight: "150px" }}>
      {loading && !error && <div className="absolute text-wm-muted font-mono text-sm">Loading PDF...</div>}
      {error && <div className="absolute text-red-400 font-mono text-xs text-center px-4">Error loading PDF. Make sure it&apos;s a valid PDF file.</div>}
      <canvas ref={canvasRef} className={`w-full h-auto ${loading || error ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}></canvas>
    </div>
  );
}
