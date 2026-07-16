"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import {
  THERAPEUTICS_STAGES,
  CROSSCUTTING_LABEL,
  deriveCrossCutting,
  type Stage,
  type StageBlock,
  type Stakeholder,
} from "@/lib/therapeutics";

const STORAGE_KEY = "hsa-ecomap-therapeutics-v2";

interface MapData {
  stages: Stage[];
}

const DEFAULT_DATA: MapData = { stages: THERAPEUTICS_STAGES };

/* ---------- small icons ---------- */

function PlusIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 4.5h10M6.5 4.5V3h3v1.5M5 4.5l.5 8h5l.5-8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- read-only blocks ---------- */

function MilestoneBlock({
  block,
  showDetails,
  withLabel = false,
  style,
}: {
  block: StageBlock;
  showDetails: boolean;
  withLabel?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className="flex h-full flex-col rounded-lg border border-hsa-100 bg-hsa-50/60 p-3.5"
    >
      {withLabel && (
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-hsa-500">
          Milestone
        </p>
      )}
      <h4 className="text-sm font-semibold leading-snug text-hsa-900">
        {block.title}
      </h4>
      {showDetails && (
        <ul className="mt-2.5 space-y-2">
          {block.points.map((p, i) => (
            <li
              key={i}
              className="flex gap-2 text-[13px] leading-snug text-slate-600"
            >
              <span
                className="mt-[7px] h-1 w-1 flex-none rounded-full bg-hsa-300"
                aria-hidden
              />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StakeholderBlock({
  items,
  showDetails,
  withLabel = false,
  style,
}: {
  items: Stakeholder[];
  showDetails: boolean;
  withLabel?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className="flex h-full flex-col rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
    >
      {withLabel && (
        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Key stakeholders
        </p>
      )}
      <ul className="space-y-2">
        {items.map((s, i) => (
          <li
            key={i}
            className="flex gap-2 text-[13px] leading-snug text-slate-600"
          >
            <span
              className="mt-[7px] h-1 w-1 flex-none rounded-full bg-hsa-300"
              aria-hidden
            />
            <span>
              <span className="font-semibold text-slate-700">{s.name}</span>
              {showDetails && s.detail && <span> {s.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StageHeader({
  stage,
  active,
  dimmed,
  onClick,
}: {
  stage: Stage;
  active: boolean;
  dimmed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`focus-ring flex min-h-24 w-full cursor-pointer flex-col justify-center rounded-lg px-3 py-3 text-left shadow-card transition-all duration-200 ${
        active
          ? "bg-hsa-700 ring-2 ring-gold-400 ring-offset-2"
          : "bg-hsa-600 hover:bg-hsa-700"
      } ${dimmed ? "opacity-35 hover:opacity-70" : "opacity-100"}`}
    >
      <h3 className="text-sm font-bold leading-tight tracking-tight text-white [overflow-wrap:anywhere]">
        {stage.name}
      </h3>
    </button>
  );
}

/** Vertical row label shown in the left gutter of the swim-lane. */
function RowLabel({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div style={style} className="flex items-center justify-center">
      <span className="rotate-180 text-[10px] font-bold uppercase tracking-widest text-slate-400 [writing-mode:vertical-rl]">
        {children}
      </span>
    </div>
  );
}

/** A merged cross-cutting bar of stakeholders spanning consecutive stages. */
function CrossCuttingBlock({
  items,
  showDetails,
  style,
}: {
  items: Stakeholder[];
  showDetails: boolean;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className="flex flex-wrap items-center gap-x-5 gap-y-1.5 rounded-lg border border-slate-200 border-l-2 border-l-gold-400 bg-slate-50/70 px-3.5 py-3"
    >
      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600">
        {CROSSCUTTING_LABEL}
      </span>
      {items.map((s, i) => (
        <span
          key={i}
          className="flex items-center gap-2 text-[13px] leading-snug text-slate-600"
        >
          <span className="h-1 w-1 flex-none rounded-full bg-hsa-300" aria-hidden />
          <span>
            <span className="font-semibold text-slate-700">{s.name}</span>
            {showDetails && s.detail && <span> {s.detail}</span>}
          </span>
        </span>
      ))}
    </div>
  );
}

/** Full-width detail panel for a single focused stage. */
function FocusedStage({
  stage,
  stakeholders,
  bars,
  showDetails,
}: {
  stage: Stage;
  stakeholders: Stakeholder[];
  bars: { items: Stakeholder[] }[];
  showDetails: boolean;
}) {
  return (
    <div className="rounded-card border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <MilestoneBlock block={stage.milestone} showDetails={showDetails} withLabel />
        <div className="flex flex-col gap-4">
          <StakeholderBlock items={stakeholders} showDetails={showDetails} withLabel />
          {bars.map((bar, i) => (
            <CrossCuttingBlock key={i} items={bar.items} showDetails={showDetails} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- editor ---------- */

const INPUT =
  "w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[13px] leading-snug text-slate-700 outline-none transition-colors focus:border-hsa-400 focus-ring";

function IconButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="focus-ring flex-none rounded-md p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
    >
      {children}
    </button>
  );
}

function AddButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="focus-ring mt-2.5 inline-flex items-center gap-1 rounded-md text-[13px] font-semibold text-hsa-600 transition-colors hover:text-hsa-700"
    >
      <PlusIcon />
      {children}
    </button>
  );
}

function StageEditor({
  stage,
  onChange,
}: {
  stage: Stage;
  onChange: (next: Stage) => void;
}) {
  const m = stage.milestone;
  const setMilestone = (patch: Partial<StageBlock>) =>
    onChange({ ...stage, milestone: { ...m, ...patch } });
  const setStakeholders = (stakeholders: Stakeholder[]) =>
    onChange({ ...stage, stakeholders });

  return (
    <div className="rounded-card border border-slate-200 bg-white p-5 shadow-card sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Milestone editor */}
        <section>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-hsa-500">
            Milestone
          </p>
          <input
            className={INPUT}
            value={m.title}
            placeholder="Milestone name"
            onChange={(e) => setMilestone({ title: e.target.value })}
          />

          <p className="mb-1.5 mt-4 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Details
          </p>
          <div className="space-y-2">
            {m.points.map((p, i) => (
              <div key={i} className="flex items-start gap-2">
                <textarea
                  className={`${INPUT} resize-y`}
                  rows={2}
                  value={p}
                  placeholder="Detail point"
                  onChange={(e) => {
                    const points = [...m.points];
                    points[i] = e.target.value;
                    setMilestone({ points });
                  }}
                />
                <div className="pt-0.5">
                  <IconButton
                    label="Delete detail"
                    onClick={() =>
                      setMilestone({ points: m.points.filter((_, j) => j !== i) })
                    }
                  >
                    <TrashIcon />
                  </IconButton>
                </div>
              </div>
            ))}
          </div>
          <AddButton onClick={() => setMilestone({ points: [...m.points, ""] })}>
            Add detail
          </AddButton>
        </section>

        {/* Stakeholders editor */}
        <section>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Key stakeholders
          </p>
          <p className="mb-2.5 text-[11px] leading-snug text-slate-400">
            A stakeholder that repeats in consecutive stages is automatically
            shown as a merged cross-cutting bar.
          </p>
          <div className="space-y-2.5">
            {stage.stakeholders.map((s, i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5"
              >
                <div className="flex items-center gap-2">
                  <input
                    className={INPUT}
                    value={s.name}
                    placeholder="Name"
                    onChange={(e) => {
                      const next = [...stage.stakeholders];
                      next[i] = { ...s, name: e.target.value };
                      setStakeholders(next);
                    }}
                  />
                  <IconButton
                    label="Delete stakeholder"
                    onClick={() =>
                      setStakeholders(
                        stage.stakeholders.filter((_, j) => j !== i),
                      )
                    }
                  >
                    <TrashIcon />
                  </IconButton>
                </div>
                <textarea
                  className={`${INPUT} mt-2 resize-y`}
                  rows={2}
                  value={s.detail}
                  placeholder="Detail (optional)"
                  onChange={(e) => {
                    const next = [...stage.stakeholders];
                    next[i] = { ...s, detail: e.target.value };
                    setStakeholders(next);
                  }}
                />
              </div>
            ))}
          </div>
          <AddButton
            onClick={() =>
              setStakeholders([...stage.stakeholders, { name: "", detail: "" }])
            }
          >
            Add stakeholder
          </AddButton>
        </section>
      </div>
    </div>
  );
}

/* ---------- main ---------- */

export function TherapeuticsMap() {
  const [data, setData] = useState<MapData>(DEFAULT_DATA);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MapData;
        if (parsed?.stages?.length) setData(parsed);
      }
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  const derived = useMemo(() => deriveCrossCutting(data.stages), [data.stages]);
  const activeIndex = data.stages.findIndex((s) => s.id === activeId);
  const active = activeIndex >= 0 ? data.stages[activeIndex] : null;

  const cellStakeholders = (idx: number) =>
    data.stages[idx].stakeholders.filter(
      (s) => !derived.removed.has(`${idx}::${s.name.trim()}`),
    );
  const barsForStage = (idx: number) =>
    derived.bars.filter((b) => idx >= b.start && idx <= b.end);

  function commit(next: MapData) {
    setData(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }

  function updateStage(id: string, next: Stage) {
    commit({ stages: data.stages.map((s) => (s.id === id ? next : s)) });
  }

  function resetAll() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setData(DEFAULT_DATA);
  }

  function handleStageClick(id: string) {
    if (editing) {
      setActiveId(id);
      return;
    }
    if (id === activeId) {
      setActiveId(null);
      setShowDetails(false);
    } else {
      setActiveId(id);
      setShowDetails(true);
    }
  }

  function toggleEdit() {
    if (editing) {
      setEditing(false);
    } else {
      setEditing(true);
      setShowDetails(true);
      if (!activeId) setActiveId(data.stages[0].id);
    }
  }

  const laneCount = derived.lanes.length;

  return (
    <div>
      {/* Controls row */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          {editing
            ? "Editing — changes are saved in this browser."
            : active
              ? ""
              : "Select a stage to focus on its details."}
        </p>
        <div className="flex items-center gap-1.5">
          {!editing && active && (
            <button
              type="button"
              onClick={() => {
                setActiveId(null);
                setShowDetails(false);
              }}
              className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold text-hsa-600 transition-colors hover:bg-hsa-50 hover:text-hsa-700"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M13 8H3M7 4L3 8l4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Show all stages
            </button>
          )}

          {!editing && !active && (
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              aria-pressed={!showDetails}
              className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-sm font-semibold text-slate-600 transition-colors hover:border-hsa-200 hover:bg-hsa-50 hover:text-hsa-700"
            >
              {showDetails ? (
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path
                    d="M1.5 8S3.9 3.5 8 3.5 14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="8" cy="8" r="1.75" fill="currentColor" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path
                    d="M1.5 8S3.9 3.5 8 3.5c1.2 0 2.3.4 3.2.9M14.5 8s-.8 1.5-2.3 2.7M6.3 6.3a1.75 1.75 0 002.4 2.4M2.5 2.5l11 11"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {showDetails ? "Hide details" : "Show details"}
            </button>
          )}

          {editing && (
            <button
              type="button"
              onClick={resetAll}
              className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-500 transition-colors hover:text-red-600"
            >
              Reset
            </button>
          )}

          <button
            type="button"
            onClick={toggleEdit}
            aria-pressed={editing}
            className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-semibold transition-colors ${
              editing
                ? "bg-hsa-600 text-white hover:bg-hsa-700"
                : "border border-slate-200 bg-white text-slate-600 hover:border-hsa-200 hover:bg-hsa-50 hover:text-hsa-700"
            }`}
          >
            {editing ? (
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3 8.5l3.5 3.5L13 4.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M10.5 2.5l3 3L6 13l-3.5.5L3 10l7.5-7.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {editing ? "Done" : "Edit"}
          </button>
        </div>
      </div>

      {/* Headers + body share one scroll container and the same 8-column grid
          so columns line up exactly and everything fits without horizontal
          scroll on desktop (min-width only forces scrolling on small screens). */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[900px]">
          {/* Stage headers (tabs) */}
          <div className="grid grid-cols-[2rem_repeat(8,minmax(0,1fr))] gap-3">
            <div aria-hidden />
            {data.stages.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <StageHeader
                  key={stage.id}
                  stage={stage}
                  active={isActive}
                  dimmed={activeId !== null && !isActive}
                  onClick={() => handleStageClick(stage.id)}
                />
              );
            })}
          </div>

          {/* Body */}
          <div className="mt-3">
            {editing && active ? (
              <div className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
                <div aria-hidden />
                <StageEditor
                  stage={active}
                  onChange={(ns) => updateStage(active.id, ns)}
                />
              </div>
            ) : active ? (
              <div className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
                <div aria-hidden />
                <FocusedStage
                  stage={active}
                  stakeholders={cellStakeholders(activeIndex)}
                  bars={barsForStage(activeIndex)}
                  showDetails={showDetails}
                />
              </div>
            ) : (
              <div
                className="grid gap-3"
                style={{
                  gridTemplateColumns: "2rem repeat(8, minmax(0, 1fr))",
                  gridTemplateRows: `1fr 1fr repeat(${laneCount}, auto)`,
                }}
              >
                <RowLabel style={{ gridColumn: "1", gridRow: "1" }}>
                  Milestones
                </RowLabel>
                {data.stages.map((stage, i) => (
                  <MilestoneBlock
                    key={`m-${stage.id}`}
                    block={stage.milestone}
                    showDetails={showDetails}
                    style={{ gridColumn: i + 2, gridRow: 1 }}
                  />
                ))}

                <RowLabel
                  style={{ gridColumn: "1", gridRow: `2 / ${3 + laneCount}` }}
                >
                  Stakeholders
                </RowLabel>
                {data.stages.map((stage, i) => (
                  <StakeholderBlock
                    key={`s-${stage.id}`}
                    items={cellStakeholders(i)}
                    showDetails={showDetails}
                    style={{ gridColumn: i + 2, gridRow: 2 }}
                  />
                ))}

                {derived.lanes.map((lane, li) =>
                  lane.map((bar, bi) => (
                    <CrossCuttingBlock
                      key={`cc-${li}-${bi}`}
                      items={bar.items}
                      showDetails={showDetails}
                      style={{
                        gridColumn: `${bar.start + 2} / ${bar.end + 3}`,
                        gridRow: 3 + li,
                      }}
                    />
                  )),
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
