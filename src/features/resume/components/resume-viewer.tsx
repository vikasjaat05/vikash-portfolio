"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Check, Copy, Download, ExternalLink, Eye, FileText, Layers, Printer } from "lucide-react";
import clsx from "clsx";
import { PLAIN_TEXT_RESUME, RESUME_FILES, RESUME_VIEWER } from "../data";
import { AtsResume } from "./ats-resume";

type ViewMode = "document" | "ats";

const OUTLINE_BTN =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-4 text-[14px] font-medium text-[var(--hv2-ink)] ring-1 ring-[var(--hv2-line)] transition-colors hover:bg-[var(--hv2-dark)] hover:text-white min-[2200px]:h-12 min-[2200px]:text-[16px]";

/**
 * Resume viewer: high-res sheet preview or the ATS digital CV, plus copy, print, view and
 * download of the original PDF (/Vikash_Chaudhry_Resume.pdf). Same behaviour as before.
 */
export function ResumeViewer() {
  const [viewMode, setViewMode] = useState<ViewMode>("document");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PLAIN_TEXT_RESUME);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full">
      <div className="v2-card p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="v2-icon-chip hv2-mono text-[11px]" aria-hidden="true">
              PDF
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[16px] tracking-[-0.02em] min-[2200px]:text-[19px]">{RESUME_VIEWER.title}</h2>
                <span className="rounded-full bg-[var(--hv2-lime)] px-2 py-0.5 text-[11px] font-medium text-[var(--hv2-ink)]">
                  {RESUME_VIEWER.badge}
                </span>
              </div>
              <p className="hv2-mono mt-1 text-[10px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[12px]">
                {RESUME_VIEWER.meta.join(" • ")}
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label={RESUME_VIEWER.modesLabel}
            className="flex items-center self-start rounded-full bg-[var(--hv2-panel)] p-1 md:self-auto"
          >
            <ModeButton active={viewMode === "document"} onClick={() => setViewMode("document")}>
              <FileText size={14} aria-hidden="true" />
              {RESUME_VIEWER.modes.document}
            </ModeButton>
            <ModeButton active={viewMode === "ats"} onClick={() => setViewMode("ats")}>
              <Layers size={14} aria-hidden="true" />
              {RESUME_VIEWER.modes.ats}
            </ModeButton>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--hv2-line)] pt-5 sm:flex sm:flex-wrap sm:items-center sm:justify-end">
          <button type="button" onClick={handleCopy} className={OUTLINE_BTN} title={RESUME_VIEWER.copyTitle}>
            {copied ? (
              <>
                <Check size={15} aria-hidden="true" className="text-[var(--hv2-green-ink)]" />
                <span role="status">{RESUME_VIEWER.copied}</span>
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" />
                {RESUME_VIEWER.copy}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className={clsx(OUTLINE_BTN, "!hidden sm:!inline-flex")}
            title={RESUME_VIEWER.printTitle}
          >
            <Printer size={15} aria-hidden="true" />
            {RESUME_VIEWER.print}
          </button>
          <a
            href={RESUME_FILES.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className={OUTLINE_BTN}
            title={RESUME_VIEWER.viewPdfTitle}
          >
            <Eye size={15} aria-hidden="true" />
            {RESUME_VIEWER.viewPdf}
          </a>
          <a
            href={RESUME_FILES.pdf}
            download={RESUME_FILES.pdfName}
            className="hv2-cta hv2-cta--sm col-span-2 justify-center sm:col-span-1"
            title={RESUME_VIEWER.downloadTitle}
          >
            <span className="hv2-cta__label grow sm:grow-0">{RESUME_VIEWER.download}</span>
            <span className="hv2-cta__icon" aria-hidden="true">
              <Download size={16} strokeWidth={2.2} />
            </span>
          </a>
        </div>
      </div>

      <div className="mt-5 sm:mt-6">
        {viewMode === "document" ? (
          <div className="v2-card v2-enter p-2 sm:p-4 md:p-6">
            <div className="overflow-hidden rounded-[var(--v2-radius-sm)] bg-white shadow-[0_30px_60px_-40px_rgba(0,0,0,0.45)]">
              <Image
                src={RESUME_FILES.image}
                alt={RESUME_VIEWER.imageAlt}
                width={RESUME_FILES.imageWidth}
                height={RESUME_FILES.imageHeight}
                priority
                quality={95}
                sizes="(min-width: 2200px) 1180px, (min-width: 1120px) 1000px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-[var(--hv2-line)] px-2 pt-4 text-[13px] text-[var(--hv2-ink-soft)] sm:flex-row sm:items-center min-[2200px]:text-[15px]">
              <p>{RESUME_VIEWER.trouble}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={RESUME_FILES.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--hv2-green-ink)] hover:underline"
                >
                  {RESUME_VIEWER.openRaw}
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a
                  href={RESUME_FILES.image}
                  download={RESUME_FILES.imageName}
                  className="font-medium text-[var(--hv2-ink)] hover:text-[var(--hv2-green-ink)]"
                >
                  {RESUME_VIEWER.downloadPng}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="v2-enter">
            <AtsResume />
          </div>
        )}
      </div>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={clsx(
        "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition-colors min-[2200px]:h-11 min-[2200px]:text-[15px]",
        active ? "bg-[var(--hv2-dark)] text-white" : "text-[var(--hv2-ink-soft)] hover:text-[var(--hv2-ink)]",
      )}
    >
      {children}
    </button>
  );
}
