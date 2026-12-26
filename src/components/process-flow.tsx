import React from "react";

type NodeId = "discover" | "feasible" | "prioritize" | "plan" | "build" | "uat" | "live";
type EdgeId =
  | "discover-feasible" | "feasible-no" | "feasible-prioritize" | "prioritize-plan"
  | "plan-build" | "build-uat" | "uat-fix" | "uat-live" | "live-learn";

const NODES: Record<NodeId, { label: string; text: string; ai?: string; decision?: boolean }> = {
  discover: { label: "Discover", text: "Frame the business case and map how the process works today.", ai: "Summarize requirements and draft the process map." },
  feasible: { label: "Feasible?", text: "Check feasibility, data readiness, compliance and cost.", ai: "Compare technology options and estimate costs.", decision: true },
  prioritize: { label: "Prioritize", text: "Choose what to build now, what can wait, and write down why." },
  plan: { label: "Plan", text: "Write the URS, PRD and user stories, then split them into sprint-sized tasks.", ai: "Draft user stories and use cases for me to review." },
  build: { label: "Build", text: "Guide developers and data engineers through each sprint.", ai: "Build a clickable prototype before developers start." },
  uat: { label: "UAT pass?", text: "Business users test it against the release criteria.", ai: "Draft test scenarios, including failure cases.", decision: true },
  live: { label: "Go live", text: "Coordinate the release, then keep improving from real use." },
};
const NODE_IDS = Object.keys(NODES) as NodeId[];

// One full story, including a rejected idea and a failed UAT round.
const ROUTE: (NodeId | EdgeId)[] = [
  "discover", "discover-feasible", "feasible", "feasible-no",
  "discover", "discover-feasible", "feasible", "feasible-prioritize",
  "prioritize", "prioritize-plan", "plan", "plan-build",
  "build", "build-uat", "uat", "uat-fix",
  "build", "build-uat", "uat", "uat-live", "live", "live-learn",
];

const NODE_MS = 1300;
const EDGE_MS = 800;
const isNode = (id: NodeId | EdgeId): id is NodeId => id in NODES;

interface Layout {
  width: number;
  height: number;
  nodes: Record<NodeId, { x: number; y: number; w: number; h: number }>;
  edges: Record<EdgeId, string>;
  labels: { text: string; x: number; y: number; rotate?: boolean }[];
}

const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h });

const WIDE: Layout = {
  width: 1160,
  height: 250,
  nodes: {
    discover: box(68, 130, 128, 64),
    feasible: box(240, 130, 136, 110),
    prioritize: box(412, 130, 128, 64),
    plan: box(580, 130, 128, 64),
    build: box(748, 130, 128, 64),
    uat: box(920, 130, 136, 110),
    live: box(1092, 130, 128, 64),
  },
  edges: {
    "discover-feasible": "M132 130H168",
    "feasible-no": "M240 75V41Q240 25 224 25H84Q68 25 68 41V94",
    "feasible-prioritize": "M308 130H344",
    "prioritize-plan": "M476 130H512",
    "plan-build": "M644 130H680",
    "build-uat": "M812 130H848",
    "uat-fix": "M920 75V41Q920 25 904 25H764Q748 25 748 41V94",
    "uat-live": "M988 130H1024",
    "live-learn": "M1092 162V209Q1092 225 1076 225H84Q68 225 68 209V166",
  },
  labels: [
    { text: "Not yet", x: 154, y: 25 },
    { text: "Yes", x: 326, y: 114 },
    { text: "Fix", x: 834, y: 25 },
    { text: "Yes", x: 1006, y: 114 },
    { text: "Learn from real use", x: 580, y: 225 },
  ],
};

const TALL: Layout = {
  width: 340,
  height: 700,
  nodes: {
    discover: box(170, 34, 150, 56),
    feasible: box(170, 150, 150, 100),
    prioritize: box(170, 266, 150, 56),
    plan: box(170, 358, 150, 56),
    build: box(170, 450, 150, 56),
    uat: box(170, 566, 150, 100),
    live: box(170, 668, 150, 56),
  },
  edges: {
    "discover-feasible": "M170 62V96",
    "feasible-no": "M245 150H284Q300 150 300 134V50Q300 34 284 34H249",
    "feasible-prioritize": "M170 200V234",
    "prioritize-plan": "M170 294V326",
    "plan-build": "M170 386V418",
    "build-uat": "M170 478V512",
    "uat-fix": "M245 566H284Q300 566 300 550V466Q300 450 284 450H249",
    "uat-live": "M170 616V636",
    "live-learn": "M95 668H56Q40 668 40 652V50Q40 34 56 34H91",
  },
  labels: [
    { text: "Not yet", x: 300, y: 92 },
    { text: "Yes", x: 192, y: 217 },
    { text: "Fix", x: 300, y: 508 },
    { text: "Yes", x: 192, y: 626 },
    { text: "Learn from real use", x: 40, y: 351, rotate: true },
  ],
};

interface ChartProps {
  layout: Layout;
  current: NodeId | EdgeId;
  step: number;
  onSelect: (id: NodeId) => void;
  className: string;
}

