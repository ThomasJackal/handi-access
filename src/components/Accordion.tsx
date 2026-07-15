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
          if (!allowMultiple) {
            next.clear();
          }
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
    <div className="divide-y divide-[#e5e7eb] rounded-lg border border-[#e5e7eb]">
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-semibold text-[var(--color-text)] ${
                  isOpen ? "bg-[#f0f7fa]" : "bg-white"
                }`}
              >
                <span>{item.title}</span>
                <span aria-hidden="true" className="text-xl text-[var(--color-primary)]">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-4 pb-4"
            >
              <p>{item.content}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
