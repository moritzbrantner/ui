import type { ShowcaseProject } from "../components/shell/showcase-shell";

const site = (id: string) => `https://moritzbrantner.github.io/${id}/`;

function lab(id: string, name: string, topic: string, summary: string): ShowcaseProject {
  return {
    id,
    name,
    topic,
    summary,
    sourceHref: `https://github.com/moritzbrantner/${id}`,
    href: site(id),
    // Drawn by scripts/generate-showcase-previews.ts when this repository's site is built.
    previewHref: `${site("ui")}previews/${id}.png`,
  };
}

/** The public labs. Add a lab here once; every lab lists it after its next `ui` update. */
export const labCatalog: readonly ShowcaseProject[] = [
  lab("2d-lab", "2D Lab", "Graphics", "Canvas, WebGPU and Vello on the same drawing workloads."),
  lab("3d-lab", "3D Lab", "Graphics", "Meshes, materials, skeletons and level of detail."),
  lab(
    "shader-lab",
    "Shader Lab",
    "Graphics",
    "The graphics pipeline, one editable shader at a time.",
  ),
  lab("layout-lab", "Layout Lab", "Graphics", "Flexbox, grids, constraints and packing."),
  lab("cloth-lab", "Cloth Lab", "Simulation", "Garments simulated by a deterministic Rust solver."),
  lab(
    "collision-lab",
    "Collision Lab",
    "Simulation",
    "Collision detection and spatial indexes compared.",
  ),
  lab("ecs-lab", "ECS Lab", "Simulation", "Entity storage models under the same workloads."),
  lab("server-lab", "Server Lab", "Systems", "Load, replication, failure and recovery."),
  lab(
    "streaming-lab",
    "Streaming Lab",
    "Systems",
    "Chunks, buffers and loss between producer and consumer.",
  ),
  lab("crdt-lab", "CRDT Lab", "Systems", "Concurrent edits on replicas that reconnect later."),
  lab("compiler-lab", "Compiler Lab", "Systems", "From source text to syntax trees and code."),
  lab(
    "philosophy-lab",
    "Philosophy Lab",
    "Reasoning",
    "Arguments and thought experiments you can take a side in.",
  ),
  lab("belief-lab", "Belief Lab", "Reasoning", "Who holds which belief, traced to the source."),
  lab("agent-lab", "Agent Lab", "Reasoning", "What coding agents solve, and at what compute cost."),
  lab("test-lab", "Test Lab", "Reasoning", "Test methods judged by the defects they catch."),
];
