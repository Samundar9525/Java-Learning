const topics = [
  {
    section: "Arrays",
    title: "Create an Array",
    level: "Beginner",
    tags: ["declare", "initialize", "length"],
    summary: "The basic ways to create arrays in Java for DSA input and fixed-size storage.",
    useCase: "Use when the question gives numbers, characters, marks, heights, prices, or any fixed list of values.",
    code: `// Create with known values
int[] nums = {10, 20, 30, 40};

// Create empty array of fixed size
int n = 5;
int[] arr = new int[n];
arr[0] = 7;
arr[1] = 9;

System.out.println(nums.length);
System.out.println(arr[0] + arr[1]);`,
    output: `4
16`
  },
  {
    section: "Arrays",
    title: "Return an Array Answer",
    level: "Template",
    tags: ["method", "return", "int[]"],
    summary: "Many DSA questions ask you to return an array instead of printing the answer.",
    useCase: "Use this style on LeetCode-style questions where the function signature already asks for int[], boolean, int, String, or List<Integer>.",
    code: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                return new int[] {seen.get(need), i};
            }
            seen.put(nums[i], i);
        }

        return new int[] {-1, -1};
    }
}`,
    output: `Input: nums = [2, 7, 11, 15], target = 9
Return: [0, 1]`
  },
  {
    section: "Arrays",
    title: "Return List Answer",
    level: "Template",
    tags: ["List", "ArrayList", "return"],
    summary: "When the answer size is not fixed, collect values in an ArrayList and return it.",
    useCase: "Use when the question asks for all matches, all duplicates, all paths, all leaders, or all selected values.",
    code: `class Solution {
    public List<Integer> findEvenNumbers(int[] nums) {
        List<Integer> ans = new ArrayList<>();

        for (int x : nums) {
            if (x % 2 == 0) {
                ans.add(x);
            }
        }

        return ans;
    }
}`,
    output: `Input: [3, 8, 5, 10, 7]
Return: [8, 10]`
  },
  {
    section: "Arrays",
    title: "Sort and Binary Search",
    level: "Core",
    tags: ["Arrays.sort", "binarySearch", "O(log n)"],
    summary: "The daily driver for sorting, searching, and preparing input for two-pointer problems.",
    useCase: "Use before binary search, two pointers, greedy pairing, interval problems, and frequency compression.",
    code: `import java.util.*;

int[] nums = {5, 2, 8, 1, 3};
Arrays.sort(nums);

int index = Arrays.binarySearch(nums, 5);

System.out.println(Arrays.toString(nums));
System.out.println("5 found at index " + index);`,
    output: `[1, 2, 3, 5, 8]
5 found at index 3`
  },
  {
    section: "Return Types",
    title: "Primitive Return Types",
    level: "All basics",
    tags: ["byte", "short", "int", "long", "float", "double", "char", "boolean"],
    summary: "Java primitive return types return one direct value, not an object.",
    useCase: "Use when the question asks for a count, index, sum, answer flag, average, character, or numeric result.",
    code: `class Solution {
    public int countPositive(int[] nums) {
        int count = 0;
        for (int x : nums) if (x > 0) count++;
        return count;
    }

    public long sumArray(int[] nums) {
        long sum = 0L;
        for (int x : nums) sum += x;
        return sum;
    }

    public double average(int[] nums) {
        long sum = sumArray(nums);
        return (double) sum / nums.length;
    }

    public boolean containsTarget(int[] nums, int target) {
        for (int x : nums) if (x == target) return true;
        return false;
    }

    public char firstCharacter(String s) {
        return s.charAt(0);
    }
}`,
    output: `int -> return 3;
long -> return 10000000000L;
double -> return 4.5;
boolean -> return true;
char -> return 'a';`
  },
  {
    section: "Return Types",
    title: "Return int[]",
    level: "Template",
    tags: ["array", "new int[]", "fixed answer"],
    summary: "Create the answer array and return it directly.",
    useCase: "Use for two sum, next greater element, prefix arrays, indexes, and fixed-size numeric answers.",
    code: `class Solution {
    public int[] something(int[] nums) {
        int[] ans = new int[2];
        ans[0] = nums[0];
        ans[1] = nums[nums.length - 1];

        return ans;
    }
}`,
    output: `Return format:
