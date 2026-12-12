import { courses } from "./video-courses";
import { hftProjects, hftMockLoops } from "./hft-interview-prep";
import { runnableProblems } from "./problem-bank";

const assignments: {name:string;problems:string[];projects:string[];proof:string;question:string;mock?:string}[]=[
  {
    "name": "C++ from the first compile",
    "problems": [
      "reverse-a-string-without-extra-allocation",
      "find-the-largest-single-trade",
      "remove-adjacent-duplicate-characters"
    ],
    "projects": [
      "cpp-fixed-point",
      "cpp-fixed-vector"
    ],
    "proof": "Write a single-pass maximum finder. Define the empty-input result and test negative values.",
    "question": "Can you explain a compiler error, a linker error and a wrong answer using one program?"
  },
  {
    "name": "Algorithms under interview pressure",
    "problems": [
      "merge-two-sorted-vectors",
      "compute-word-frequencies-with-unordered-map",
      "find-the-first-duplicate-identifier",
      "lru-cache"
    ],
    "projects": [
      "cpp-bounded-cache",
      "cpp-fixed-vector"
    ],
    "proof": "Merge two sorted feeds with duplicate timestamps. Explain your tie rule and extra memory.",
    "question": "What changes if both inputs are streams larger than memory?",
    "mock": "screen"
  },
  {
    "name": "Ownership and lifetime",
    "problems": [
      "move-only-owner",
      "reverse-a-string-without-extra-allocation"
    ],
    "projects": [
      "cpp-lifetime-audit",
      "cpp-binary-codec"
    ],
    "proof": "Repair a dangling view and demonstrate that every resource is released once on the error path.",
    "question": "What does a move actually guarantee about the source object?",
    "mock": "lifetime"
  },
  {
    "name": "Modern C++ and memory layout",
    "problems": [
      "implement-a-simple-factory-for-shape-objects",
      "implement-a-singleton-configuration-holder"
    ],
    "projects": [
      "cpp-memory-pool",
      "cpp-fixed-vector"
    ],
    "proof": "Measure the allocations triggered by a growing vector. Repeat after reserving capacity.",
    "question": "Which references survive a reallocation and how would you prove it?"
  },
  {
    "name": "CPU performance and measurement",
    "problems": [
      "calculate-round-trip-timestamp-latency",
      "merge-two-sorted-vectors"
    ],
    "projects": [
      "linux-cache-lab",
      "linux-clock-lab"
    ],
    "proof": "Compare padded and unpadded counters. Report hardware, run count, median and p99.",
    "question": "How could clock overhead or a different CPU core change your result?"
  },
  {
    "name": "Linux and network programming",
    "problems": [
      "market-sequence-gaps",
      "calculate-round-trip-timestamp-latency"
    ],
    "projects": [
      "linux-epoll-service",
      "linux-multicast-replay"
    ],
    "proof": "Decode one frame split across reads and two frames arriving together. Reject an excessive length.",
    "question": "What state survives a partial read, and what happens if the peer stops sending?"
  },
  {
    "name": "Concurrency and the memory model",
    "problems": [
      "count-active-threads-from-start-and-join-events",
      "detect-a-missing-thread-join-in-a-trace",
      "mutex-ownership-trace",
      "count-condition-variable-notifications",
      "determine-whether-a-barrier-can-release"
    ],
    "projects": [
      "cpp-pool-shutdown",
      "cpp-litmus-lab"
    ],
    "proof": "Stop a queue with a blocked producer and consumer. Show that both exit without losing accepted work.",
    "question": "Why must a condition variable wait recheck its predicate?"
  },
  {
    "name": "Lock-free communication",
    "problems": [
      "bounded-ring-buffer",
      "simulate-an-atomic-counter-increment-stream",
      "detect-duplicate-task-completion-events"
    ],
    "projects": [
      "cpp-spsc-ring",
      "cpp-mpmc-queue",
      "cpp-snapshot-reclaim"
    ],
    "proof": "Wrap a small ring repeatedly and verify the sequence under stress. Draw the publication and reuse edges.",
    "question": "Why can a correct single-producer queue fail with two producers?",
    "mock": "concurrency"
  },
  {
    "name": "Software design for C++ roles",
    "problems": [
      "build-a-strategy-based-arithmetic-calculator",
      "observer-dispatch",
      "build-a-command-object-for-increment-operations",
      "implement-a-command-history-with-undo"
    ],
    "projects": [
      "cpp-order-dispatch",
      "hft-onsite-change"
    ],
    "proof": "Add undo to an existing API without changing its clients. Test a failed command.",
    "question": "What breaks if a listener unsubscribes during dispatch?",
    "mock": "collaborative"
  },
  {
    "name": "Market mechanics and matching",
    "problems": [
      "find-the-tightest-bid-ask-spread",
      "detect-a-crossed-or-locked-market",
      "validate-exchange-lot-size-rules",
      "trade-notional"
    ],
    "projects": [
      "hft-matching",
      "cpp-fixed-point"
    ],
    "proof": "Match one incoming order against two resting orders. Check FIFO, remaining size and conserved quantity.",
    "question": "When should a price change lose queue priority?"
  },
  {
    "name": "Market data and order entry",
    "problems": [
      "market-sequence-gaps",
      "create-a-state-machine-for-a-door-lock",
      "detect-duplicate-task-completion-events"
    ],
    "projects": [
      "hft-recovery",
      "hft-order-gateway",
      "hft-fix-session",
      "cpp-binary-codec"
    ],
    "proof": "Replay a duplicate fill and a missing message. Reconcile the recovered state against an uninterrupted run.",
    "question": "How do you distinguish a retry from a second legitimate order?"
  },
  {
    "name": "Risk, routing and quantitative reasoning",
    "problems": [
      "calculate-gross-and-net-exposure",
      "strategy-routing",
      "trade-notional"
    ],
    "projects": [
      "hft-risk",
      "hft-smart-router",
      "hft-drop-copy"
    ],
    "proof": "Calculate worst-case exposure under two outstanding orders. Test a partial fill followed by a cancel.",
    "question": "Two venues share a failure mode. Why might multiplying fill probabilities mislead you?"
  },
  {
    "name": "Low-latency architecture",
    "problems": [
      "calculate-round-trip-timestamp-latency",
      "bounded-ring-buffer"
    ],
    "projects": [
      "hft-tick-trade",
      "linux-nic-path",
      "linux-tail-regression",
      "hft-market-replay"
    ],
    "proof": "Draw the complete feed-to-order path. Measure stage timings, replay a burst and explain the slowest stage.",
    "question": "Throughput is flat but p99 doubled. What would you measure first?",
    "mock": "systems"
  },
  {
    "name": "The systems interview",
    "problems": [
      "lru-cache",
      "find-the-first-duplicate-identifier",
      "strategy-routing"
    ],
    "projects": [
      "hft-onsite-change",
      "hft-tick-trade"
    ],
    "proof": "Run the four-stage mock. Record your weakest answer, fix it and repeat the round with a changed requirement.",
    "question": "Which design choice would you reverse if memory were halved?",
    "mock": "onsite"
  }
];

function requireLink<T>(value:T|undefined, key:string):T {
 if(!value) throw Error("Broken HFT curriculum link "+key);
 return value;
}

export const curriculum=courses.hft.modules.map(module=>{
 const a=requireLink(assignments.find(x=>x.name===module.name),module.name);
 return {...module,proof:a.proof,question:a.question,
   problems:a.problems.map(slug=>{
    const {title}=requireLink(runnableProblems.find(p=>p.slug===slug),slug);
    return {slug,title};
   }),
   projects:a.projects.map(id=>requireLink(hftProjects.find(p=>p.id===id),id)),
   mock:a.mock?requireLink(hftMockLoops.find(m=>m.id===a.mock),a.mock):null
 };
});
