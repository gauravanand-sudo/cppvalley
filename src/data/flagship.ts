import plan from "./hft-plan.json";
import { hftProjects, hftMockLoops } from "./hft-interview-prep";
import { runnableProblems } from "./problem-bank";

const assignments: {name:string;problems:string[];projects:string[];proof:string;question:string;mock?:string}[]=[
  {
    "name": "Modern C++",
    "problems": [
      "move-only-owner",
      "reverse-a-string-without-extra-allocation",
      "find-the-largest-single-trade",
      "remove-adjacent-duplicate-characters",
      "implement-a-simple-factory-for-shape-objects",
      "implement-a-singleton-configuration-holder",
      "merge-two-sorted-vectors",
      "compute-word-frequencies-with-unordered-map",
      "find-the-first-duplicate-identifier",
      "lru-cache"
    ],
    "projects": [
      "cpp-lifetime-audit",
      "cpp-binary-codec",
      "cpp-fixed-point",
      "cpp-fixed-vector",
      "cpp-memory-pool",
      "cpp-bounded-cache"
    ],
    "proof": "Repair a dangling view and demonstrate that every resource is released once on the error path.",
    "question": "What does a move actually guarantee about the source object?",
    "mock": "lifetime"
  },
  {
    "name": "CPU, Linux & low-latency performance",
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
    "name": "C++ concurrency & multithreading",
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
    "name": "Atomics & lock-free C++",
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
    "name": "Design patterns & low-level design",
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
    "name": "Low-latency trading systems",
    "problems": [
      "find-the-tightest-bid-ask-spread",
      "detect-a-crossed-or-locked-market",
      "validate-exchange-lot-size-rules",
      "trade-notional",
      "market-sequence-gaps",
      "create-a-state-machine-for-a-door-lock",
      "detect-duplicate-task-completion-events",
      "calculate-gross-and-net-exposure",
      "strategy-routing"
    ],
    "projects": [
      "hft-matching",
      "cpp-fixed-point",
      "hft-recovery",
      "hft-order-gateway",
      "hft-fix-session",
      "cpp-binary-codec",
      "hft-risk",
      "hft-smart-router",
      "hft-drop-copy"
    ],
    "proof": "Reconcile a replayed feed with a reference order book. Test duplicate fills and a missing sequence number.",
    "question": "Which state must survive a restart to avoid processing a fill twice?"
  },
  {
    "name": "Distributed systems & databases",
    "problems": [
      "lru-cache",
      "find-the-first-duplicate-identifier",
      "strategy-routing",
      "merge-two-sorted-vectors",
      "compute-word-frequencies-with-unordered-map"
    ],
    "projects": [
      "hft-onsite-change",
      "hft-tick-trade",
      "cpp-bounded-cache",
      "cpp-fixed-vector"
    ],
    "proof": "Run a replicated event consumer through a timeout, a retry and a failover. Compare the final records.",
    "question": "What can a caller infer from a timeout after a write?"
  },
  {
    "name": "Network hardware & kernel bypass",
    "problems": [
      "market-sequence-gaps",
      "calculate-round-trip-timestamp-latency",
      "bounded-ring-buffer"
    ],
    "projects": [
      "linux-epoll-service",
      "linux-multicast-replay",
      "hft-tick-trade",
      "linux-nic-path",
      "linux-tail-regression",
      "hft-market-replay"
    ],
    "proof": "Trace packet ownership from the NIC to the application. Record two timing sources and their limitations.",
    "question": "What is the tradeoff between continuous polling and interrupt-driven reception?"
  },
  {
    "name": "Trading capstone & specialist C++",
    "problems": [
      "calculate-round-trip-timestamp-latency",
      "bounded-ring-buffer",
      "market-sequence-gaps",
      "create-a-state-machine-for-a-door-lock",
      "detect-duplicate-task-completion-events",
      "find-the-tightest-bid-ask-spread",
      "detect-a-crossed-or-locked-market",
      "validate-exchange-lot-size-rules",
      "trade-notional"
    ],
    "projects": [
      "hft-tick-trade",
      "linux-nic-path",
      "linux-tail-regression",
      "hft-market-replay",
      "hft-recovery",
      "hft-order-gateway",
      "hft-fix-session",
      "cpp-binary-codec",
      "hft-matching",
      "cpp-fixed-point"
    ],
    "proof": "Draw the complete feed-to-order path. Measure stage timings, replay a burst and explain the slowest stage.",
    "question": "Throughput is flat but p99 doubled. What would you measure first?",
    "mock": "systems"
  },
  {
    "name": "Coding & systems interviews",
    "problems": [
      "lru-cache",
      "find-the-first-duplicate-identifier",
      "strategy-routing",
      "merge-two-sorted-vectors",
      "compute-word-frequencies-with-unordered-map",
      "count-active-threads-from-start-and-join-events",
      "detect-a-missing-thread-join-in-a-trace",
      "mutex-ownership-trace",
      "count-condition-variable-notifications",
      "determine-whether-a-barrier-can-release"
    ],
    "projects": [
      "hft-onsite-change",
      "hft-tick-trade",
      "cpp-bounded-cache",
      "cpp-fixed-vector",
      "cpp-pool-shutdown",
      "cpp-litmus-lab"
    ],
    "proof": "Run the four-stage mock. Record your weakest answer, fix it and repeat the round with a changed requirement.",
    "question": "Which design choice would you reverse if memory were halved?",
    "mock": "onsite"
  },
  {
    "name": "Career preparation & targeted revision",
    "problems": [
      "merge-two-sorted-vectors",
      "compute-word-frequencies-with-unordered-map",
      "find-the-first-duplicate-identifier",
      "lru-cache",
      "strategy-routing"
    ],
    "projects": [
      "cpp-bounded-cache",
      "cpp-fixed-vector",
      "hft-onsite-change",
      "hft-tick-trade"
    ],
    "proof": "Reattempt the weakest coding and systems assessments with fresh inputs. Attach a reproducible portfolio example.",
    "question": "Which result in your portfolio would change under a different workload?",
    "mock": "screen"
  }
];

function requireLink<T>(value:T|undefined, key:string):T {
 if(!value) throw Error("Broken HFT curriculum link "+key);
 return value;
}

export const curriculum=plan.map(module=>{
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