return ans;
return new int[] {0, 1};`
  },
  {
    section: "Return Types",
    title: "Return boolean[]",
    level: "Template",
    tags: ["boolean array", "visited", "flags"],
    summary: "Use boolean arrays for visited states, true/false answers, and flags per index.",
    useCase: "Use for graph visited arrays, sieve problems, reachable states, and checked positions.",
    code: `class Solution {
    public boolean[] something(int[] nums) {
        boolean[] ans = new boolean[nums.length];

        for (int i = 0; i < nums.length; i++) {
            ans[i] = nums[i] % 2 == 0;
        }

        return ans;
    }
}`,
    output: `Input: [3, 8, 5]
Return: [false, true, false]`
  },
  {
    section: "Return Types",
    title: "Return char[] and String[]",
    level: "Template",
    tags: ["char[]", "String[]", "words"],
    summary: "Return character arrays for string edits and String arrays for grouped text answers.",
    useCase: "Use for reverse string, character transformation, split words, grouped labels, and text results.",
    code: `class Solution {
    public char[] reverseChars(String s) {
        char[] ans = s.toCharArray();

        int left = 0, right = ans.length - 1;
        while (left < right) {
            char temp = ans[left];
            ans[left++] = ans[right];
            ans[right--] = temp;
        }

        return ans;
    }

    public String[] words(String sentence) {
        return sentence.split(" ");
    }
}`,
    output: `char[] return format:
return ans;

String[] return format:
return new String[] {"java", "dsa"};`
  },
  {
    section: "Return Types",
    title: "Return String",
    level: "Template",
    tags: ["String", "StringBuilder", "answer"],
    summary: "Build a String answer and return it, usually with StringBuilder when many edits happen.",
    useCase: "Use for palindrome output, decoded strings, remove digits, reverse words, and formatted answers.",
    code: `class Solution {
    public String something(String s) {
        StringBuilder ans = new StringBuilder();

        for (char ch : s.toCharArray()) {
            if (Character.isLetter(ch)) {
                ans.append(Character.toLowerCase(ch));
            }
        }

        return ans.toString();
    }
}`,
    output: `Return format:
return ans.toString();
return "YES";`
  },
  {
    section: "Return Types",
    title: "Return int[][]",
    level: "Template",
    tags: ["2D array", "matrix", "intervals"],
    summary: "For matrix or interval answers, fill a 2D array and return it.",
    useCase: "Use for intervals, matrix reshape, image problems, coordinates, and fixed row-column output.",
    code: `class Solution {
    public int[][] something(int[] nums) {
        int[][] ans = new int[2][2];

        ans[0][0] = nums[0];
        ans[0][1] = nums[1];
        ans[1][0] = nums[2];
        ans[1][1] = nums[3];

        return ans;
    }
}`,
    output: `Return format:
return ans;
return new int[][] {{1, 2}, {3, 4}};`
  },
  {
    section: "Return Types",
    title: "Return List<Integer>",
    level: "Template",
    tags: ["List", "ArrayList", "dynamic answer"],
    summary: "When the answer size can grow, create an ArrayList and return it as List<Integer>.",
    useCase: "Use for all matching values, leaders, duplicates, traversal order, and collected indexes.",
    code: `class Solution {
    public List<Integer> something(int[] nums) {
        List<Integer> ans = new ArrayList<>();

        for (int x : nums) {
            if (x > 0) {
                ans.add(x);
            }
        }

        return ans;
    }
}`,
    output: `Return format:
return ans;
return new ArrayList<>();`
  },
  {
    section: "Return Types",
    title: "Return List<List<Integer>>",
    level: "Must know",
    tags: ["nested list", "subsets", "matrix list"],
    summary: "Create the outer list, create each inner list, add the inner list, then return the outer list.",
    useCase: "Use for subsets, permutations, combination sum, three sum, graph levels, and grouped answers.",
    code: `class Solution {
    public List<List<Integer>> something(int[] nums) {
        List<List<Integer>> ans = new ArrayList<>();

        List<Integer> row = new ArrayList<>();
        row.add(nums[0]);
        row.add(nums[1]);
        ans.add(row);

        ans.add(Arrays.asList(nums[2], nums[3]));

        return ans;
    }
}`,
    output: `Return format:
return ans;

Example return:
[[1, 2], [3, 4]]`
  },
  {
    section: "Return Types",
    title: "Return Set<Integer>",
    level: "Template",
    tags: ["Set", "HashSet", "unique"],
    summary: "Return a set when the answer only needs unique values.",
    useCase: "Use for unique elements, visited nodes, duplicate removal, and membership-based answers.",
    code: `class Solution {
    public Set<Integer> something(int[] nums) {
        Set<Integer> ans = new HashSet<>();

        for (int x : nums) {
            ans.add(x);
        }

        return ans;
    }
}`,
    output: `Return format:
