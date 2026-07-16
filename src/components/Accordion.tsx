"use client";

import { useCallback, useId, useState, type KeyboardEvent } from "react";

export type AccordionItem = {
  id: string;
  title: string;
  content: string;
};

export type AccordionProps = {
  items: AccordionItem[];
  allowMultiple?: boolean;
};

export default function Accordion({
  items,
  allowMultiple = false,
}: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = useCallback(
    (id: string) => {
      setOpenIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          if (!allowMultiple) next.clear();
          next.add(id);
        }
        return next;
      });
    },
    [allowMultiple],
  );

  const close = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (event.key === "Escape" && openIds.has(id)) {
      event.preventDefault();
      close(id);
    }
  };

  return (
    <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                className={[
                  "flex w-full items-center justify-between gap-4 px-5 py-4",
                  "text-left font-semibold text-[var(--color-text)] transition-colors",
                  isOpen
                    ? "bg-[var(--color-accent-bg)] text-[var(--color-primary)]"
                    : "bg-white hover:bg-[var(--color-bg-subtle)]",
                ].join(" ")}
              >
                <span>{item.title}</span>
                <span
                  aria-hidden="true"
                  className={[
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-transform duration-200",
                    isOpen
                      ? "bg-[var(--color-accent)] text-white rotate-45"
                      : "bg-[var(--color-bg-subtle)] text-[var(--color-primary)]",
                  ].join(" ")}
                >
                  +
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 pb-5 pt-3"
            >
              <p className="text-[var(--color-text-muted)]">{item.content}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
