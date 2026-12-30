"use client";

import type { ReactNode } from "react";

type Panel = "resume";

export function OpenPanel({ panel, className, label, children }: {
  panel: Panel;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" className={className} aria-label={label} aria-haspopup="dialog"
      aria-controls={panel} onClick={() => document.querySelector<HTMLDialogElement>(`#${panel}`)?.showModal()}>
      {children}
    </button>
  );
}

export function PanelDialog({ id, title, children }: { id: Panel; title: string; children: ReactNode }) {
  return (
    <dialog id={id} aria-labelledby={`${id}-title`} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
      <article>
        <form method="dialog"><button aria-label="Close" className="close">×</button></form>
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </article>
    </dialog>
  );
}
