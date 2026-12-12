import type { Track } from "./studio";

type Lesson = { id:string; title:string };
type Course = { title:string; intro:string; audience:string; modules:{name:string;lessons:Lesson[]}[] };
export const courses: Record<Track,Course> = {
  "hft": {
    "title": "HFT C++ Engineering",
    "intro": "From your first C++ program to the design of a low-latency trading system.",
    "audience": "For students, working developers and experienced C++ engineers.",
    "modules": [
      {
        "name": "C++ from the first compile",
        "lessons": [
          {
            "id": "cpp-1-1",
            "title": "From source file to executable"
          },
          {
            "id": "cpp-1-2",
            "title": "Values, types and integer overflow"
          },
          {
            "id": "cpp-1-3",
            "title": "Loops, functions and boundary tests"
          },
          {
            "id": "cpp-1-4",
            "title": "Turning a problem statement into a test"
          }
        ]
      },
      {
        "name": "Algorithms under interview pressure",
        "lessons": [
          {
            "id": "cpp-2-1",
            "title": "Time, space and hidden allocations"
          },
          {
            "id": "cpp-2-2",
            "title": "Two pointers and sorted ranges"
          },
          {
            "id": "cpp-2-3",
            "title": "Hash tables, collisions and duplicate keys"
          },
          {
            "id": "cpp-2-4",
            "title": "Trees, heaps and graph traversal"
          }
        ]
      },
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
        "name": "Modern C++ and memory layout",
        "lessons": [
          {
            "id": "hft-2-3",
            "title": "Vector growth and iterator invalidation"
          },
          {
            "id": "hft-2-2",
            "title": "Choosing between flat_map and map"
          },
          {
            "id": "hft-2-4",
            "title": "Virtual dispatch and type erasure"
          },
          {
            "id": "hft-2-1",
            "title": "What survives a coroutine suspension?"
          }
        ]
      },
      {
        "name": "CPU performance and measurement",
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
        "name": "Linux and network programming",
        "lessons": [
          {
            "id": "cpp-6-1",
            "title": "Processes, virtual memory and page faults"
          },
          {
            "id": "cpp-6-2",
            "title": "TCP framing and partial reads"
          },
          {
            "id": "cpp-6-3",
            "title": "UDP multicast, loss and sequence numbers"
          },
          {
            "id": "cpp-6-4",
            "title": "Nonblocking I/O with epoll"
          }
        ]
      },
      {
        "name": "Concurrency and the memory model",
        "lessons": [
          {
            "id": "hft-4-1",
            "title": "Thread lifetime and safe shutdown"
          },
          {
            "id": "cpp-7-2",
            "title": "Locks, deadlocks and condition variables"
          },
          {
            "id": "hft-4-2",
            "title": "Backpressure in a bounded queue"
          },
          {
            "id": "hft-4-3",
            "title": "What acquire and release actually guarantee"
          }
        ]
      },
      {
        "name": "Lock-free communication",
        "lessons": [
          {
            "id": "hft-4-4",
            "title": "Publishing data through an SPSC ring buffer"
          },
          {
            "id": "cpp-8-2",
            "title": "Linearization points and progress guarantees"
          },
          {
            "id": "cpp-8-3",
            "title": "ABA, reclamation and immutable snapshots"
          },
          {
            "id": "cpp-8-4",
            "title": "From one producer to many"
          }
        ]
      },
      {
        "name": "Software design for C++ roles",
        "lessons": [
          {
            "id": "cpp-9-1",
            "title": "Interfaces, policies and dependency boundaries"
          },
          {
            "id": "cpp-9-2",
            "title": "Subscriptions and callback lifetime"
          },
          {
            "id": "cpp-9-3",
            "title": "Command history, undo and exception safety"
          },
          {
            "id": "cpp-9-4",
            "title": "Thread-safe configuration and shutdown"
          }
        ]
      },
      {
        "name": "Market mechanics and matching",
        "lessons": [
          {
            "id": "cpp-10-1",
            "title": "Bids, asks, spreads and price ticks"
          },
          {
            "id": "hft-5-1",
            "title": "Price and time priority in an order book"
          },
          {
            "id": "cpp-10-3",
            "title": "Cancels, amendments and partial executions"
          },
          {
            "id": "cpp-10-4",
            "title": "Fixed-point money and position arithmetic"
          }
        ]
      },
      {
        "name": "Market data and order entry",
        "lessons": [
          {
            "id": "hft-5-3",
            "title": "Decoding binary messages safely"
          },
          {
            "id": "hft-5-2",
            "title": "Recovering from a market data gap"
          },
          {
            "id": "hft-5-4",
            "title": "Orders, acknowledgements and partial fills"
          },
          {
            "id": "hft-6-2",
            "title": "Idempotency after a retry"
          }
        ]
      },
      {
        "name": "Risk, routing and quantitative reasoning",
        "lessons": [
          {
            "id": "cpp-12-1",
            "title": "Position limits and outstanding orders"
          },
          {
            "id": "cpp-12-2",
            "title": "Routing by price, cost and venue state"
          },
          {
            "id": "cpp-12-3",
            "title": "Conditional probability and expected fills"
          },
          {
            "id": "cpp-12-4",
            "title": "Reconciling a position after a disconnect"
          }
        ]
      },
      {
        "name": "Low-latency architecture",
        "lessons": [
          {
            "id": "hft-6-3",
            "title": "Where the tick-to-trade budget goes"
          },
          {
            "id": "hft-6-1",
            "title": "What happens to tail latency during a burst?"
          },
          {
            "id": "cpp-13-3",
            "title": "Packet paths, kernel bypass and CPU affinity"
          },
          {
            "id": "hft-6-4",
            "title": "Deterministic replay and recovery"
          }
        ]
      },
      {
        "name": "The systems interview",
        "lessons": [
          {
            "id": "cpp-14-1",
            "title": "Clarify an ambiguous coding prompt"
          },
          {
            "id": "cpp-14-2",
            "title": "Debug unfamiliar C++ under a time limit"
          },
          {
            "id": "cpp-14-3",
            "title": "Design a resilient service on a whiteboard"
          },
          {
            "id": "cpp-14-4",
            "title": "Defend a performance decision with evidence"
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
