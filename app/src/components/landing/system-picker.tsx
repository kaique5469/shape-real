"use client";

import { useState } from "react";
import { SYSTEMS } from "@/lib/domain/systems";
import { GROUP_LABEL } from "@/lib/domain/grupos";
import { LinkButton, cx } from "@/components/ui";
import { track } from "@/lib/analytics";

const WEEK = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export function SystemPicker() {
  const [id, setId] = useState(SYSTEMS[2]!.id);
  const s = SYSTEMS.find((x) => x.id === id)!;
  return (
    <div>
      <div role="tablist" aria-label="Sistemas de treino" className="-mx-4 flex gap-0 overflow-x-auto px-4 pb-px sm:mx-0 sm:px-0">
        {SYSTEMS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === id}
            onClick={() => setId(x.id)}
            className={cx(
              "display-type -mb-px min-h-11 shrink-0 rounded-t-[8px] px-4 py-2.5 text-[1.3rem] transition-colors",
              x.id === id ? "bg-paper text-iron" : "text-white hover:bg-white/10",
            )}
          >
            {x.short}
          </button>
        ))}
      </div>
      <div className="rounded-b-[10px] rounded-tr-[10px] bg-paper p-5 text-iron shadow-[0_18px_40px_-24px_rgb(0_0_0/0.55)] sm:p-7">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_1.2fr]">
          <div>
            <h3 className="display-type text-[2.25rem]">{s.name}</h3>
            <p className="mt-2 text-[0.9375rem] text-steel">{s.description}</p>
            <p className="mt-3 text-[0.9375rem]">
              <span className="font-semibold">Para quem:</span> {s.bestFor}
            </p>
            <ol className="mt-5 grid grid-cols-7 gap-1" aria-label="Semana de exemplo">
              {WEEK.map((w, i) => {
                const k = s.week[i] ?? "–";
                const rest = k === "–";
                return (
                  <li key={w} className="text-center">
                    <span className="block text-[0.6875rem] font-semibold uppercase text-steel">{w}</span>
                    <span
                      className={cx(
                        "display-type mt-1 grid h-11 place-items-center rounded text-[1rem] leading-none",
                        rest ? "border border-dashed border-rule-strong text-pencil" : "bg-iron text-chalk",
                      )}
                    >
                      {rest ? "off" : k.replace("Push", "Pu").replace("Pull", "Pl").replace("Legs", "Lg")}
                    </span>
                  </li>
                );
              })}
            </ol>
            <LinkButton href="/entrar?modo=criar" variant="secondary" className="mt-6" onClick={() => track("landing_cta_clicked", { where: "systems", porta: "solo", system: s.id })}>
              Montar uma ficha {s.short}
            </LinkButton>
          </div>
          <ul className="ruled self-start border-t-2 border-iron">
            {s.templates.map((t) => (
              <li key={t.key} className="flex items-baseline gap-3 py-3 sm:gap-4 sm:px-4">
                <span className="display-type w-7 shrink-0 text-[1.75rem] text-plate-green sm:w-14">{t.key}</span>
                <span className="min-w-0">
                  <span className="block font-semibold">{t.title}</span>
                  <span className="block text-sm text-steel">{t.focus.map((g) => GROUP_LABEL[g]).join(" · ")}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