return ans;
return new HashSet<>();`
  },
  {
    section: "Return Types",
    title: "Return Map<Integer, Integer>",
    level: "Template",
    tags: ["Map", "HashMap", "frequency"],
    summary: "Return a map when the result is key-value data such as frequencies or indexes.",
    useCase: "Use for frequency tables, last index maps, prefix sum counts, and value-to-count results.",
    code: `class Solution {
    public Map<Integer, Integer> something(int[] nums) {
        Map<Integer, Integer> ans = new HashMap<>();

        for (int x : nums) {
            ans.put(x, ans.getOrDefault(x, 0) + 1);
        }

        return ans;
    }
}`,
    output: `Return format:
return ans;
return new HashMap<>();`
  },
  {
    section: "Return Types",
    title: "Return Queue and PriorityQueue",
    level: "Template",
    tags: ["Queue", "ArrayDeque", "PriorityQueue"],
    summary: "Some helper functions can return queues or heaps after building them.",
    useCase: "Use inside your own code for BFS queues, task order, min heap, top K, and scheduling helpers.",
    code: `class Solution {
    public Queue<Integer> buildQueue(int[] nums) {
        Queue<Integer> q = new ArrayDeque<>();
        for (int x : nums) q.offer(x);
        return q;
    }

    public PriorityQueue<Integer> buildMinHeap(int[] nums) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : nums) pq.offer(x);
        return pq;
    }
}`,
    output: `Queue return format:
return q;

PriorityQueue return format:
return pq;`
  },
  {
    section: "Return Types",
    title: "Return void",
    level: "Template",
    tags: ["void", "no return", "modify input"],
    summary: "A void function does not return data; it changes the given array, list, or object directly.",
    useCase: "Use when the platform asks you to modify the input in-place, like reverse array, rotate matrix, or sort colors.",
    code: `class Solution {
    public void something(int[] nums) {
        int left = 0, right = nums.length - 1;

        while (left < right) {
            int temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }

        // No return statement for void.
    }
}`,
    output: `Return format:
No value is returned.
The input array/list is changed directly.`
  },
  {
    section: "Return Types",
    title: "Return Wrapper Types",
    level: "Template",
    tags: ["Integer", "Long", "Double", "Boolean", "Character"],
    summary: "Wrapper classes are object versions of primitive values and can also be returned.",
    useCase: "Use when generics require objects, or when a helper may need to return null for no answer.",
    code: `class Solution {
    public Integer firstPositive(int[] nums) {
        for (int x : nums) {
            if (x > 0) return x;
        }
        return null;
    }

    public Long bigSum(int[] nums) {
        long sum = 0L;
        for (int x : nums) sum += x;
        return sum;
    }

    public Boolean isSorted(int[] nums) {
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] < nums[i - 1]) return false;
        }
        return true;
    }
}`,
    output: `Return format:
return Integer.valueOf(10);
return null;
return true;`
  },
  {
    section: "Return Types",
    title: "Return Map<Integer, List<Integer>>",
    level: "Template",
    tags: ["grouping", "HashMap", "ArrayList"],
    summary: "Use a map of lists when one key can have many values.",
    useCase: "Use for grouping indexes, adjacency lists, anagram groups, frequency buckets, and graph construction.",
    code: `class Solution {
    public Map<Integer, List<Integer>> something(int[] nums) {
        Map<Integer, List<Integer>> ans = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int key = nums[i];
            ans.putIfAbsent(key, new ArrayList<>());
            ans.get(key).add(i);
        }

        return ans;
    }
}`,
    output: `Input: [5, 7, 5]
Return: {5=[0, 2], 7=[1]}`
  },
  {
    section: "Return Types",
    title: "Return Custom Object",
    level: "Template",
    tags: ["class", "object", "Pair"],
    summary: "When one answer needs different fields, create a small class and return its object.",
    useCase: "Use in your own helper methods for pairs, node data, min-max answers, and multiple values with names.",
    code: `class Solution {
    static class Pair {
        int index;
        int value;

        Pair(int index, int value) {
            this.index = index;
            this.value = value;
        }
    }

    public Pair something(int[] nums) {
        int bestIndex = 0;

        for (int i = 1; i < nums.length; i++) {
            if (nums[i] > nums[bestIndex]) {
                bestIndex = i;
            }
        }

        return new Pair(bestIndex, nums[bestIndex]);
    }
}`,
    output: `Return format:
