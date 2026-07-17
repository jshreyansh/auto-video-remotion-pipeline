/**
 * Shot Plan — the typed artifact that stage 3 of PRODUCTION_WORKFLOW.md
 * produces and every later stage consumes (2026-07-12, from
 * docs/ARCHITECTURE_V4_2026-07-11.md §3.3).
 *
 * Why a type and not a comment block: the triple-HeyGen-regeneration
 * incident happened because the shot plan lived as prose in conversation.
 * A typed plan is reviewable before the paid Generate stage, diffable
 * after feedback (the revision protocol's "smallest affected stage"
 * question becomes a field-level diff), and gives the Director Pass a
 * structural checklist instead of a vibe check.
 *
 * This file intentionally has no runtime dependencies — blueprints import
 * the types, planning docs reference them, nothing executes.
 */

/** Which visual system carries this video. Mirrors the registry's themes. */
export type ThemeName = "CINEMATIC_THEME" | "PAPER_THEME" | "GLASS_THEME" | "TERMINAL_THEME" | "SIGNAL_THEME";

export type AspectRatio = "9:16" | "16:9" | "1:1";

/**
 * What carries a beat visually. Every Shot names exactly one carrier —
 * "avatar by default" is the failure mode this field exists to prevent
 * (graphics/footage-first is the default per ARCHITECTURE_V4 §3.1).
 */
export type BeatCarrier =
  | "graphics" // library components over PaperBackground/black — free
  | "found-footage" // licensed/fair-use real clip (clip-lane rules apply)
  | "screen-capture" // real UI/site captured via capture-screenshot.mjs
  | "avatar-split" // HeyGen AvatarSplitLayout — PAID, needs shot-plan approval
  | "avatar-pip" // HeyGen AvatarPipLayout — PAID
  | "avatar-full" // HeyGen AvatarFullBleed — PAID
  | "reaction-cutaway"; // real reaction clip from hooks/reaction catalog (ARCHITECTURE_V4 §3.2)

/** A sourced real-world asset a shot depends on. Resolved BEFORE Generate,
 * never during Build — per ASSET_SOURCING.md, with provenance recorded. */
export interface AssetRef {
  /** repo path under public/ once sourced, e.g. "images/foo/musk.jpg" */
  path: string;
  /** what it is, for the plan reviewer */
  description: string;
  /** where it came from + license/provenance note (ASSET_SOURCING.md format) */
  provenance: string;
  /** true once the file exists and has been visually confirmed */
  resolved: boolean;
}

/** One timeline event inside a shot: a component enters, holds, exits. */
export interface TimelineEvent {
  /** registry component name, e.g. "TornLabel", "ComparisonChart" */
  component: string;
  /** frames from the shot's own start */
  at: number;
  /** frames the element stays before exiting/being replaced; omit = to shot end */
  hold?: number;
  /** one line: what this element shows and why it earns the space */
  note: string;
}

export interface Shot {
  id: string;
  /** indexes into the script's narration lines (evidence-to-beat mapping) */
  narrationLineIds: number[];
  carrier: BeatCarrier;
  /** every real asset this shot needs — empty array means "deliberately none" */
  assets: AssetRef[];
  /** component-level timeline within the shot */
  timeline: TimelineEvent[];
  /** what must be ON SCREEN for the opening clause of this beat
   * (PRODUCTION_WORKFLOW's line-by-line visual coverage rule) */
  opensWith: string;
}

export interface ShotPlan {
  title: string;
  theme: ThemeName;
  aspect: AspectRatio;
  fps: number;
  /** the approved narration script, one beat per line — Shot.narrationLineIds
   * index into this array */
  narrationLines: string[];
  shots: Shot[];
  /** every paid generation the plan requires, listed flat so the approval
   * conversation can see total cost exposure in one place */
  paidGenerations: { kind: "heygen" | "cartesia" | "imagen" | "veo"; forShotId: string; note: string }[];
  /** set true only after the user approves the WHOLE plan — stages after
   * Script must not start while false (the one-approval gate) */
  approved: boolean;
}
