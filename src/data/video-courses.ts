import plan from "./hft-plan.json";
import type { Track } from "./studio";

type Lesson = { id:string; title:string };
type Course = { title:string; intro:string; audience:string; modules:{name:string;lessons:Lesson[]}[] };
export const courses: Record<Track,Course> = {
  hft:{title:"HFT C++ Engineering",intro:"Modern C++, concurrency and low-latency trading systems.",audience:"C++ engineers",modules:plan},
  "ai": {
    "title": "AI Systems & Architecture",
    "intro": "Follow a model from its first gradient to GPU inference, retrieval and production architecture decisions.",
    "audience": "For engineers comfortable with Python and basic algebra.",
    "modules": [
      {
        "name": "Machine learning foundations",
        "lessons": [
          {
            "id": "ai-1-1",
            "title": "Gradient descent and numerical checks"
          },
          {
            "id": "ai-1-2",
            "title": "How validation leakage changes a model score"
          },
          {
            "id": "ai-1-3",
            "title": "Normalization and regularization"
          },
          {
            "id": "ai-1-4",
            "title": "Attention through the shapes of its tensors"
          }
        ]
      },
      {
        "name": "GPU programming",
        "lessons": [
          {
            "id": "ai-2-1",
            "title": "How CUDA maps threads to data"
          },
          {
            "id": "ai-2-2",
            "title": "When transfers dominate kernel time"
          },
          {
            "id": "ai-2-3",
            "title": "Barriers and synchronization"
          },
          {
            "id": "ai-2-4",
            "title": "Reducing launch overhead with CUDA graphs"
          }
        ]
      },
      {
        "name": "LLM inference",
        "lessons": [
          {
            "id": "ai-3-1",
            "title": "Quantization and memory budgets"
          },
          {
            "id": "ai-3-2",
            "title": "How a paged KV cache works"
          },
          {
            "id": "ai-3-3",
            "title": "Time to first token versus throughput"
          },
          {
            "id": "ai-3-4",
            "title": "Serving a burst without exhausting memory"
          }
        ]
      },
      {
        "name": "Retrieval and evaluation",
        "lessons": [
          {
            "id": "ai-4-1",
            "title": "Building a retrieval baseline"
          },
          {
            "id": "ai-4-2",
            "title": "Comparing keyword and dense retrieval"
          },
          {
            "id": "ai-4-3",
            "title": "What a citation actually proves"
          },
          {
            "id": "ai-4-4",
            "title": "Choosing between retrieval and fine-tuning"
          }
        ]
      },
      {
        "name": "Agents and production reliability",
        "lessons": [
          {
            "id": "ai-5-1",
            "title": "Tool contracts and permissions with MCP"
          },
          {
            "id": "ai-5-2",
            "title": "Measuring agent accuracy and cost"
          },
          {
            "id": "ai-5-3",
            "title": "Routing requests through a model gateway"
          },
          {
            "id": "ai-5-4",
            "title": "When to roll back a model release"
          }
        ]
      },
      {
        "name": "Architecture interviews",
        "lessons": [
          {
            "id": "ai-6-1",
            "title": "Designing enterprise search"
          },
          {
            "id": "ai-6-2",
            "title": "Sharing inference capacity across tenants"
          },
          {
            "id": "ai-6-3",
            "title": "Writing a defensible architecture decision"
          },
          {
            "id": "ai-6-4",
            "title": "Scaling inference under a cost constraint"
          }
        ]
      }
    ]
  }
};

// Only add newly produced, approved, public course previews here.
// Keep paid media out of the public client bundle.
export const previews: Partial<Record<string,string>> = {};

export function released(id:Track){
  return courses[id].modules.flatMap(m=>m.lessons).filter(l=>/^[\w-]{11}$/.test(previews[l.id]??""));
}
