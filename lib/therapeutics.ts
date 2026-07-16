/**
 * Therapeutic Products (incl. vaccines) ecosystem map — PDF slide 6 (page 5).
 * The swim-lane has TWO rows across eight lifecycle stages:
 *   - milestone    : the company milestone box for that stage
 *   - stakeholders : the key ecosystem actors at that stage
 * A cross-cutting funding band spans the whole lifecycle.
 * Stage order follows the PDF: R&D → Pre-clinical → Clinical Trials →
 * Manufacturing → Regulatory → HTA → Procurement → Adoption.
 */

export interface StageBlock {
  title: string;
  points: string[];
}

/** A stakeholder is split into a short name and its descriptive detail so the
 *  UI can collapse the detail while keeping the name visible. */
export interface Stakeholder {
  name: string;
  detail: string;
}

export interface Stage {
  id: string;
  /** Column header. */
  name: string;
  milestone: StageBlock;
  stakeholders: Stakeholder[];
}

export const THERAPEUTICS_OVERVIEW = {
  title: "Therapeutic Products",
};

/** Investors / funders backing the early stages. They live in each stage's
 *  stakeholder list — because they recur across consecutive stages, the map
 *  auto-detects them and renders a merged cross-cutting bar. No separate list
 *  is maintained. */
const FUNDERS: Stakeholder[] = [
  { name: "SGGC", detail: "(investment)" },
  { name: "Clavystbio", detail: "(investment & venture building)" },
  {
    name: "NHIC grants",
    detail: "— I2P, I2I, I2Start (PHI-originated innovations)",
  },
];

