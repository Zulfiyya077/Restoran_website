"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ABOUT_GALLERY, ABOUT_VIDEO } from "@/lib/about-media";
import { useT } from "./LanguageProvider";

function DemoMark({ label }: { label: string }) {
  return (
    <span className="absolute left-3 top-3 z-10 rounded-full bg-quzetti-gold px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-quzetti-green">
      {label}
    </span>
  );
}

export function AboutVideo() {
  const { t } = useT();
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl border border-quzetti-gold/20 bg-black/40 shadow-2xl">
      <DemoMark label={t("about.demo")} />
      <video
        className="h-full w-full object-cover"
        controls
        playsInline
        preload="metadata"
        poster={ABOUT_VIDEO.poster}
        title={t("about.videoTitle")}
      >
        <source src={ABOUT_VIDEO.src} type="video/mp4" />
      </video>
    </div>
  );
}

export function AboutGallery() {
  const { t } = useT();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<(typeof ABOUT_GALLERY)[number] | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <>
      <div className="mb-24">
        <h2 className="mb-10 border-b border-quzetti-gold/20 pb-4 font-serif text-3xl font-bold text-white">
          {t("about.gallery")}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {ABOUT_GALLERY.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setOpen(item)}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/5 text-left transition-colors hover:border-quzetti-gold/40"
            >
              <DemoMark label={t("about.demo")} />
              <Image
                src={item.src}
                alt={t(item.altKey)}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8 text-xs font-bold uppercase tracking-widest text-white/90">
                {t(item.labelKey)}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/40">
          {t("about.demoNote")}
        </p>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(null);
        }}
        className="fixed inset-0 m-auto max-h-[90vh] max-w-[min(90vw,56rem)] overflow-hidden rounded-3xl border border-quzetti-gold/20 bg-black p-0"
      >
        {open && (
          <div className="relative bg-black">
            {/* Native img: next/image fill collapses inside <dialog>. */}
            <img
              src={open.src}
              alt={t(open.altKey)}
              className="mx-auto max-h-[85vh] max-w-[min(90vw,56rem)] object-contain"
            />
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 rounded-full bg-quzetti-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-quzetti-green"
            >
              {t("about.close")}
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
