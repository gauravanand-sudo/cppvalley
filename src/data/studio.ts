export const tracks = {
  hft: {
    label: "HFT C++",
    title: "Build a tick replay engine",
    intro: "Take a file of market events, replay it in order and measure the slowest 1% of updates.",
    tools: "C++20 · Linux · Basic STL",
    pitch: "A guided C++ implementation, malformed feed fixtures, a benchmark harness and a mock design review.",
    sample: "Who owns the feed?",
    question: "You move an open feed into a reader. Which object should close it?",
    answer: "Only the reader. A move transfers ownership. The source should be safe to destroy and should release nothing. Deleting copy operations prevents two owners from closing the same file.",
    code: `#include <cassert>
#include <cstdio>
#include <memory>
#include <utility>

int main() {
  using Feed = std::unique_ptr<std::FILE,
                               int (*)(std::FILE*)>;
  Feed file(std::tmpfile(), &std::fclose);
  if (!file) return 1;
  auto reader = std::move(file);
  assert(!file && reader);
  // reader closes the file at scope exit
}`,
    check: "Save as feed.cpp and run g++ -std=c++20 feed.cpp && ./a.out. Expect a silent exit with status 0. Replace std::move(file) with file. Explain why compilation fails.",
    weeks: [
      ["Own the input", "Run the ownership example. Draw the two handles before and after the move.", "Write three CSV rows with sequence, integer price and quantity. Open the fixture using the same deleter.", "Return the handle from a factory. Reject a missing file.", "Read the first line into a bounded buffer. Reject a truncated row.", "Throw after opening. Check that repeated failures leave the descriptor count unchanged.", "Write a read loop and count all three rows. Test an empty file.", "Explain who closes the file on each exit. Save the command and tests."],
      ["Decode each tick", "Define Tick with fixed-width integer fields and an example input.", "Split a row with string_view. Document when the views expire.", "Use from_chars for the sequence. Reject trailing garbage and overflow.", "Parse price and quantity. Reject nonpositive values and extra columns.", "Return a typed error with a line number. Test malformed fields.", "Replay ten valid rows and three broken ones. Count every rejection.", "Show the smallest input that used to fail. Add a regression test."],
      ["Replay in order", "Define the first valid sequence and your gap policy.", "Detect duplicates before updating totals.", "Stop on a missing sequence and report expected versus observed.", "Accumulate quantity with an overflow check.", "Add deterministic output for a fixed input. Compare two runs.", "Replay a synthetic burst and verify totals against a simple reference.", "Explain what to persist to resume without counting a tick twice."],
      ["Measure tail latency", "Generate a repeatable large fixture. Record hardware and compiler flags.", "Separate input loading from parsing and replay.", "Time replay with steady_clock. Estimate clock overhead.", "Sort samples and report nearest-rank p50 and p99 with sample size.", "Change one allocation. Repeat with the same fixture and validate totals.", "Run five trials. Show variation and distinguish replay time from network latency.", "Publish the fixture, tests and results. Defend one tradeoff in a three-minute walkthrough."]
    ]
  },
  ai: {
    label: "AI Systems",
    title: "Build an evaluated search service",
    intro: "Compare retrieval methods, inspect missed answers and choose a design within a latency budget.",
    tools: "Python 3 · Basic vectors · CPU",
    pitch: "A reference retrieval service, a labelled test set, a performance report and an architecture review.",
    sample: "Can you rank the right passage?",
    question: "A query matches one passage exactly. Can a longer, weaker match outrank it?",
    answer: "Yes. Raw dot products reward magnitude. Cosine similarity removes that effect for nonzero vectors. Whether that helps real search needs a labelled test set.",
    code: `from math import hypot

q = (1, 0)
docs = {"exact": (1, 0), "long": (2, 5)}

def dot(v):
    return sum(a*b for a, b in zip(q, v))

def cosine(v):
    return dot(v) / (hypot(*q) * hypot(*v))

print(max(docs, key=lambda k: dot(docs[k])))
print(max(docs, key=lambda k: cosine(docs[k])))`,
    check: "Run with Python 3. Expect long, then exact. Add a zero vector and define a policy for it. Record the ranking change.",
    weeks: [
      ["Build a baseline", "Run the ranking example. Explain why the winner changes.", "Collect 12 short public passages and give each a stable ID.", "Write six queries and label one relevant passage per query before testing.", "Tokenize lowercase text. Rank by shared unique words.", "Break ties by ID. Return no result for an empty query.", "Compute hit rate at 1 and 3. Inspect the top miss.", "Save the fixture, baseline scores and one failure explanation."],
      ["Compare retrievers", "Build a vocabulary from passages only.", "Represent each passage with a word count vector.", "Implement cosine similarity with a zero-vector policy.", "Compare the same six queries against keyword overlap.", "Add a synonym query and explain why both methods can fail.", "Try a local sentence embedding model or compare word and character n-grams on CPU.", "Write a decision note with quality, latency and memory for each method."],
      ["Serve the index", "Define a request and a response with passage IDs and scores.", "Wrap retrieval in a local Python HTTP endpoint.", "Bound query length and cap the number of returned results.", "Test empty requests, unknown words and malformed input.", "Add a versioned index and switch to a rebuilt copy between requests.", "Replay 100 local requests. Record p50 and p95 and separate cold start.", "Demonstrate fallback to the baseline when the new index is unavailable."],
      ["Defend the design", "Freeze the design and write ten new held-out queries.", "Measure hit rate and latency against the baseline on this set.", "Group misses by ambiguity, missing evidence and vocabulary.", "Estimate memory for 1 million vectors at your chosen dimension and precision.", "Pick a latency objective and define an alert and rollback rule.", "Draw the request flow, update path and data retention boundary.", "Present a one-page recommendation with costs, limitations and a reproducible evaluation command."]
    ]
  }
} as const;

export type Track = keyof typeof tracks;
export const ids: Track[] = ["hft","ai"];
export const channel = "https://www.youtube.com/@cppvalley";
export const drills = [
  [
    "Two Sum",
    "two-sum"
  ],
  [
    "Contains Duplicate",
    "contains-duplicate"
  ],
  [
    "Valid Anagram",
    "valid-anagram"
  ],
  [
    "Group Anagrams",
    "group-anagrams"
  ],
  [
    "Product of Array Except Self",
    "product-of-array-except-self"
  ],
  [
    "Longest Consecutive Sequence",
    "longest-consecutive-sequence"
  ],
  [
    "Valid Sudoku",
    "valid-sudoku"
  ],
  [
    "Majority Element",
    "majority-element"
  ],
  [
    "Remove Duplicates from Sorted Array",
    "remove-duplicates-from-sorted-array"
  ],
  [
    "Remove Element",
    "remove-element"
  ],
  [
    "Merge Sorted Array",
    "merge-sorted-array"
  ],
  [
    "First Missing Positive",
    "first-missing-positive"
  ],
  [
    "Subarray Sum Equals K",
    "subarray-sum-equals-k"
  ],
  [
    "Contiguous Array",
    "contiguous-array"
  ],
  [
    "Subarray Sums Divisible by K",
    "subarray-sums-divisible-by-k"
  ],
  [
    "Continuous Subarray Sum",
    "continuous-subarray-sum"
  ]
];