export const THERAPEUTICS_STAGES: Stage[] = [
  {
    id: "rnd",
    name: "R&D & Discovery",
    milestone: {
      title: "Target ID + IP filing",
      points: [
        "Target identification and validation.",
        "Lead optimisation and candidate selection (hit-to-lead, ADMET profiling).",
        "File provisional patent at IPOS before any public disclosure (usually late-stage R&D / pre-clinical); file PCT within 12 months of provisional for international protection.",
        "Tech Transfer Office (TTO) involvement if SG-originated.",
      ],
    },
    stakeholders: [
      {
        name: "RIs / IHLs",
        detail:
          "— A*STAR (IMCB, EDDC), NUS, NTU for basic research discovery.",
      },
      {
        name: "A*STAR EDDC / pharma / biotech",
        detail: "for hit-to-lead screening and IND-enabling development.",
      },
      {
        name: "TTOs",
        detail:
          "(within RIs / IHLs) — A*ccelerate, NUS TTI, NTUitive, SHIP — to support spin-outs.",
      },
      {
        name: "NRF / NMRC grants",
        detail:
          "e.g. Open Fund — Individual Research Grant, available to support research.",
      },
      ...FUNDERS,
    ],
  },
  {
    id: "preclinical",
    name: "Pre-clinical",
    milestone: {
      title: "Submission of CTA / CTN to HSA · IND-enabling package",
      points: [
        "GLP toxicology, PK/PD studies, CMC dossier etc.",
        "CTA (locally unregistered new drugs; requires HSA review & approval; TAT 30–60 WD) or CTN (locally registered, used per approved label; notification; TAT 5 WD) submitted to HSA before FIH trials.",
        "IACUC for animal studies.",
        "IRB for human studies (compliance to HBRA, PDPA).",
        "HSA Innovation Office for pre-submission consultation.",
      ],
    },
    stakeholders: [
      {
        name: "GLP labs / CROs",
        detail:
          "for pre-clinical studies (in-vitro and in-vivo safety); SAC-accredited facilities preferred.",
      },
      {
        name: "IRB",
        detail:
          "— SingHealth CIRB, NHG DSRB, NUS-IRB, NTU-IRB, A*STAR-IRB.",
      },
      {
        name: "NRF CRP",
        detail:
          "— Competitive Research Programme supports multi-disciplinary translation teams.",
      },
      {
        name: "HSA (IOCTB)",
        detail:
          "for CT-related matters such as CTA / CTN submission; also available for early advice on novel TPs.",
      },
      {
        name: "AMCs",
        detail: "— NUHS, SingHealth Duke-NUS, NHG-LKCMed / NTU.",
      },
      ...FUNDERS,
    ],
  },
  {
    id: "clinical",
    name: "Clinical Trials",
    milestone: {
      title: "Phase I – III trials",
      points: [
        "Phase I (FIH; safety, tolerability, PK/PD; ~20–80 subjects).",
        "Phase II (POC; right dose, right population).",
        "Phase III (pivotal — large RCT or global MRCT proving safety and efficacy; SG usually one site for MRCT).",
        "File PCT (12 months after provisional filing).",
      ],
    },
    stakeholders: [
      {
        name: "NMRC CTG",
        detail:
          "— Clinical Trial Grant for investigator-initiated trials (IITs).",
      },
      {
        name: "SCRI",
        detail:
          "— national CRO under CRIS; primary execution partner for industry-sponsored trials (ISTs) in SG + multi-site coordination across all 3 PHIs.",
      },
      { name: "GLP-certified CROs", detail: "to support ISTs." },
      {
        name: "AMCs CTSG",
        detail:
          "— Clinical Trials Singapore serves as central hub for clinical-trial information.",
      },
      ...FUNDERS,
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    milestone: {
      title: "GMP conformity assessment",
      points: [
        "CMC lock.",
        "Two assessment routes: (1) GMP evidence evaluation / GMP documentary evidence verification (DEVA) — PIC/S member-authority certificate accepted, on-site audit may be waived; (2) HSA on-site inspection for non-PIC/S manufacturers (plan 12–18 months ahead).",
        "Quality System Dossier submitted with HSA registration application for overseas inspection.",
      ],
    },
    stakeholders: [
      {
        name: "HSA",
        detail:
          "issues GMP certificates and conducts inspections for GMP compliance for SG-based manufacturers; pre-approval GMP audit required for manufacturer's licences.",
      },
      {
        name: "PIC/S",
        detail:
          "— HSA is a member; PIC/S GMP certificate from FDA / EMA / TGA / PMDA / MHRA etc. accepted.",
      },
      { name: "CDMOs", detail: "for commercial-scale GMP production." },
      {
        name: "SAC-accredited testing labs",
        detail:
          "for analytical method validation, release testing, stability and comparability studies; ISO 17025 for overseas labs.",
      },
    ],
  },
  {
    id: "regulatory",
    name: "Regulatory",
    milestone: {
      title: "Regulatory clearance",
      points: [
        "HSA registration for NDA or GDA via SHARE.",
        "WDL / dealer licence required before any import or wholesale.",
        "Evaluation routes: full, abridged, verification.",
        "Registration / data exclusivity 5 years for innovative new TPs with new active compounds under Health Products (TP) Regulation 2016.",
        "For vaccines, HSA registration followed by mandatory lot-release clearance per imported batch.",
      ],
    },
    stakeholders: [
      { name: "HSA (HPRG / TPB)", detail: "evaluates TPs via SHARE." },
      {
        name: "Registrant",
        detail:
          "must be a locally registered entity legally accountable to HSA that holds the appropriate dealer's licence (legal owner of product registration).",
      },
      {
        name: "ACCESS Consortium",
        detail:
          "to leverage scientific review from partner agencies (TGA, Health Canada, Swissmedic, MHRA) to reduce duplication and shorten review.",
      },
      { name: "Regulatory consultants", detail: "may be engaged." },
      {
        name: "CDA",
        detail: "for infectious-disease and vaccine-related regulatory matters.",
      },
    ],
  },
  {
    id: "hta",
    name: "HTA & Reimbursement",
    milestone: {
      title: "ACE HTA → MOH DAC → SDL / MAF / CDL",
      points: [
        "HTA (clinical + cost-effectiveness) for evidence-dossier submission.",
        "Manufacturer submits evidence dossier directly to ACE since Jan 2021 for MOH Drug Advisory Committee (DAC) deliberation.",
        "DAC recommendation for Standard Drug List (SDL, ≤75% subsidy), Medication Assistance Fund (MAF, high-cost criteria), Cancer Drug List (CDL — cancer, MediShield Life + MediSave).",
      ],
    },
    stakeholders: [
      {
        name: "ACE",
        detail:
          "conducts HTA for all health products (timeline ~6–9 months; expedited ~3–4 months).",
      },
      {
        name: "MOH DAC",
        detail: "— Drug Advisory Committee for drugs / medicines.",
      },
      {
        name: "MOH NPT Committee",
        detail:
          "— National Pharmacy & Therapeutics Committee, key advisory body for formulary decisions within PHIs.",
      },
      {
        name: "CPF Board",
        detail:
          "for MediSave / MediShield Life claims where applicable (e.g. for CDL to make cancer drugs claimable for MSHL / MSV).",
      },
      {
        name: "Expert committee on immunisation",
        detail: "for NCIS / NAIS for vaccines.",
      },
    ],
  },
  {
    id: "procurement",
    name: "Procurement, Supply & Launch",
    milestone: {
      title: "Procurement / private launch",
      points: [
        "Public hospitals via ALPS (HTA is mandatory, with SDL / MAF listing).",
        "ALPS listing requires SDL / MAF listing or direct cluster P&T committee approval for formulary inclusion.",
        "Private hospitals direct P&T committee contracting.",
        "Post-registration to first public patient typically ~18–24 months without proactive planning.",
      ],
    },
    stakeholders: [
      {
        name: "ALPS",
        detail: "manages centralised procurement for the public sector.",
      },
      {
        name: "Private hospitals",
        detail:
          "e.g. IHH / MtE / GlenE / Parkway, Raffles, Thomson — direct contracting.",
      },
      {
        name: "NHIC",
        detail:
          "(under CRIS) — I2Adopt to support cross-cluster adoption and implementation.",
      },
      {
        name: "Third-party logistics providers",
        detail:
          "within SG with SGP-compliant cold-chain capabilities; critical for vaccines and biologics.",
      },
      {
        name: "CDA",
        detail: "oversees vaccine immunisation delivery at community level.",
      },
    ],
  },
  {
    id: "postmarket",
    name: "Adoption & Post-market",
    milestone: {
      title: "Clinical use, prescribing & post-market vigilance",
      points: [
        "Phase IV (pharmacovigilance, safety monitoring and compliance; post-approval studies, label extensions, new indications).",
        "Real-world evidence (RWE) strategy.",
      ],
    },
    stakeholders: [
      {
        name: "SMC / SPC / SNB",
        detail: "set prescribing and dispensing standards.",
      },
      {
        name: "HSA VIGILANCE",
        detail:
          "— post-market surveillance system to collect ADR reports (registrant is legally obligated to report; HCPs and patients can report directly).",
      },
      {
        name: "CDA",
        detail:
          "oversees immunisation programme delivery; AEFI tracked via the National Immunisation Registry (NIR) and forwarded to HSA.",
      },
    ],
  },
];

/** Label shown on merged cross-cutting bars. */
export const CROSSCUTTING_LABEL = "Cross-cutting";

/** A merged cross-cutting bar: a stakeholder (or group of stakeholders) that
 *  recurs across a run of consecutive stages [start..end]. */
export interface CrossCuttingBar {
  start: number;
  end: number;
  items: Stakeholder[];
}

export interface DerivedCrossCutting {
  /** Merged bars, one per distinct consecutive span. */
  bars: CrossCuttingBar[];
  /** Bars packed into non-overlapping lanes (rows) for rendering. */
  lanes: CrossCuttingBar[][];
  /** Keys `${stageIndex}::${name}` to remove from individual stage cells. */
  removed: Set<string>;
}

/**
 * Auto-detect cross-cutting stakeholders: any stakeholder whose (trimmed) name
 * appears in ≥2 *consecutive* stages is merged into a single bar spanning that
 * run and removed from the individual stage cells. Stakeholders sharing an
 * identical span are grouped into one bar. Bars are then packed into
 * non-overlapping lanes so several can render without colliding.
 */
export function deriveCrossCutting(stages: Stage[]): DerivedCrossCutting {
  const byName = new Map<string, { idx: number; detail: string }[]>();
  stages.forEach((st, idx) => {
    st.stakeholders.forEach((sh) => {
      const name = sh.name.trim();
      if (!name) return;
      if (!byName.has(name)) byName.set(name, []);
      byName.get(name)!.push({ idx, detail: sh.detail });
    });
  });

  const removed = new Set<string>();
  const bySpan = new Map<string, CrossCuttingBar>();

  for (const [name, occ] of byName) {
    occ.sort((a, b) => a.idx - b.idx);
    let runStart = 0;
    for (let i = 1; i <= occ.length; i++) {
      const contiguous = i < occ.length && occ[i].idx === occ[i - 1].idx + 1;
      if (!contiguous) {
        const run = occ.slice(runStart, i);
        if (run.length >= 2) {
          const start = run[0].idx;
          const end = run[run.length - 1].idx;
          const key = `${start}-${end}`;
          if (!bySpan.has(key)) bySpan.set(key, { start, end, items: [] });
          bySpan.get(key)!.items.push({ name, detail: run[0].detail });
          run.forEach((r) => removed.add(`${r.idx}::${name}`));
        }
        runStart = i;
      }
    }
  }

  const bars = [...bySpan.values()].sort(
    (a, b) => a.start - b.start || a.end - b.end,
  );

  const lanes: CrossCuttingBar[][] = [];
  for (const bar of bars) {
    const lane = lanes.find((l) => bar.start > l[l.length - 1].end);
    if (lane) lane.push(bar);
    else lanes.push([bar]);
  }

  return { bars, lanes, removed };
}
