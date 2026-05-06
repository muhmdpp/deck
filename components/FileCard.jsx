/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const PDFViewer = dynamic(() => import("./PDFViewer"), { ssr: false });
const ImageLightbox = dynamic(() => import("./ImageLightbox"), { ssr: false });

export default function FileCard({ file, projectSlug }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const fileUrl = `/projects/${projectSlug}/files/${file.name}`;
  
  const isPdf = file.type === "pdf" || file.name.endsWith(".pdf");
  const isImage = file.type === "image" || file.name.match(/\.(png|jpg|jpeg|gif)$/i);

  return (
    <>
      <div 
        className={`bg-wm-surface border border-wm-black hover:border-l-wm-purple hover:border-l-2 transition-all duration-200 p-6 flex flex-col h-full ${isImage ? "cursor-pointer group" : ""}`} 
        onClick={() => isImage && setLightboxOpen(true)}
      >
        <div className="mb-4 flex justify-between items-start">
          <h3 className="font-mono uppercase tracking-wide text-wm-light text-sm">{file.label || file.name}</h3>
          <span className="text-wm-muted text-xs font-mono">{file.date}</span>
        </div>
        
        <div className="flex-grow mb-4 overflow-hidden rounded-[2px] bg-wm-black flex items-center justify-center min-h-[150px]">
          {isPdf && (
             <div className="w-full flex flex-col h-full">
               <PDFViewer url={fileUrl} />
               <div className="mt-4 text-center pb-2">
                 <a href={fileUrl} target="_blank" rel="noreferrer" className="text-wm-accent hover:text-wm-white font-mono text-xs uppercase underline transition-colors">Open PDF</a>
               </div>
             </div>
          )}
          {isImage && (
             <img src={fileUrl} alt={file.name} className="max-h-48 w-auto object-contain group-hover:scale-105 transition-transform duration-500" />
          )}
          {!isPdf && !isImage && (
             <div className="text-wm-muted font-mono text-xs">
               <a href={fileUrl} target="_blank" rel="noreferrer" className="text-wm-accent hover:text-wm-white uppercase underline">Download File</a>
             </div>
          )}
        </div>
        
        {file.note && (
          <p className="text-wm-muted font-body text-sm mt-auto border-t border-wm-black pt-4">{file.note}</p>
        )}
      </div>

      {isImage && (
        <ImageLightbox 
          open={lightboxOpen} 
          close={() => setLightboxOpen(false)} 
          slides={[{ src: fileUrl, alt: file.name }]} 
        />
      )}
    </>
  );
}
