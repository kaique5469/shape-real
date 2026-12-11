import { GROUP_LABEL } from "@/lib/domain/exercises";
import { fmtLoad, fmtRest } from "@/lib/domain/format";
import { fmtSchemePartes } from "@/lib/domain/format-scheme";
import { estimateDayMinutes } from "@/lib/domain/duracao";
import { techniqueText } from "@/lib/domain/program-share";
import type { WorkoutDay } from "@/lib/domain/types";
import { cx } from "@/lib/cx";
import { LetraDoTreino } from "@/components/treino-visual";
import { corDaSessao } from "@/lib/ui/cor-do-treino";

/**
 * Um dia da ficha no formato de folha: cabeçalho escuro, colunas, pauta fina.
 * A letra do treino é a anilha do dia (código de cor dos treinos); a técnica é ênfase sem estado (`text-iron`), U7 §3.4.
 */
export function FichaDay({ day, compact, className }: { day: WorkoutDay; compact?: boolean; className?: string }) {
  const meta = [`${day.exercises.length} ${day.exercises.length === 1 ? "exercício" : "exercícios"}`, day.exercises.length ? `~${estimateDayMinutes(day)} min` : null, day.focus.map((g) => GROUP_LABEL[g]).join(", ") || null].filter(Boolean);
  return (
    <div className={cx("ficha-day overflow-hidden rounded-[10px] border border-rule-strong bg-paper", className)}>
      <div data-surface="dark" className="flex items-center gap-3 bg-borracha px-4 py-3 text-chalk">
        {/* Fase 2 do redesenho (11/12): a letra é a anilha do dia (A 25 vermelha, B 20 azul…), pela letra do dia. */}
        <LetraDoTreino cor={corDaSessao({ dayKey: day.key }, null)} letra={day.key} />
        <div className="min-w-0">
          <p className="truncate font-bold">{day.title || `Treino ${day.key}`}</p>
          <p className="truncate text-xs text-chalk/65">{meta.join(" · ")}</p>
        </div>
      </div>
      {day.exercises.length ? (
        <>
          <div className="grid grid-cols-[minmax(0,1fr)_auto_3.75rem] gap-x-3 border-b border-rule bg-chalk px-4 py-2 sm:grid-cols-[minmax(0,1fr)_6.5rem_5.5rem_4rem] sm:gap-x-4">
            <span className="col-head text-steel">Exercício</span>
            <span className="col-head text-steel">Séries</span>
            <span className="col-head text-right text-steel">Carga</span>
            <span className="col-head hidden text-right text-steel sm:block">Desc.</span>
          </div>
          <ol className="ruled">
            {day.exercises.map((e, i) => {
              // R4-11 b: "por lado" numa linha própria, para a coluna `auto` não apertar o nome a 320 px.
              const { esquema, porLado } = fmtSchemePartes(e);
              return (
              <li key={e.uid} className="grid grid-cols-[minmax(0,1fr)_auto_3.75rem] items-start gap-x-3 px-4 py-2.5 sm:grid-cols-[minmax(0,1fr)_6.5rem_5.5rem_4rem] sm:gap-x-4">
                <div className="min-w-0">
                  <p className={cx("text-[0.9375rem] font-semibold", compact && "truncate")}>
                    <span className="num mr-2 text-steel">{i + 1}</span>
                    {e.name}
                  </p>
                  {!compact && (e.technique !== "normal" || e.notes) ? (
                    <p className="mt-0.5 text-xs text-steel">
                      {e.technique !== "normal" ? <span className="font-semibold text-iron">{techniqueText(day.exercises, i)}{e.notes ? ". " : ""}</span> : null}
                      {e.notes}
                    </p>
                  ) : null}
                  {!compact && e.restSec ? <p className="num mt-0.5 text-xs text-steel sm:hidden">descanso {fmtRest(e.restSec)}</p> : null}
                </div>
                <span className="num text-sm font-semibold">
                  <span className="whitespace-nowrap">{esquema}</span>
                  {porLado ? <span className="block text-xs font-normal text-steel">por lado</span> : null}
                </span>
                <span className="num whitespace-nowrap text-right text-sm font-bold">{fmtLoad(e.loadKg)}</span>
                <span className="num hidden text-right text-sm text-steel sm:block">{fmtRest(e.restSec)}</span>
              </li>
              );
            })}
          </ol>
        </>
      ) : (
        <p className="px-4 py-4 text-sm text-steel">Nenhum exercício neste treino ainda.</p>
      )}
    </div>
  );
}