return new Pair(index, value);`
  },
  {
    section: "Arrays",
    title: "Prefix Sum",
    level: "Pattern",
    tags: ["range sum", "subarray", "O(1) query"],
    summary: "Precompute running sums so range-sum questions become constant-time lookups.",
    useCase: "Use for range sum, subarray counting, matrix prefix sums, and problems that ask repeated sum queries.",
    code: `int[] a = {2, 4, 1, 7, 3};
int[] prefix = new int[a.length + 1];

for (int i = 0; i < a.length; i++) {
    prefix[i + 1] = prefix[i] + a[i];
}

int left = 1, right = 3;
int sum = prefix[right + 1] - prefix[left];

System.out.println(sum);`,
    output: `12`
  },
  {
    section: "Arrays",
    title: "Two Pointers",
    level: "Pattern",
    tags: ["sorted", "pairs", "O(n)"],
    summary: "Move from both ends to avoid nested loops when the array is sorted.",
    useCase: "Use for pair sum, removing duplicates, merging, partitioning, and sorted-array decisions.",
    code: `int[] a = {1, 2, 4, 7, 11};
int target = 9;
int left = 0, right = a.length - 1;

while (left < right) {
    int sum = a[left] + a[right];
    if (sum == target) break;
    if (sum < target) left++;
    else right--;
}

System.out.println(a[left] + " + " + a[right]);`,
    output: `2 + 7`
  },
  {
    section: "Strings",
    title: "StringBuilder",
    level: "Core",
    tags: ["mutable", "reverse", "append"],
    summary: "Build and modify strings efficiently instead of creating many temporary String objects.",
    useCase: "Use for palindrome checks, decoding strings, custom formatting, reversing words, and answer building.",
    code: `String s = "dsa";
StringBuilder sb = new StringBuilder();

for (char ch : s.toCharArray()) {
    sb.append(Character.toUpperCase(ch));
}

sb.reverse();
System.out.println(sb.toString());`,
    output: `ASD`
  },
  {
    section: "HashMap",
    title: "Frequency Map",
    level: "Core",
    tags: ["getOrDefault", "counting", "duplicates"],
    summary: "Count values or characters with HashMap using getOrDefault.",
    useCase: "Use for anagrams, two sum, first unique, mode, duplicate detection, and subarray counts.",
    code: `Map<Character, Integer> freq = new HashMap<>();
String word = "banana";

for (char ch : word.toCharArray()) {
    freq.put(ch, freq.getOrDefault(ch, 0) + 1);
}

System.out.println(freq.get('a'));
System.out.println(freq.containsKey('z'));`,
    output: `3
false`
  },
  {
    section: "HashMap",
    title: "Two Sum",
    level: "Classic",
    tags: ["lookup", "index", "O(n)"],
    summary: "Store seen numbers so each new number can check its missing partner in O(1) average time.",
    useCase: "Use whenever a pair, complement, or previous occurrence must be found quickly.",
    code: `int[] nums = {2, 7, 11, 15};
int target = 9;
Map<Integer, Integer> seen = new HashMap<>();

for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (seen.containsKey(need)) {
        System.out.println(seen.get(need) + ", " + i);
        break;
    }
    seen.put(nums[i], i);
}`,
    output: `0, 1`
  },
  {
    section: "Sets",
    title: "HashSet for Uniqueness",
    level: "Core",
    tags: ["contains", "dedupe", "O(1)"],
    summary: "Track membership and remove duplicates without manual searching.",
    useCase: "Use for visited states, duplicate checks, unique counts, and cycle detection helpers.",
    code: `int[] nums = {4, 2, 4, 1, 2};
Set<Integer> unique = new HashSet<>();

for (int x : nums) {
    unique.add(x);
}

System.out.println(unique.size());
System.out.println(unique.contains(4));`,
    output: `3
true`
  },
  {
    section: "Lists",
    title: "ArrayList Basics",
    level: "Core",
    tags: ["dynamic array", "add", "get"],
    summary: "Use ArrayList when you need a growable array with fast index access.",
    useCase: "Use for adjacency lists, collected answers, dynamic input, and sorted collections.",
    code: `List<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);
