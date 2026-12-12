import type { Track } from "./studio";

type Lesson = { id:string; title:string };
type Course = { title:string; intro:string; audience:string; modules:{name:string;lessons:Lesson[]}[] };
export const courses: Record<Track,Course> = {
  "hft": {
    "title": "HFT C++ Engineering",
    "intro": "Learn how C++ object lifetimes, CPU caches and memory ordering shape the path from market data to an order.",
    "audience": "For C++ developers preparing for low-latency systems interviews.",
    "modules": [
      {
        "name": "Ownership and lifetime",
        "lessons": [
          {
            "id": "hft-1-1",
            "title": "Who owns a resource after std::move?"
          },
          {
            "id": "hft-1-2",
            "title": "Perfect forwarding and the lifetime of a reference"
          },
          {
            "id": "hft-1-3",
            "title": "When a string_view outlives its buffer"
          },
          {
            "id": "hft-1-4",
            "title": "Parsing a price without exceptions"
          }
        ]
      },
      {
        "name": "Modern C++ under the hood",
        "lessons": [
          {
            "id": "hft-2-1",
            "title": "What survives a coroutine suspension?"
          },
          {
            "id": "hft-2-2",
            "title": "Choosing between flat_map and map"
          },
          {
            "id": "hft-2-3",
            "title": "Vector growth and iterator invalidation"
          },
          {
            "id": "hft-2-4",
            "title": "Virtual dispatch and type erasure"
          }
        ]
      },
      {
        "name": "CPU and Linux performance",
        "lessons": [
          {
            "id": "hft-3-1",
            "title": "Why sequential access beats random reads"
          },
          {
            "id": "hft-3-2",
            "title": "False sharing between independent counters"
          },
          {
            "id": "hft-3-3",
            "title": "Predictable branches and pipeline stalls"
          },
          {
            "id": "hft-3-4",
            "title": "Measuring p50 and p99 without fooling yourself"
          }
        ]
      },
      {
        "name": "Concurrent C++",
        "lessons": [
          {
            "id": "hft-4-1",
            "title": "Thread lifetime and safe shutdown"
          },
          {
            "id": "hft-4-2",
            "title": "Backpressure in a bounded queue"
          },
          {
            "id": "hft-4-3",
            "title": "What acquire and release actually guarantee"
          },
          {
            "id": "hft-4-4",
            "title": "Publishing data through an SPSC ring buffer"
          }
        ]
      },
      {
        "name": "Exchange mechanics",
        "lessons": [
          {
            "id": "hft-5-1",
            "title": "Price and time priority in an order book"
          },
          {
            "id": "hft-5-2",
            "title": "Recovering from a market data gap"
          },
          {
            "id": "hft-5-3",
            "title": "Decoding binary messages safely"
          },
          {
            "id": "hft-5-4",
            "title": "Orders, acknowledgements and partial fills"
          }
        ]
      },
      {
        "name": "Low-latency systems interviews",
        "lessons": [
          {
            "id": "hft-6-1",
            "title": "What happens to tail latency during a burst?"
          },
          {
            "id": "hft-6-2",
            "title": "Idempotency after a retry"
          },
          {
            "id": "hft-6-3",
            "title": "Where the tick-to-trade budget goes"
          },
          {
            "id": "hft-6-4",
            "title": "Deterministic replay and recovery"
          }
        ]
      }
    ]
  },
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
