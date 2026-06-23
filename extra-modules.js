// ============================================================
// EXTRA MODULE STEPS — fills remaining modules with more content
// Called after main.js loads — extends MODULES in place
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Module 2 — add more steps
  MODULES[1].steps.push({
    title: "While Loops & Break/Continue",
    content: `
<div class="content-block">
  <h3>while — Loop Until False</h3>
  <p>The <span class="inline-code">while</span> loop repeats as long as a condition is true. Use it when you don't know in advance how many iterations you'll need.</p>
  <div class="info-box warn"><strong>⚠️ Infinite Loops</strong>If the condition never becomes <span class="inline-code">False</span>, the loop runs forever. Always ensure the loop variable changes inside the loop.</div>
</div>
<div class="content-block">
  <h3>break and continue</h3>
  <ul>
    <li><span class="inline-code">break</span> — exit the loop immediately</li>
    <li><span class="inline-code">continue</span> — skip the rest of this iteration, go to next</li>
    <li><span class="inline-code">else</span> on a loop — runs only if loop completed normally (no break)</li>
  </ul>
</div>`,
    code: `# Basic while loop
count = 0
while count < 5:
    print(f"Count: {count}")
    count += 1

print("Done!")
print()

# break — exit early
print("Finding first number divisible by 7:")
n = 1
while True:
    if n % 7 == 0:
        print(f"  Found: {n}")
        break
    n += 1

# continue — skip iterations
print("\\nOdd numbers from 1-10:")
for i in range(1, 11):
    if i % 2 == 0:
        continue  # Skip evens
    print(f"  {i}", end=" ")
print()

# while with else
print("\\nSearching for 13 in list:")
data = [5, 8, 3, 11, 2, 9]
target = 13
i = 0
while i < len(data):
    if data[i] == target:
        print(f"Found {target} at index {i}")
        break
    i += 1
else:
    print(f"{target} not found in {data}")

# Password retry simulation
print("\\nPassword simulation:")
passwords = ["wrong", "nope", "secret123"]
attempts = 0
for attempt in passwords:
    attempts += 1
    if attempt == "secret123":
        print(f"Access granted after {attempts} attempt(s)!")
        break
    print(f"Attempt {attempts}: '{attempt}' — denied")`
  });

  // Module 3 — add more steps
  MODULES[2].steps.push({
    title: "Lambda, Map & Filter",
    content: `
<div class="content-block">
  <h3>Lambda — Anonymous Functions</h3>
  <p>A <span class="inline-code">lambda</span> is a small, throwaway function written in a single line. It can take any number of arguments but can only have one expression.</p>
  <p>Syntax: <span class="inline-code">lambda args: expression</span></p>
  <div class="info-box tip"><strong>💡 When to Use</strong>Use lambdas as arguments to functions like <span class="inline-code">sorted()</span>, <span class="inline-code">map()</span>, <span class="inline-code">filter()</span>. For anything more complex, write a proper <span class="inline-code">def</span>.</div>
</div>
<div class="content-block">
  <h3>map() and filter()</h3>
  <p><span class="inline-code">map(fn, iterable)</span> applies a function to every element. <span class="inline-code">filter(fn, iterable)</span> keeps only elements where the function returns <span class="inline-code">True</span>.</p>
  <p>Both return iterators — wrap with <span class="inline-code">list()</span> to see the results.</p>
</div>`,
    code: `# Lambda basics
square = lambda x: x ** 2
add = lambda a, b: a + b

print(square(5))      # 25
print(add(3, 4))      # 7

# Sorting with lambda key
students = [
    {"name": "Alice", "grade": 95, "age": 20},
    {"name": "Bob",   "grade": 87, "age": 22},
    {"name": "Carol", "grade": 91, "age": 19},
    {"name": "Dave",  "grade": 87, "age": 21},
]

# Sort by grade descending, then name
ranked = sorted(students, key=lambda s: (-s["grade"], s["name"]))
print("\\nRankings:")
for i, s in enumerate(ranked, 1):
    print(f"  {i}. {s['name']:8} — Grade: {s['grade']}")

# map() — transform every element
nums = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x**2, nums))
names = [s["name"] for s in students]
upper = list(map(str.upper, names))

print(f"\\nSquares:    {squares}")
print(f"Uppercase:  {upper}")

# filter() — keep matching elements
evens = list(filter(lambda x: x % 2 == 0, range(1, 11)))
honor = list(filter(lambda s: s["grade"] >= 90, students))
honor_names = [s["name"] for s in honor]

print(f"\\nEven numbers: {evens}")
print(f"Honor roll:   {honor_names}")

# Combining map + filter
words = ["python", "java", "rust", "go", "ruby", "c++"]
long_upper = list(map(str.upper, filter(lambda w: len(w) > 3, words)))
print(f"\\nLanguages (4+ chars, uppercase): {long_upper}")`
  });

  // Module 4 — add dict step
  MODULES[3].steps.push({
    title: "Dictionaries & Sets",
    content: `
<div class="content-block">
  <h3>Dictionaries — Key-Value Maps</h3>
  <p>A dictionary maps unique keys to values. Keys can be any immutable type (strings, numbers, tuples). Dictionaries are <strong>ordered</strong> (insertion order) since Python 3.7+.</p>
  <p>Dictionaries are the go-to structure for representing objects, records, and mappings in Python.</p>
</div>
<div class="content-block">
  <h3>Sets — Unique Collections</h3>
  <p>A set stores unique, unordered elements. Sets are perfect for membership testing, deduplication, and set-theoretic operations (union, intersection, difference).</p>
</div>
<div class="info-box success"><strong>✅ O(1) Lookup</strong>Both dicts and sets use hash tables under the hood — membership tests are O(1) regardless of size.</div>`,
    code: `# Dictionary creation
person = {
    "name": "Alice",
    "age": 30,
    "skills": ["Python", "ML", "SQL"],
    "active": True
}

# Access and modify
print(person["name"])
print(person.get("salary", "Not specified"))  # Safe get with default

person["age"] = 31
person["role"] = "Engineer"
del person["active"]

# Iterating dictionaries
print("\\nPerson details:")
for key, value in person.items():
    print(f"  {key}: {value}")

# Dictionary comprehension
squares = {x: x**2 for x in range(1, 8)}
print(f"\\nSquares: {squares}")

# Nested dict — real-world structure
inventory = {
    "widget_a": {"stock": 150, "price": 9.99, "category": "electronics"},
    "widget_b": {"stock": 0,   "price": 4.99, "category": "accessories"},
    "widget_c": {"stock": 75,  "price": 24.99,"category": "electronics"},
}

in_stock = {k: v for k, v in inventory.items() if v["stock"] > 0}
print(f"\\nIn-stock items: {list(in_stock.keys())}")

# SETS
evens = {0, 2, 4, 6, 8, 10}
primes = {2, 3, 5, 7, 11}

print(f"\\nUnion:        {evens | primes}")
print(f"Intersection: {evens & primes}")
print(f"Difference:   {primes - evens}")

# Deduplication
with_dupes = [1, 2, 2, 3, 3, 3, 4, 5, 5]
unique = list(set(with_dupes))
print(f"\\nOriginal: {with_dupes}")
print(f"Unique:   {sorted(unique)}")`
  });

  // Module 5 — add inheritance step
  MODULES[4].steps.push({
    title: "Inheritance & Polymorphism",
    content: `
<div class="content-block">
  <h3>Inheritance — Extending Classes</h3>
  <p>Inheritance lets a class (child/subclass) inherit attributes and methods from another class (parent/superclass). This models "is-a" relationships and enables code reuse.</p>
  <p>Use <span class="inline-code">super()</span> to call the parent's implementation from within the child class.</p>
</div>
<div class="content-block">
  <h3>Polymorphism</h3>
  <p>Polymorphism means different classes can respond to the same method call in different ways. This is Python's "duck typing" — if it quacks like a duck, treat it like a duck.</p>
</div>
<div class="info-box tip"><strong>💡 Design Principle</strong>"Favor composition over inheritance." Inheritance is powerful but can create tight coupling. Use it when there's a genuine "is-a" relationship.</div>`,
    code: `class Animal:
    """Base class for all animals."""

    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
        self._energy = 100

    def speak(self):
        return f"{self.name} says: {self.sound}!"

    def eat(self, food):
        self._energy = min(100, self._energy + 20)
        return f"{self.name} ate {food}. Energy: {self._energy}"

    def __str__(self):
        return f"{type(self).__name__}('{self.name}')"


class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name, "Woof")
        self.breed = breed
        self.tricks = []

    def learn_trick(self, trick):
        self.tricks.append(trick)
        return f"{self.name} learned '{trick}'!"

    def perform(self):
        if not self.tricks:
            return f"{self.name} doesn't know any tricks yet"
        return f"{self.name} performs: " + " → ".join(self.tricks)


class Cat(Animal):
    def __init__(self, name, indoor=True):
        super().__init__(name, "Meow")
        self.indoor = indoor

    def speak(self):
        # Override parent method
        mood = "purrr" if self._energy > 50 else "hissss"
        return f"{self.name} says: {mood}~"


# Polymorphism in action
animals = [
    Dog("Rex", "German Shepherd"),
    Cat("Luna"),
    Dog("Buddy", "Golden Retriever"),
    Cat("Shadow", indoor=False),
]

print("=== Roll Call ===")
for animal in animals:
    print(f"  {animal.speak()}")

rex = animals[0]
print(f"\\n{rex.learn_trick('sit')}")
print(f"{rex.learn_trick('shake')}")
print(f"{rex.learn_trick('roll over')}")
print(rex.perform())

print(f"\\n{rex.eat('steak')}")
print(str(rex))`
  });

  // Module 6 — add error handling step
  MODULES[5].steps.push({
    title: "Exception Handling",
    content: `
<div class="content-block">
  <h3>Errors are Objects</h3>
  <p>In Python, every error is an exception object that can be caught and handled. The try/except pattern lets your program recover gracefully from errors instead of crashing.</p>
</div>
<div class="content-block">
  <h3>Exception Hierarchy</h3>
  <ul>
    <li><span class="inline-code">ValueError</span> — wrong type of value</li>
    <li><span class="inline-code">TypeError</span> — wrong type entirely</li>
    <li><span class="inline-code">KeyError</span> — dict key not found</li>
    <li><span class="inline-code">IndexError</span> — list index out of range</li>
    <li><span class="inline-code">FileNotFoundError</span> — file doesn't exist</li>
    <li><span class="inline-code">ZeroDivisionError</span> — divide by zero</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Best Practice</strong>Catch the most specific exception type possible. Never use a bare <span class="inline-code">except:</span> — it hides bugs.</div>`,
    code: `# Basic try/except
def safe_divide(a, b):
    try:
        result = a / b
        return f"{a} / {b} = {result:.2f}"
    except ZeroDivisionError:
        return f"Error: Cannot divide {a} by zero"
    except TypeError as e:
        return f"Type error: {e}"

print(safe_divide(10, 4))
print(safe_divide(10, 0))
print(safe_divide(10, "x"))

# Multiple except + else + finally
def parse_age(value):
    try:
        age = int(value)
        if age < 0 or age > 150:
            raise ValueError(f"Age {age} is unrealistic")
    except ValueError as e:
        return f"❌ Invalid: {e}"
    except TypeError:
        return "❌ Must provide a number"
    else:
        return f"✅ Valid age: {age}"
    finally:
        pass  # Always runs (cleanup goes here)

tests = ["25", "abc", "-5", "200", "42"]
for t in tests:
    print(f"  parse_age({t!r}) → {parse_age(t)}")

# Custom exceptions
class InsufficientFundsError(Exception):
    def __init__(self, amount, balance):
        self.amount = amount
        self.balance = balance
        super().__init__(f"Need \${amount:.2f} but only have \${balance:.2f}")

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(amount, balance)
    return balance - amount

print()
for attempt in [50, 200, 75]:
    try:
        new_bal = withdraw(100, attempt)
        print(f"✅ Withdrew \${attempt} — Balance: \${new_bal}")
    except InsufficientFundsError as e:
        print(f"❌ {e}")`
  });

  // Module 7 — generators step
  MODULES[6].steps.push({
    title: "Working with APIs (Simulation)",
    content: `
<div class="content-block">
  <h3>APIs — Application Programming Interfaces</h3>
  <p>An API is an endpoint that returns data, usually as JSON. In Python, the <span class="inline-code">requests</span> library makes HTTP calls trivially easy. Here we'll simulate API responses to practice parsing patterns.</p>
</div>
<div class="content-block">
  <h3>The Pattern</h3>
  <ul>
    <li>Make request → check status code → parse JSON → handle errors</li>
    <li>Status 200 = OK, 404 = Not Found, 500 = Server Error</li>
    <li>Always handle both network errors and bad status codes</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Real Code</strong>In production: <span class="inline-code">import requests; r = requests.get(url); data = r.json()</span></div>`,
    code: `import json

# Simulated API response (in real code, this would be requests.get(url).json())
api_response = {
    "status": "success",
    "data": {
        "users": [
            {"id": 1, "name": "Alice Chen",   "role": "admin",   "active": True,  "score": 98},
            {"id": 2, "name": "Bob Smith",    "role": "user",    "active": True,  "score": 72},
            {"id": 3, "name": "Carol Davis",  "role": "editor",  "active": False, "score": 85},
            {"id": 4, "name": "Dave Wilson",  "role": "user",    "active": True,  "score": 64},
            {"id": 5, "name": "Eve Martinez", "role": "editor",  "active": True,  "score": 91},
        ],
        "total": 5,
        "page": 1
    },
    "timestamp": "2024-01-15T14:30:00Z"
}

# Parse the response
if api_response["status"] == "success":
    data = api_response["data"]
    users = data["users"]

    print(f"Fetched {data['total']} users (page {data['page']})")
    print(f"Timestamp: {api_response['timestamp']}")
    print()

    # Filter active users
    active = [u for u in users if u["active"]]
    print(f"Active users ({len(active)}/{len(users)}):")

    # Sort by score
    for u in sorted(active, key=lambda x: -x["score"]):
        bar = "▓" * (u["score"] // 10) + "░" * (10 - u["score"] // 10)
        print(f"  [{u['role']:8}] {u['name']:16} {bar} {u['score']}")

    # Group by role
    print()
    by_role = {}
    for u in users:
        role = u["role"]
        by_role.setdefault(role, []).append(u["name"])

    print("Users by role:")
    for role, names in sorted(by_role.items()):
        print(f"  {role}: {', '.join(names)}")

    # Aggregate stats
    scores = [u["score"] for u in active]
    print(f"\\nActive user avg score: {sum(scores)/len(scores):.1f}")`
  });

  // Module 8 — advanced data
  MODULES[7].steps.push({
    title: "Text Processing & Pattern Matching",
    content: `
<div class="content-block">
  <h3>String Processing at Scale</h3>
  <p>A huge amount of real data analysis is text processing — cleaning messy data, extracting patterns, counting words. Python's built-in string methods handle most of this without any libraries.</p>
</div>
<div class="content-block">
  <h3>What We'll Build</h3>
  <p>A simple text analyzer that processes a paragraph and extracts meaningful statistics: word frequency, sentence count, average word length, most common words.</p>
</div>`,
    code: `# Text analysis without external libraries
text = """
Python is a versatile programming language. Python emphasizes code readability
and simplicity. Python was created by Guido van Rossum and first released in 1991.
Python supports multiple programming paradigms, including structured programming,
object-oriented programming, and functional programming. Python has a large
standard library, sometimes described as batteries included. Python is used in
web development, data science, artificial intelligence, and scientific computing.
""".strip()

# Basic stats
words_raw = text.split()
sentences = [s.strip() for s in text.replace('!','.|').replace('?','.|').split('.') if s.strip()]
chars_no_space = text.replace(' ', '').replace('\\n', '')

print(f"=== Text Analysis ===")
print(f"Characters:  {len(text)}")
print(f"Words:       {len(words_raw)}")
print(f"Sentences:   {len(sentences)}")
print(f"Avg word length: {len(chars_no_space)/len(words_raw):.1f} chars")

# Word frequency (case-insensitive, strip punctuation)
def clean_word(w):
    return w.lower().strip('.,!?";:()[]')

word_freq = {}
for word in words_raw:
    cleaned = clean_word(word)
    if cleaned and len(cleaned) > 2:  # Skip very short words
        word_freq[cleaned] = word_freq.get(cleaned, 0) + 1

# Sort by frequency
top_words = sorted(word_freq.items(), key=lambda x: -x[1])[:10]

print(f"\\nTop 10 words:")
for word, count in top_words:
    bar = "█" * count
    print(f"  {word:15} {count:3}x  {bar}")

# Unique words
unique = set(clean_word(w) for w in words_raw if len(clean_word(w)) > 2)
print(f"\\nUnique words (3+ chars): {len(unique)}")
print(f"Lexical diversity: {len(unique)/len(words_raw):.1%}")`
  });

  // Module 9 — dynamic programming
  MODULES[8].steps.push({
    title: "Dynamic Programming",
    content: `
<div class="content-block">
  <h3>Memoization — Cache the Work</h3>
  <p>Dynamic programming (DP) solves complex problems by breaking them into overlapping subproblems and caching the results. This turns exponential time algorithms into polynomial ones.</p>
  <p>Two approaches: <strong>top-down</strong> (memoization — cache recursive calls) and <strong>bottom-up</strong> (tabulation — fill a table iteratively).</p>
</div>
<div class="content-block">
  <h3>Classic DP Problems</h3>
  <ul>
    <li><strong>Fibonacci</strong> — O(2ⁿ) naive → O(n) with DP</li>
    <li><strong>Coin change</strong> — minimum coins to make change</li>
    <li><strong>Longest common subsequence</strong></li>
    <li><strong>0/1 Knapsack</strong></li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Recognition</strong>Look for: overlapping subproblems, optimal substructure, and counting/optimization questions.</div>`,
    code: `import time

# ─── Problem 1: Fibonacci ───
# Naive: O(2^n)
def fib_naive(n):
    if n < 2: return n
    return fib_naive(n-1) + fib_naive(n-2)

# Memoized: O(n)
def fib_memo(n, cache={}):
    if n in cache: return cache[n]
    if n < 2: return n
    cache[n] = fib_memo(n-1) + fib_memo(n-2)
    return cache[n]

# Bottom-up: O(n) time, O(1) space
def fib_dp(n):
    if n < 2: return n
    a, b = 0, 1
    for _ in range(2, n+1):
        a, b = b, a+b
    return b

print("=== Fibonacci Comparison ===")
for n in [10, 20, 30, 35]:
    t0 = time.perf_counter()
    r = fib_dp(n)
    t1 = time.perf_counter()
    print(f"  fib({n:2d}) = {r:9,d}  [{(t1-t0)*1e6:.1f}μs]")

# ─── Problem 2: Coin Change ───
def coin_change(coins, amount):
    """Minimum coins to make amount. -1 if impossible."""
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1

print("\\n=== Coin Change ===")
coins = [1, 5, 10, 25]
for amount in [11, 30, 41, 99]:
    result = coin_change(coins, amount)
    print(f"  Make \${amount:2}¢ with {coins}: {result} coins")

# ─── Problem 3: Longest Common Subsequence ───
def lcs(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]

print("\\n=== Longest Common Subsequence ===")
pairs = [("python", "typhoon"), ("algorithm", "altruism"), ("ABCBDAB", "BDCAB")]
for a, b in pairs:
    print(f"  LCS('{a}', '{b}') = {lcs(a, b)}")`
  });

  // Module 10 — generators and async simulation
  MODULES[9].steps.push({
    title: "Generators & Iterators",
    content: `
<div class="content-block">
  <h3>Generators — Lazy Evaluation</h3>
  <p>A generator is a function that <strong>yields</strong> values one at a time instead of returning them all at once. This is extremely memory-efficient — you can generate infinite sequences without running out of RAM.</p>
  <p>Generators implement Python's <strong>iterator protocol</strong>: they have <span class="inline-code">__iter__()</span> and <span class="inline-code">__next__()</span> methods.</p>
</div>
<div class="content-block">
  <h3>Why Generators?</h3>
  <ul>
    <li>Process huge files line by line without loading into memory</li>
    <li>Generate infinite sequences (prime numbers, Fibonacci, etc.)</li>
    <li>Pipeline data transformations lazily</li>
    <li>Implement coroutines (the foundation of <span class="inline-code">async/await</span>)</li>
  </ul>
</div>
<div class="info-box success"><strong>✅ Memory Win</strong>A list of 1 million numbers takes ~8MB. A generator for the same sequence takes ~200 bytes.</div>`,
    code: `# Basic generator
def countdown(n):
    print(f"Starting countdown from {n}")
    while n > 0:
        yield n
        n -= 1
    print("Liftoff!")

# Using the generator
gen = countdown(5)
for val in gen:
    print(f"  T-{val}...")

# Infinite generator — primes
def primes():
    """Infinite stream of prime numbers."""
    def is_prime(n):
        if n < 2: return False
        for i in range(2, int(n**0.5) + 1):
            if n % i == 0: return False
        return True
    n = 2
    while True:
        if is_prime(n):
            yield n
        n += 1

# Take first N from infinite generator
def take(n, iterable):
    for i, val in enumerate(iterable):
        if i >= n: break
        yield val

first_20_primes = list(take(20, primes()))
print(f"\\nFirst 20 primes: {first_20_primes}")

# Generator expression (like list comprehension but lazy)
squares_gen = (x**2 for x in range(1, 1000001))
# Only the generator object exists in memory — no list created!

# Take first 5
first_5 = [next(squares_gen) for _ in range(5)]
print(f"\\nFirst 5 squares (from 1M generator): {first_5}")

# Pipeline with generators
def read_data():
    """Simulate reading a large data source."""
    for i in range(1, 11):
        yield {"id": i, "value": i * 13, "category": "A" if i % 2 else "B"}

def filter_category(records, cat):
    return (r for r in records if r["category"] == cat)

def transform(records):
    return ({"id": r["id"], "value_squared": r["value"]**2} for r in records)

# Compose the pipeline (data flows lazily)
pipeline = transform(filter_category(read_data(), "A"))

print("\\nPipeline output (category A, values squared):")
for record in pipeline:
    print(f"  {record}")`
  });

  // Module 1 — type conversion & operators
  MODULES[0].steps.push({
    title: "Type Conversion & Operators",
    content: `
<div class="content-block">
  <h3>Converting Between Types</h3>
  <p>Use <span class="inline-code">int()</span>, <span class="inline-code">float()</span>, and <span class="inline-code">str()</span> to explicitly convert values between types. This is called <strong>casting</strong>.</p>
</div>
<div class="content-block">
  <h3>Arithmetic Operators</h3>
  <ul>
    <li><span class="inline-code">/</span> — true division, always returns a float</li>
    <li><span class="inline-code">//</span> — floor division, rounds down to an int</li>
    <li><span class="inline-code">%</span> — modulo, the remainder after division</li>
    <li><span class="inline-code">**</span> — exponentiation</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Precedence</strong>Python follows standard math precedence (PEMDAS). When in doubt, add parentheses — readability beats cleverness.</div>`,
    code: `# Type conversion
age_str = "25"
age = int(age_str)
price = float("19.99")

print(f"age: {age} ({type(age).__name__})")
print(f"price: {price} ({type(price).__name__})")

# Arithmetic operators
a, b = 17, 5
print(f"\\n{a} + {b} = {a + b}")
print(f"{a} - {b} = {a - b}")
print(f"{a} * {b} = {a * b}")
print(f"{a} / {b} = {a / b}")    # true division -> float
print(f"{a} // {b} = {a // b}")  # floor division -> int
print(f"{a} % {b} = {a % b}")    # remainder
print(f"{a} ** {b} = {a ** b}")  # power

# Comparison operators
print(f"\\n{a} > {b}: {a > b}")
print(f"{a} == {b}: {a == b}")
print(f"{a} != {b}: {a != b}")

# Logical operators & short-circuiting
is_adult = age >= 18
has_id = True
print(f"\\nCan enter: {is_adult and has_id}")
print(f"Needs supervision: {not is_adult or not has_id}")

# Operator precedence — parentheses remove ambiguity
result = 2 + 3 * 4 ** 2 - 1
print(f"\\n2 + 3 * 4 ** 2 - 1 = {result}")`
  });

  // Module 2 — match statements & ternary
  MODULES[1].steps.push({
    title: "Match Statements & Ternary",
    content: `
<div class="content-block">
  <h3>Ternary Expressions</h3>
  <p>A compact one-line conditional: <span class="inline-code">value_if_true if condition else value_if_false</span>. Great for simple assignments, but avoid stacking too many — it hurts readability fast.</p>
</div>
<div class="content-block">
  <h3>match / case — Structural Pattern Matching</h3>
  <p>Introduced in Python 3.10, <span class="inline-code">match</span> compares a value against a series of patterns — including types, sequences, and dictionary shapes — and runs the first one that fits.</p>
</div>
<div class="info-box tip"><strong>💡 _ is the wildcard</strong>A bare <span class="inline-code">case _:</span> acts like <span class="inline-code">else</span> — it matches anything not already handled.</div>`,
    code: `# Ternary (conditional) expression
age = 20
status = "adult" if age >= 18 else "minor"
print(f"Status: {status}")

# Nested ternary — use sparingly!
score = 85
grade = "A" if score >= 90 else "B" if score >= 80 else "C" if score >= 70 else "F"
print(f"Grade: {grade}")

# match/case — structural pattern matching (Python 3.10+)
def describe(value):
    match value:
        case 0:
            return "zero"
        case int() if value < 0:
            return "negative integer"
        case int():
            return "positive integer"
        case [x, y]:
            return f"a pair: {x} and {y}"
        case [first, *rest]:
            return f"a list starting with {first}, {len(rest)} more items"
        case {"name": name}:
            return f"a dict with name={name}"
        case str():
            return "a string"
        case _:
            return "something else"

tests = [0, -5, 42, [1, 2], [1, 2, 3, 4], {"name": "Ada"}, "hello", 3.14]
for t in tests:
    print(f"{t!r:25} -> {describe(t)}")`
  });

  // Module 3 — closures, *args/**kwargs & scope
  MODULES[2].steps.push({
    title: "Closures, *args/**kwargs & Scope",
    content: `
<div class="content-block">
  <h3>Flexible Arguments</h3>
  <p><span class="inline-code">*args</span> collects extra positional arguments into a tuple. <span class="inline-code">**kwargs</span> collects extra keyword arguments into a dict. Both let a function accept an arbitrary number of inputs.</p>
</div>
<div class="content-block">
  <h3>Closures</h3>
  <p>A closure is a function that "remembers" variables from the scope it was created in, even after that scope has finished executing. Use <span class="inline-code">nonlocal</span> to modify an enclosing variable from inside a nested function.</p>
</div>
<div class="content-block">
  <h3>The LEGB Rule</h3>
  <p>Python resolves names in this order: <strong>L</strong>ocal → <strong>E</strong>nclosing → <strong>G</strong>lobal → <strong>B</strong>uilt-in.</p>
</div>`,
    code: `# *args — variable positional arguments
def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
print(total(10, 20, 30, 40))

# **kwargs — variable keyword arguments
def build_profile(**details):
    return details

profile = build_profile(name="Alice", age=30, role="Engineer")
print(f"\\nProfile: {profile}")

# Combining everything
def describe(*args, **kwargs):
    print(f"\\npositional: {args}")
    print(f"keyword:    {kwargs}")

describe(1, 2, "three", active=True, score=99)

# Closures — a function that remembers its enclosing scope
def make_counter(start=0):
    count = start
    def increment(step=1):
        nonlocal count
        count += step
        return count
    return increment

counter = make_counter(10)
print(f"\\n{counter()}")   # 11
print(f"{counter()}")     # 12
print(f"{counter(5)}")    # 17

# Scope rule: Local -> Enclosing -> Global -> Built-in
x = "global"
def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print(f"inner sees: {x}")
    inner()
    print(f"outer sees: {x}")

outer()
print(f"module sees: {x}")`
  });

  // Module 4 — tuples & list comprehensions
  MODULES[3].steps.push({
    title: "Tuples & List Comprehensions",
    content: `
<div class="content-block">
  <h3>Tuples — Ordered & Immutable</h3>
  <p>Tuples look like lists but can't be changed after creation. That immutability makes them ideal for fixed-size records and safe to use as dictionary keys.</p>
</div>
<div class="content-block">
  <h3>List Comprehensions</h3>
  <p>A compact way to build a list from an iterable: <span class="inline-code">[expression for item in iterable if condition]</span>. Prefer comprehensions over manual loops when building a new list.</p>
</div>
<div class="info-box warn"><strong>⚠️ Single-element tuples</strong>You need a trailing comma — <span class="inline-code">(5,)</span> is a tuple, but <span class="inline-code">(5)</span> is just the integer 5.</div>`,
    code: `# Tuples — ordered, immutable
point = (3, 4)
x, y = point  # unpacking
print(f"Point: {point}, x={x}, y={y}")

# Tuples are great for fixed-size records
person = ("Alice", 30, "Engineer")
name, age, role = person
print(f"{name} is a {age}-year-old {role}")

# Single-element tuple needs a trailing comma
single = (5,)
print(f"\\nSingle tuple: {single}, type: {type(single).__name__}")

# Swapping values without a temp variable
a, b = 1, 2
a, b = b, a
print(f"After swap: a={a}, b={b}")

# List comprehensions
squares = [n**2 for n in range(1, 11)]
evens = [n for n in range(20) if n % 2 == 0]
print(f"\\nSquares: {squares}")
print(f"Evens:   {evens}")

# Comprehension with transformation + condition
words = ["python", "is", "fun", "to", "learn"]
shout = [w.upper() for w in words if len(w) > 2]
print(f"Long words, shouted: {shout}")

# Nested comprehension — flatten a grid
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [cell for row in grid for cell in row]
print(f"\\nFlattened grid: {flat}")`
  });

  // Module 5 — context managers & magic methods
  MODULES[4].steps.push({
    title: "Context Managers & Magic Methods",
    content: `
<div class="content-block">
  <h3>Custom Context Managers</h3>
  <p>Any class implementing <span class="inline-code">__enter__</span> and <span class="inline-code">__exit__</span> can be used with <span class="inline-code">with</span>. <span class="inline-code">@contextmanager</span> from <span class="inline-code">contextlib</span> offers a simpler generator-based way to write one.</p>
</div>
<div class="content-block">
  <h3>Magic (Dunder) Methods</h3>
  <p>Methods like <span class="inline-code">__add__</span>, <span class="inline-code">__eq__</span>, and <span class="inline-code">__len__</span> let your custom objects work with built-in operators and functions like <span class="inline-code">+</span>, <span class="inline-code">==</span>, and <span class="inline-code">len()</span>.</p>
</div>`,
    code: `from contextlib import contextmanager
import time

# A class-based context manager
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        self.elapsed = time.perf_counter() - self.start
        print(f"Elapsed: {self.elapsed:.6f}s")
        return False  # don't suppress exceptions

with Timer():
    total = sum(range(100000))
print(f"Sum: {total}")

# A generator-based context manager (simpler, for simple cases)
@contextmanager
def announce(name):
    print(f"\\n>>> Entering {name}")
    yield
    print(f"<<< Leaving {name}")

with announce("data processing"):
    print("  ...doing work...")

# Magic methods let your objects work with built-in syntax
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __len__(self):
        return int((self.x**2 + self.y**2) ** 0.5)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(1, 1)
print(f"\\n{v1} + {v2} = {v1 + v2}")
print(f"{v1} == Vector(2, 3): {v1 == Vector(2, 3)}")
print(f"len({v1}) = {len(v1)}")`
  });

  // Module 6 — testing your code
  MODULES[5].steps.push({
    title: "Testing Your Code",
    content: `
<div class="content-block">
  <h3>Why Test?</h3>
  <p>Tests catch bugs before your users do, and they let you refactor with confidence — if the tests still pass, you didn't break anything.</p>
</div>
<div class="content-block">
  <h3>assert — The Simplest Test</h3>
  <p><span class="inline-code">assert condition</span> raises an <span class="inline-code">AssertionError</span> if the condition is false. Quick, but not very informative on its own.</p>
</div>
<div class="content-block">
  <h3>unittest — A Real Test Framework</h3>
  <p>Subclass <span class="inline-code">unittest.TestCase</span> and write methods starting with <span class="inline-code">test_</span>. Use assertions like <span class="inline-code">assertEqual</span> and <span class="inline-code">assertRaises</span> for clear, descriptive failures.</p>
</div>`,
    code: `import unittest

# The simplest test: assert
def add(a, b):
    return a + b

assert add(2, 3) == 5
assert add(-1, 1) == 0
print("All assertions passed!")

# A small function to test properly
def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# unittest — Python's built-in testing framework
class TestDivide(unittest.TestCase):
    def test_normal_division(self):
        self.assertEqual(divide(10, 2), 5)

    def test_negative_numbers(self):
        self.assertEqual(divide(-10, 2), -5)

    def test_division_by_zero_raises(self):
        with self.assertRaises(ValueError):
            divide(10, 0)

# Run the tests (normally \`python -m unittest\` does this for you)
runner = unittest.TextTestRunner(verbosity=2)
suite = unittest.TestLoader().loadTestsFromTestCase(TestDivide)
result = runner.run(suite)

print(f"\\nRan {result.testsRun} tests — {'PASSED' if result.wasSuccessful() else 'FAILED'}")`
  });

  // Module 7 — virtual environments & packaging
  MODULES[6].steps.push({
    title: "Virtual Environments & pip",
    content: `
<div class="content-block">
  <h3>Why Virtual Environments?</h3>
  <p>A virtual environment is an isolated Python installation per-project, so one project's dependencies never collide with another's. Create one with <span class="inline-code">python -m venv venv</span>, then activate it before installing packages.</p>
  <pre class="inline-code" style="display:block;padding:12px;margin-top:8px;white-space:pre-wrap;">python -m venv venv
source venv/bin/activate      # macOS/Linux
venv\\Scripts\\activate         # Windows
pip install requests
pip freeze > requirements.txt</pre>
</div>
<div class="content-block">
  <h3>pip & PyPI</h3>
  <p><span class="inline-code">pip</span> installs packages from the Python Package Index (PyPI). <span class="inline-code">requirements.txt</span> lists exact versions so anyone can reproduce your environment with <span class="inline-code">pip install -r requirements.txt</span>.</p>
</div>
<div class="info-box warn"><strong>⚠️ This sandbox</strong>The in-browser playground can't run real shell commands — the snippet above is for your own terminal. The code below shows the import-time concepts you'll use inside any package.</div>`,
    code: `import sys

# Where Python looks for modules
print("Python searches these locations for imports:")
for p in sys.path[:5]:
    print(f"  {p}")

# The __name__ guard — this block only runs when the file is executed
# directly, not when another module imports it.
def main():
    print("\\nRunning as the main program!")

if __name__ == "__main__":
    main()

# __all__ controls what \`from module import *\` exposes
__all__ = ["greet"]

def greet(name):
    return f"Hello, {name}!"

def _internal_helper():
    """Leading underscore = 'private', not exported by *"""
    return "internal use only"

print(f"\\n{greet('Pythonista')}")
print(f"__all__ exposes: {__all__}")`
  });

  // Module 8 — working with CSV data
  MODULES[7].steps.push({
    title: "Working with CSV Data",
    content: `
<div class="content-block">
  <h3>The csv Module</h3>
  <p>Real-world data usually arrives as CSV. <span class="inline-code">csv.DictReader</span> reads each row as a dictionary keyed by the header row — far more readable than tracking column indices.</p>
</div>
<div class="content-block">
  <h3>Writing CSV</h3>
  <p><span class="inline-code">csv.DictWriter</span> mirrors the reader: give it field names once, then write dict rows. It handles quoting and escaping for you.</p>
</div>`,
    code: `import csv
import io

# Simulate a CSV file using a string (in real life: open("data.csv"))
csv_text = """name,department,salary
Alice,Engineering,95000
Bob,Sales,72000
Carol,Engineering,105000
Dave,Marketing,68000
Eve,Sales,79000"""

# Reading CSV rows as dictionaries
reader = csv.DictReader(io.StringIO(csv_text))
rows = list(reader)

print("Employees:")
for row in rows:
    print(f"  {row['name']:8} {row['department']:12} \${row['salary']}")

# Aggregate by department
by_dept = {}
for row in rows:
    dept = row["department"]
    salary = int(row["salary"])
    by_dept.setdefault(dept, []).append(salary)

print("\\nAverage salary by department:")
for dept, salaries in by_dept.items():
    avg = sum(salaries) / len(salaries)
    print(f"  {dept:12} \${avg:,.0f}  ({len(salaries)} employees)")

# Writing CSV
output = io.StringIO()
writer = csv.DictWriter(output, fieldnames=["name", "department", "salary"])
writer.writeheader()
writer.writerows(rows)
print("\\nRe-serialized CSV:")
print(output.getvalue())`
  });

  // Module 9 — recursion & big-O
  MODULES[8].steps.push({
    title: "Recursion & Big-O Basics",
    content: `
<div class="content-block">
  <h3>Recursion</h3>
  <p>A recursive function calls itself on a smaller version of the problem until it hits a <strong>base case</strong> — the simplest input it can answer directly without recursing further.</p>
</div>
<div class="content-block">
  <h3>Big-O Notation</h3>
  <p>Big-O describes how an algorithm's running time grows as input size grows. It's about scaling behavior, not exact speed — useful for comparing approaches before you ever run the code.</p>
</div>
<div class="info-box warn"><strong>⚠️ Watch for re-computation</strong>Naive recursive Fibonacci recomputes the same values exponentially many times. Memoization (caching results) turns it from O(2ⁿ) into O(n).</div>`,
    code: `# Classic recursion: factorial
def factorial(n):
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)  # recursive case

print(f"5! = {factorial(5)}")
print(f"10! = {factorial(10)}")

# Recursion with multiple branches: Fibonacci (naive — O(2^n))
def fib_naive(n):
    if n <= 1:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)

print(f"\\nFib(10) naive: {fib_naive(10)}")

# Same problem, memoized — O(n)
def fib_memo(n, cache={}):
    if n in cache:
        return cache[n]
    if n <= 1:
        return n
    cache[n] = fib_memo(n - 1, cache) + fib_memo(n - 2, cache)
    return cache[n]

print(f"Fib(50) memoized: {fib_memo(50)}")

# Recursion on data structures: sum a nested list
def deep_sum(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += deep_sum(item)
        else:
            total += item
    return total

nested = [1, [2, 3, [4, 5]], 6, [[7, 8], 9]]
print(f"\\nDeep sum of {nested}: {deep_sum(nested)}")

# Big-O cheat sheet
complexities = [
    ("O(1)", "Constant — dict lookup, array index"),
    ("O(log n)", "Logarithmic — binary search"),
    ("O(n)", "Linear — single loop through n items"),
    ("O(n log n)", "Linearithmic — efficient sorting algorithms"),
    ("O(n^2)", "Quadratic — nested loops, naive sorting"),
    ("O(2^n)", "Exponential — naive recursive Fibonacci"),
]
print("\\nBig-O cheat sheet:")
for notation, desc in complexities:
    print(f"  {notation:10} {desc}")`
  });

  // Module 10 — type hints & async/await
  MODULES[9].steps.push({
    title: "Type Hints & Async/Await Basics",
    content: `
<div class="content-block">
  <h3>Type Hints</h3>
  <p>Type hints document the intended types of parameters and return values. Python doesn't enforce them at runtime, but editors and tools like <span class="inline-code">mypy</span> use them to catch bugs before you run anything.</p>
</div>
<div class="content-block">
  <h3>async / await</h3>
  <p><span class="inline-code">async def</span> defines a coroutine. <span class="inline-code">await</span> pauses it until another coroutine finishes — without blocking the rest of the program. <span class="inline-code">asyncio.gather()</span> runs several coroutines concurrently.</p>
</div>
<div class="info-box tip"><strong>💡 Concurrency, not parallelism</strong>asyncio is for I/O-bound work (network calls, file access) where the program spends most of its time waiting — not for CPU-heavy number crunching.</div>`,
    code: `import asyncio
from typing import List, Optional, Dict

# Type hints document intent — tools use them, Python doesn't enforce them.
def greet(name: str, times: int = 1) -> str:
    return ("Hello, " + name + "! ") * times

def average(numbers: List[float]) -> float:
    return sum(numbers) / len(numbers)

def find_user(user_id: int, users: Dict[int, str]) -> Optional[str]:
    return users.get(user_id)

print(greet("Ada", 2))
print(f"Average: {average([1.0, 2.0, 3.0, 4.0])}")
print(f"User 2: {find_user(2, {1: 'Alice', 2: 'Bob'})}")
print(f"User 9: {find_user(9, {1: 'Alice', 2: 'Bob'})}")

# async/await — concurrency for I/O-bound work
async def fetch_data(name: str, delay: float) -> str:
    print(f"  Starting fetch: {name}")
    await asyncio.sleep(delay)
    print(f"  Finished fetch: {name}")
    return f"{name} result"

async def main():
    print("Fetching sequentially:")
    a = await fetch_data("A", 0.01)
    b = await fetch_data("B", 0.01)
    print(f"Sequential results: {[a, b]}")

    print("\\nFetching concurrently with asyncio.gather:")
    results = await asyncio.gather(
        fetch_data("X", 0.01),
        fetch_data("Y", 0.01),
        fetch_data("Z", 0.01),
    )
    print(f"Concurrent results: {results}")

await main()`
  });

  // Keep the marketing "lessons" counts honest — match real step counts.
  MODULES[0].lessons = MODULES[0].steps.length;
  MODULES[1].lessons = MODULES[1].steps.length;
  MODULES[2].lessons = MODULES[2].steps.length;
  MODULES[3].lessons = MODULES[3].steps.length;
  MODULES[4].lessons = MODULES[4].steps.length;
  MODULES[5].lessons = MODULES[5].steps.length;
  MODULES[6].lessons = MODULES[6].steps.length;
  MODULES[7].lessons = MODULES[7].steps.length;
  MODULES[8].lessons = MODULES[8].steps.length;
  MODULES[9].lessons = MODULES[9].steps.length;

  // main.js's DOMContentLoaded listener (registered first) already called
  // renderHome() with the old per-module lesson counts before these steps
  // were appended — re-render so the homepage cards show the real numbers.
  if (typeof currentView === 'undefined' || currentView === 'home') {
    renderHome();
  }

  console.log("Extra module steps loaded.");
});