list.add(1, 15);

for (int x : list) {
    System.out.print(x + " ");
}`,
    output: `10 15 20`
  },
  {
    section: "Stack Queue",
    title: "ArrayDeque as Stack",
    level: "Core",
    tags: ["push", "pop", "peek"],
    summary: "ArrayDeque is the usual modern choice for stack and queue operations in Java.",
    useCase: "Use for parentheses, monotonic stack, DFS, undo simulation, and next greater element.",
    code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.peek());
System.out.println(stack.pop());
System.out.println(stack.pop());`,
    output: `30
30
20`
  },
  {
    section: "Stack Queue",
    title: "Queue for BFS",
    level: "Pattern",
    tags: ["offer", "poll", "level order"],
    summary: "Queue order is the heart of breadth-first search and shortest path in unweighted graphs.",
    useCase: "Use for BFS, level order traversal, rotten oranges, nearest cell, and shortest steps.",
    code: `Queue<Integer> q = new ArrayDeque<>();
q.offer(1);
q.offer(2);
q.offer(3);

while (!q.isEmpty()) {
    System.out.print(q.poll() + " ");
}`,
    output: `1 2 3`
  },
  {
    section: "Heap",
    title: "PriorityQueue Min Heap",
    level: "Core",
    tags: ["heap", "top k", "greedy"],
    summary: "PriorityQueue gives fast access to the smallest item by default.",
    useCase: "Use for top K, k-way merge, Dijkstra, scheduling, median stream, and greedy picks.",
    code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.offer(5);
pq.offer(1);
pq.offer(3);

while (!pq.isEmpty()) {
    System.out.print(pq.poll() + " ");
}`,
    output: `1 3 5`
  },
  {
    section: "Sorting",
    title: "Custom Comparator",
    level: "Core",
    tags: ["lambda", "objects", "reverse"],
    summary: "Sort arrays or lists by your own rule using a comparator.",
    useCase: "Use for intervals, custom objects, frequency sorting, lexicographic tie-breaks, and greedy order.",
    code: `int[][] intervals = {{5, 7}, {1, 3}, {2, 4}};

Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

for (int[] in : intervals) {
    System.out.print(Arrays.toString(in) + " ");
}`,
    output: `[1, 3] [2, 4] [5, 7]`
  },
  {
    section: "Graphs",
    title: "Adjacency List",
    level: "Pattern",
    tags: ["graph", "ArrayList", "edges"],
    summary: "Represent sparse graphs with lists of neighbors for each node.",
    useCase: "Use for DFS, BFS, connected components, topological sort, and shortest path problems.",
    code: `int n = 4;
List<List<Integer>> graph = new ArrayList<>();
for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

graph.get(0).add(1);
graph.get(0).add(2);
graph.get(2).add(3);

System.out.println(graph.get(0));
System.out.println(graph.get(2));`,
    output: `[1, 2]
[3]`
  },
  {
    section: "Graphs",
    title: "DFS Visited",
    level: "Pattern",
    tags: ["recursion", "visited", "components"],
    summary: "Mark nodes as visited so traversal does not loop forever.",
    useCase: "Use for islands, components, cycle checks, paths, trees, and backtracking-style graph walks.",
    code: `static void dfs(int node, List<List<Integer>> g, boolean[] seen) {
    seen[node] = true;
    System.out.print(node + " ");

    for (int next : g.get(node)) {
        if (!seen[next]) dfs(next, g, seen);
    }
}`,
    output: `0 1 2 3`
  },
  {
    section: "DP",
    title: "1D Dynamic Programming",
    level: "Pattern",
    tags: ["memo", "tabulation", "fib"],
    summary: "Store answers to smaller states so repeated work disappears.",
    useCase: "Use for stairs, house robber, coin change, knapsack variants, LIS, and grid paths.",
    code: `int n = 6;
int[] dp = new int[n + 1];
dp[0] = 0;
dp[1] = 1;

for (int i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
}

System.out.println(dp[n]);`,
    output: `8`
  },
  {
    section: "Input",
    title: "Fast Scanner Template",
    level: "Template",
    tags: ["BufferedInputStream", "contest", "speed"],
    summary: "A fast input helper matters when Scanner becomes too slow for large test cases.",
    useCase: "Use in contests and online judges with large input size or many integer reads.",
    code: `static class FastScanner {
    private final byte[] buffer = new byte[1 << 16];
    private int ptr = 0, len = 0;
    private final InputStream in = System.in;

    int read() throws IOException {
        if (ptr >= len) {
            len = in.read(buffer);
            ptr = 0;
            if (len <= 0) return -1;
        }
        return buffer[ptr++];
    }
}`,
    output: `Use nextInt()/nextLong() wrappers around read().`
  }
];

const sectionTabs = document.querySelector("#sectionTabs");
const topicGrid = document.querySelector("#topicGrid");
const searchInput = document.querySelector("#searchInput");
const codeBlock = document.querySelector("#codeBlock");
const outputBlock = document.querySelector("#outputBlock");
const activeTitle = document.querySelector("#activeTitle");
const useCase = document.querySelector("#useCase");
const copyBtn = document.querySelector("#copyBtn");
const topicCount = document.querySelector("#topicCount");
const sectionCount = document.querySelector("#sectionCount");

let activeSection = "All";
let activeTopic = topics[0];
let typeTimer = null;

const sections = ["All", ...new Set(topics.map((topic) => topic.section))];

function renderTabs() {
  sectionTabs.innerHTML = sections.map((section) => {
    const count = section === "All"
      ? topics.length
      : topics.filter((topic) => topic.section === section).length;

    return `<button class="tab-btn ${section === activeSection ? "active" : ""}" type="button" data-section="${section}">
      <span>${section}</span>
      <strong>${count}</strong>
    </button>`;
  }).join("");

  sectionTabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeSection = button.dataset.section;
      renderTabs();
      renderTopics();
    });
  });
}

function getFilteredTopics() {
  const query = searchInput.value.trim().toLowerCase();

  return topics.filter((topic) => {
    const inSection = activeSection === "All" || topic.section === activeSection;
    const haystack = [
      topic.section,
      topic.title,
      topic.summary,
      topic.useCase,
      topic.level,
      ...topic.tags
    ].join(" ").toLowerCase();

    return inSection && haystack.includes(query);
  });
}

function renderTopics() {
  const filtered = getFilteredTopics();
  topicCount.textContent = `${filtered.length} topic${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    topicGrid.innerHTML = `<div class="empty">No matching Java DSA topic found. Try array, map, graph, queue, dp, or sorting.</div>`;
    return;
  }

  topicGrid.innerHTML = filtered.map((topic, index) => `
    <article class="topic-card ${topic.title === activeTopic.title ? "active" : ""}" tabindex="0" data-index="${topics.indexOf(topic)}">
      <div class="topic-meta">
        <span class="pill">${topic.section}</span>
        <span class="difficulty">${topic.level}</span>
      </div>
      <h3>${topic.title}</h3>
      <p>${topic.summary}</p>
      <div class="tags">${topic.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
    </article>
  `).join("");

  topicGrid.querySelectorAll(".topic-card").forEach((card) => {
    const choose = () => selectTopic(topics[Number(card.dataset.index)]);
    card.addEventListener("click", choose);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose();
      }
    });
  });
}