function Chart({ layout, current, step, onSelect, className }: ChartProps) {
  const markerId = React.useId();
  const paths = React.useRef<Partial<Record<EdgeId, SVGPathElement | null>>>({});
  const token = React.useRef<SVGCircleElement>(null);

  // Move the token along the active arrow.
  React.useEffect(() => {
    const dot = token.current;
    const path = isNode(current) ? null : paths.current[current];
    if (!dot || !path || !path.getClientRects().length) {
      dot?.setAttribute("opacity", "0");
      return;
    }
    const length = path.getTotalLength();
    const start = performance.now();
    let frame = 0;
    const move = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / EDGE_MS));
      const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
      const p = path.getPointAtLength(eased * length);
      dot.setAttribute("cx", String(p.x));
      dot.setAttribute("cy", String(p.y));
      dot.setAttribute("opacity", "1");
      if (t < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [current, step]);

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="group"
      aria-label="Flowchart from discovery to go-live"
      className={`w-full overflow-visible ${className}`}
    >
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0L10 5L0 10z" className="fill-teal" />
        </marker>
      </defs>

      {(Object.keys(layout.edges) as EdgeId[]).map((id) => (
        <path
          key={id}
          ref={(el) => {
            paths.current[id] = el;
          }}
          d={layout.edges[id]}
          fill="none"
          strokeWidth={2}
          markerEnd={`url(#${markerId})`}
          className={`transition-[stroke] duration-300 ${current === id ? "stroke-deep" : "stroke-teal/50"}`}
        />
      ))}

      {layout.labels.map((l) => {
        const w = l.text.length * 8 + 14;
        return (
          <g key={`${l.x}-${l.y}`} transform={`translate(${l.x} ${l.y})${l.rotate ? " rotate(-90)" : ""}`}>
            {l.text !== "Yes" && <rect x={-w / 2} y={-11} width={w} height={22} className="fill-paper" />}
            <text textAnchor="middle" dominantBaseline="central" className="fill-teal text-[14px] font-semibold">
              {l.text}
            </text>
          </g>
        );
      })}

      {NODE_IDS.map((id) => {
        const { x, y, w, h } = layout.nodes[id];
        const active = current === id;
        const shape = `transition-colors duration-300 ${
          active ? "fill-deep stroke-deep" : id === "live" ? "fill-sky stroke-sky" : "fill-white stroke-teal/50"
        } group-hover:stroke-deep group-focus-visible:stroke-ink`;
        return (
          <g
            key={id}
            role="button"
            tabIndex={0}
            aria-pressed={active}
            aria-label={`${NODES[id].label} ${NODES[id].text}`}
            onClick={() => onSelect(id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(id);
              }
            }}
            className="group cursor-pointer outline-none"
          >
            {NODES[id].decision ? (
              <path
                d={`M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z`}
                strokeWidth={2}
                strokeLinejoin="round"
                className={shape}
              />
            ) : (
              <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={14} strokeWidth={2} className={shape} />
            )}
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              className={`text-[17px] font-semibold transition-colors duration-300 ${active ? "fill-white" : "fill-ink"}`}
            >
              {NODES[id].label}
            </text>
          </g>
        );
      })}

      <circle ref={token} r={8} opacity={0} strokeWidth={3} className="pointer-events-none fill-sky stroke-deep" />
    </svg>
  );
}

export function ProcessFlow() {
  const [step, setStep] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [inView, setInView] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const current = ROUTE[step];

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  // While an arrow is active, let it finish even if the user pauses.
  React.useEffect(() => {
    const moving = !isNode(current);
    if (!moving && !(playing && inView)) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % ROUTE.length), moving ? EDGE_MS : NODE_MS);
    return () => clearTimeout(timer);
  }, [current, step, playing, inView]);

  const select = (id: NodeId) => {
    setPlaying(false);
    setStep(ROUTE.lastIndexOf(id));
  };

  // Keep showing the last step while the token travels to the next one.
  const shown = NODES[(isNode(current) ? current : ROUTE[step - 1]) as NodeId];
  const chart = { current, step, onSelect: select };

  return (
    <div ref={root}>
      <Chart layout={WIDE} className="hidden lg:block" {...chart} />
      <Chart layout={TALL} className="mx-auto max-w-sm lg:hidden" {...chart} />
      <div className="mt-10 flex items-start justify-between gap-6 rounded-2xl bg-white p-6">
        <div aria-live={playing ? "off" : "polite"} className="min-h-[12.25rem] md:min-h-[6rem]">
          <p className="text-xl font-semibold">{shown.label}</p>
          <p className="mt-1 leading-relaxed text-ink/75">{shown.text}</p>
          {shown.ai && (
            <p className="mt-2 leading-relaxed text-ink/75">
              <span className="mr-2 rounded bg-sky px-2 py-0.5 text-sm font-semibold text-ink">With AI</span>
              {shown.ai}
            </p>
          )}
        </div>
        <button type="button" onClick={() => setPlaying((p) => !p)} className="link shrink-0">
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

export default ProcessFlow;