function selectTopic(topic) {
  activeTopic = topic;
  activeTitle.textContent = `${topic.section} / ${topic.title}`;
  outputBlock.textContent = topic.output;
  useCase.textContent = topic.useCase;
  renderTopics();
  typeCode(getDisplayCode(topic));
}

function getDisplayCode(topic) {
  const code = topic.code.trim();
  if (code.startsWith("import ")) return code;

  const needsIo = code.includes("InputStream") || code.includes("IOException");
  const imports = needsIo ? "import java.io.*;\nimport java.util.*;" : "import java.util.*;";

  return `${imports}\n\n${code}`;
}

function typeCode(code) {
  clearInterval(typeTimer);
  codeBlock.textContent = "";
  let index = 0;

  typeTimer = setInterval(() => {
    codeBlock.textContent += code[index] || "";
    index++;

    if (index > code.length) {
      clearInterval(typeTimer);
    }
  }, 32);
}

searchInput.addEventListener("input", renderTopics);

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(getDisplayCode(activeTopic));
    copyBtn.textContent = "Copied";
    setTimeout(() => {
      copyBtn.textContent = "Copy Code";
    }, 1200);
  } catch {
    copyBtn.textContent = "Select Code";
    setTimeout(() => {
      copyBtn.textContent = "Copy Code";
    }, 1200);
  }
});

sectionCount.textContent = sections.length - 1;
renderTabs();
renderTopics();
selectTopic(activeTopic);
