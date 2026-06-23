/* ============================================================
   PYTHON COURSE — MAIN JAVASCRIPT
   Handles: navigation, lesson rendering, code execution,
   syntax highlighting, sidebar, playground, canvas rain
============================================================ */

// ============================================================
// LESSON DATA — 10 complete modules
// ============================================================
const MODULES = [
  {
    id: 1,
    title: "Python Basics & First Steps",
    icon: "🐍",
    color: "#00d4ff",
    difficulty: "beginner",
    duration: "45 min",
    lessons: 6,
    topics: ["variables", "data types", "print()", "input()"],
    shortDesc: "Your launchpad into Python.",
    hoverDesc: "Master the absolute fundamentals of Python. Learn how variables work, what data types are, and write your first interactive programs that respond to user input.",
    steps: [
      {
        title: "Welcome to Python",
        content: `
<div class="content-block">
  <h3>What is Python?</h3>
  <p>Python is a high-level, interpreted programming language known for its clean, readable syntax. Created by Guido van Rossum in 1991, it's now one of the most popular languages in the world — used everywhere from web development to AI research.</p>
  <div class="info-box tip"><strong>💡 Tip</strong>Python reads almost like English. That's intentional — readability is a core design principle.</div>
</div>
<div class="content-block">
  <h3>Your First Program</h3>
  <p>Every programmer's journey begins with the same milestone: printing "Hello, World!" to the screen. In Python, this takes exactly one line.</p>
  <p>The <span class="inline-code">print()</span> function outputs text to the console. Try editing the code on the right and clicking Run.</p>
</div>
<div class="content-block">
  <h3>How Python Runs</h3>
  <p>Python is an <strong>interpreted</strong> language — code executes line by line. There's no separate compile step. What you write is what runs.</p>
  <ul>
    <li>The Python interpreter reads your code top to bottom</li>
    <li>Each line is executed immediately before moving to the next</li>
    <li>Errors stop execution at the problematic line</li>
  </ul>
</div>`,
        code: `# Your very first Python program!
# Lines starting with # are comments — Python ignores them

print("Hello, World!")

# Print multiple things
print("Python is", 30 + 1, "years old")

# Print with a custom separator
print("one", "two", "three", sep=" → ")

# Print with no newline at end
print("Same ", end="")
print("line!")`
      },
      {
        title: "Variables & Data Types",
        content: `
<div class="content-block">
  <h3>Variables — Named Containers</h3>
  <p>A variable is a name that refers to a value stored in memory. Python is dynamically typed — you don't declare types; Python infers them automatically.</p>
  <p>Variable names must start with a letter or underscore, contain only letters, numbers, and underscores, and are case-sensitive.</p>
</div>
<div class="content-block">
  <h3>The Four Core Types</h3>
  <ul>
    <li><span class="inline-code">int</span> — Whole numbers: <span class="inline-code">42</span>, <span class="inline-code">-7</span>, <span class="inline-code">1_000_000</span></li>
    <li><span class="inline-code">float</span> — Decimals: <span class="inline-code">3.14</span>, <span class="inline-code">-0.001</span>, <span class="inline-code">2.0e8</span></li>
    <li><span class="inline-code">str</span> — Text: <span class="inline-code">"hello"</span>, <span class="inline-code">'world'</span></li>
    <li><span class="inline-code">bool</span> — Truth values: <span class="inline-code">True</span> or <span class="inline-code">False</span></li>
  </ul>
</div>
<div class="info-box warn"><strong>⚠️ Watch Out</strong>Python is case-sensitive: <span class="inline-code">True</span> works, but <span class="inline-code">true</span> will throw a NameError.</div>
<div class="content-block">
  <h3>Checking Types</h3>
  <p>Use <span class="inline-code">type()</span> to see what type a variable holds at any time. This is invaluable for debugging.</p>
</div>`,
        code: `# Integer — whole numbers
age = 25
year = 2024
negative = -42

# Float — decimals
pi = 3.14159
price = 19.99
scientific = 1.5e10  # 15,000,000,000

# String — text
name = "Ada Lovelace"
greeting = 'Hello!'
multiline = """This spans
multiple lines"""

# Boolean — True or False
is_python_fun = True
is_hard = False

# Check types
print(type(age))       # <class 'int'>
print(type(pi))        # <class 'float'>
print(type(name))      # <class 'str'>
print(type(is_python_fun))  # <class 'bool'>

# Multiple assignment
x = y = z = 0
a, b, c = 1, 2, 3
print(a, b, c)         # 1 2 3`
      },
      {
        title: "String Operations",
        content: `
<div class="content-block">
  <h3>Working with Strings</h3>
  <p>Strings in Python are sequences of characters. They're immutable — once created, they can't be changed — but you can always create new strings from old ones.</p>
</div>
<div class="content-block">
  <h3>F-Strings — Modern Formatting</h3>
  <p>F-strings (formatted string literals) are the modern, preferred way to embed variables into strings. Prefix the string with <span class="inline-code">f</span> and put expressions in curly braces.</p>
</div>
<div class="content-block">
  <h3>Common String Methods</h3>
  <ul>
    <li><span class="inline-code">.upper()</span> / <span class="inline-code">.lower()</span> — change case</li>
    <li><span class="inline-code">.strip()</span> — remove whitespace</li>
    <li><span class="inline-code">.replace(old, new)</span> — substitute text</li>
    <li><span class="inline-code">.split(sep)</span> — break into list</li>
    <li><span class="inline-code">.join(iterable)</span> — combine list into string</li>
    <li><span class="inline-code">len(s)</span> — count characters</li>
  </ul>
</div>`,
        code: `name = "Python"
version = 3.12

# Concatenation
greeting = "Hello, " + name + "!"
print(greeting)

# F-strings (modern, preferred)
message = f"{name} version {version} is amazing!"
print(message)

# String methods
text = "  Hello, World!  "
print(text.strip())           # Remove whitespace
print(text.upper())           # UPPERCASE
print(text.lower())           # lowercase
print(text.replace("World", "Python"))  # Replace

# Length and indexing
s = "Python"
print(f"Length: {len(s)}")   # 6
print(f"First: {s[0]}")      # P
print(f"Last: {s[-1]}")      # n
print(f"Slice: {s[0:3]}")    # Pyt

# Split and join
words = "one,two,three".split(",")
print(words)                  # ['one', 'two', 'three']
print(" | ".join(words))      # one | two | three

# Check contents
print("py" in "python")       # False (case-sensitive)
print("Py" in "Python")       # True`
      }
    ]
  },
  {
    id: 2,
    title: "Control Flow & Logic",
    icon: "🔀",
    color: "#39ff7e",
    difficulty: "easy",
    duration: "55 min",
    lessons: 7,
    topics: ["if/elif/else", "for loops", "while loops", "break/continue"],
    shortDesc: "Make your programs think and decide.",
    hoverDesc: "Learn to control what your program does under different conditions. Master if statements, build loops that iterate and repeat, and understand how to write programs that respond dynamically to data.",
    steps: [
      {
        title: "Conditionals — if/elif/else",
        content: `
<div class="content-block">
  <h3>Making Decisions</h3>
  <p>Real programs need to make decisions. The <span class="inline-code">if</span> statement lets your code take different paths based on conditions.</p>
  <p>Python uses <strong>indentation</strong> (4 spaces) to define code blocks — there are no curly braces. This enforces readable code.</p>
</div>
<div class="content-block">
  <h3>Comparison Operators</h3>
  <ul>
    <li><span class="inline-code">==</span> — equal to</li>
    <li><span class="inline-code">!=</span> — not equal</li>
    <li><span class="inline-code">&lt;</span> <span class="inline-code">&gt;</span> <span class="inline-code">&lt;=</span> <span class="inline-code">&gt;=</span> — numeric comparisons</li>
    <li><span class="inline-code">in</span> — membership test</li>
    <li><span class="inline-code">is</span> — identity test</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Tip</strong>Combine conditions with <span class="inline-code">and</span>, <span class="inline-code">or</span>, <span class="inline-code">not</span>.</div>`,
        code: `# Basic if statement
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Score: {score} → Grade: {grade}")

# Compound conditions
age = 20
has_license = True

if age >= 18 and has_license:
    print("You can drive!")
elif age >= 18 and not has_license:
    print("Get your license first.")
else:
    print("Too young to drive.")

# Ternary (one-line if)
is_even = "even" if score % 2 == 0 else "odd"
print(f"{score} is {is_even}")

# in operator
allowed = ["admin", "editor", "viewer"]
user_role = "editor"

if user_role in allowed:
    print(f"Access granted for {user_role}")`
      },
      {
        title: "For Loops",
        content: `
<div class="content-block">
  <h3>Iterating with for</h3>
  <p>The <span class="inline-code">for</span> loop iterates over any sequence — lists, strings, ranges, or any iterable object. Python's for loop is more like a "for each" in other languages.</p>
</div>
<div class="content-block">
  <h3>The range() Function</h3>
  <p><span class="inline-code">range(stop)</span>, <span class="inline-code">range(start, stop)</span>, and <span class="inline-code">range(start, stop, step)</span> generate sequences of numbers without storing them all in memory.</p>
</div>
<div class="content-block">
  <h3>enumerate() and zip()</h3>
  <p>Use <span class="inline-code">enumerate()</span> when you need both the index and value. Use <span class="inline-code">zip()</span> to iterate over two sequences simultaneously.</p>
</div>`,
        code: `# Iterate over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(f"  • {fruit}")

print()

# range() — count from 0 to 4
for i in range(5):
    print(i, end=" ")
print()

# range with start, stop, step
for i in range(0, 20, 4):
    print(i, end=" ")
print()

# enumerate — index + value
for i, fruit in enumerate(fruits, start=1):
    print(f"{i}. {fruit}")

print()

# zip — two lists together
names = ["Alice", "Bob", "Carol"]
scores = [95, 87, 91]

for name, score in zip(names, scores):
    grade = "A" if score >= 90 else "B"
    print(f"{name}: {score} ({grade})")

# Nested loops — multiplication table
print()
for row in range(1, 4):
    for col in range(1, 4):
        print(f"{row*col:3}", end="")
    print()`
      }
    ]
  },
  {
    id: 3,
    title: "Functions & Scope",
    icon: "⚙️",
    color: "#ffb800",
    difficulty: "easy",
    duration: "60 min",
    lessons: 8,
    topics: ["def", "parameters", "return", "scope", "lambda"],
    shortDesc: "Package logic into reusable building blocks.",
    hoverDesc: "Discover how to write clean, reusable functions. Understand parameters, return values, default arguments, *args/**kwargs, lambda expressions, and variable scope rules.",
    steps: [
      {
        title: "Defining Functions",
        content: `
<div class="content-block">
  <h3>The DRY Principle</h3>
  <p><strong>Don't Repeat Yourself</strong>. Functions let you write a block of code once and call it many times. They're the fundamental unit of code reuse in Python.</p>
  <p>Define a function with <span class="inline-code">def</span>, give it a name, list its parameters, and write the body indented below.</p>
</div>
<div class="content-block">
  <h3>Parameters vs Arguments</h3>
  <ul>
    <li><strong>Parameter</strong> — the variable in the function definition</li>
    <li><strong>Argument</strong> — the actual value passed when calling</li>
    <li><strong>Default parameters</strong> — parameters with pre-set values</li>
    <li><strong>Keyword arguments</strong> — passed by name, not position</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Tip</strong>Always write a docstring (the triple-quoted string right after <span class="inline-code">def</span>) to document what your function does.</div>`,
        code: `# Basic function
def greet(name):
    """Return a personalized greeting."""
    return f"Hello, {name}!"

print(greet("Alice"))
print(greet("Bob"))

# Default parameters
def power(base, exponent=2):
    """Raise base to exponent. Default: squared."""
    return base ** exponent

print(power(5))       # 25 (5²)
print(power(2, 10))   # 1024 (2¹⁰)

# Keyword arguments
def create_user(name, age, role="viewer"):
    return f"User: {name}, Age: {age}, Role: {role}"

print(create_user("Alice", 30, role="admin"))
print(create_user(age=25, name="Bob"))

# *args — variable positional arguments
def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))          # 6
print(total(10, 20, 30, 40))   # 100

# **kwargs — variable keyword arguments
def describe(**info):
    for key, value in info.items():
        print(f"  {key}: {value}")

describe(language="Python", year=1991, creator="Guido")`
      }
    ]
  },
  {
    id: 4,
    title: "Lists, Tuples & Dicts",
    icon: "📦",
    color: "#ff6b35",
    difficulty: "medium",
    duration: "70 min",
    lessons: 9,
    topics: ["lists", "tuples", "dicts", "sets", "comprehensions"],
    shortDesc: "Master Python's powerful data structures.",
    hoverDesc: "Dive deep into Python's built-in collection types. Learn to store, access, mutate, and query data with lists, tuples, dictionaries, sets, and elegant list comprehensions.",
    steps: [
      {
        title: "Lists — Ordered Collections",
        content: `
<div class="content-block">
  <h3>Lists are Mutable Sequences</h3>
  <p>A Python list is an ordered, mutable (changeable) collection that can hold any mix of types. Lists are defined with square brackets and are zero-indexed.</p>
  <p>Lists are one of Python's most versatile structures — use them whenever you need an ordered, changeable collection of items.</p>
</div>
<div class="content-block">
  <h3>List Comprehensions</h3>
  <p>List comprehensions are a concise, Pythonic way to create lists. They often replace a for loop that builds a list, in a single readable line.</p>
  <p>Pattern: <span class="inline-code">[expression for item in iterable if condition]</span></p>
</div>
<div class="info-box success"><strong>✅ Pythonic Style</strong>Prefer list comprehensions over loops when creating transformed or filtered lists — they're faster and more readable.</div>`,
        code: `# Creating lists
numbers = [1, 2, 3, 4, 5]
mixed = [42, "hello", 3.14, True, None]
nested = [[1, 2], [3, 4], [5, 6]]

# Indexing and slicing
fruits = ["apple", "banana", "cherry", "date"]
print(fruits[0])        # apple (first)
print(fruits[-1])       # date (last)
print(fruits[1:3])      # ['banana', 'cherry']
print(fruits[::2])      # every other: ['apple', 'cherry']
print(fruits[::-1])     # reversed

# Modifying lists
fruits.append("elderberry")     # Add to end
fruits.insert(1, "avocado")     # Insert at index
fruits.remove("banana")         # Remove by value
popped = fruits.pop()           # Remove and return last
print(fruits)

# List methods
nums = [3, 1, 4, 1, 5, 9, 2, 6]
print(sorted(nums))             # Sorted copy
nums.sort(reverse=True)         # In-place sort
print(nums)
print(f"Sum: {sum(nums)}, Max: {max(nums)}, Min: {min(nums)}")

# List comprehensions
squares = [x**2 for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
matrix = [[i*j for j in range(1,4)] for i in range(1,4)]

print(squares)
print(evens)
print(matrix)`
      }
    ]
  },
  {
    id: 5,
    title: "Object-Oriented Python",
    icon: "🧩",
    color: "#a855f7",
    difficulty: "medium",
    duration: "80 min",
    lessons: 10,
    topics: ["classes", "inheritance", "__init__", "methods", "encapsulation"],
    shortDesc: "Build programs around objects and classes.",
    hoverDesc: "Unlock object-oriented programming. Learn to design classes with attributes and methods, understand inheritance hierarchies, implement encapsulation, and build complex systems modeled around real-world objects.",
    steps: [
      {
        title: "Classes & Objects",
        content: `
<div class="content-block">
  <h3>Objects Everywhere</h3>
  <p>In Python, everything is an object. A <strong>class</strong> is a blueprint for creating objects (instances). It defines what data (attributes) and behavior (methods) those objects have.</p>
</div>
<div class="content-block">
  <h3>__init__ — The Constructor</h3>
  <p>The <span class="inline-code">__init__</span> method is called automatically when you create a new object. Use it to set up initial attribute values. The <span class="inline-code">self</span> parameter refers to the instance being created.</p>
</div>
<div class="content-block">
  <h3>Instance vs Class Attributes</h3>
  <ul>
    <li><strong>Instance attributes</strong> — belong to each individual object (defined in __init__)</li>
    <li><strong>Class attributes</strong> — shared across all instances (defined at class level)</li>
  </ul>
</div>`,
        code: `class BankAccount:
    """A simple bank account simulation."""

    bank_name = "PyBank"  # Class attribute

    def __init__(self, owner, balance=0):
        self.owner = owner        # Instance attribute
        self.balance = balance
        self._transactions = []   # "Private" by convention

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self.balance += amount
        self._transactions.append(f"+\${amount:.2f}")
        return self

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount
        self._transactions.append(f"-\${amount:.2f}")
        return self

    def __repr__(self):
        return f"BankAccount(owner='{self.owner}', balance=\${self.balance:.2f})"

    def statement(self):
        print(f"=== {self.bank_name} Statement ===")
        print(f"Account owner: {self.owner}")
        for t in self._transactions:
            print(f"  {t}")
        print(f"Balance: \${self.balance:.2f}")

# Create and use objects
account = BankAccount("Alice", 1000)
account.deposit(500).deposit(200).withdraw(100)  # Method chaining
account.statement()
print(account)  # Uses __repr__`
      }
    ]
  },
  {
    id: 6,
    title: "File I/O & Error Handling",
    icon: "📁",
    color: "#06b6d4",
    difficulty: "medium",
    duration: "65 min",
    lessons: 7,
    topics: ["open()", "try/except", "json", "csv", "pathlib"],
    shortDesc: "Read, write, and handle real-world data.",
    hoverDesc: "Learn to interact with the file system and handle errors gracefully. Read and write text and JSON files, handle exceptions with try/except/finally, and use pathlib for modern path manipulation.",
    steps: [
      {
        title: "Reading & Writing Files",
        content: `
<div class="content-block">
  <h3>Files as Context Managers</h3>
  <p>Python's <span class="inline-code">with open(...) as f:</span> syntax automatically closes the file when the block ends — even if an error occurs. Always prefer this over manual <span class="inline-code">f.close()</span>.</p>
</div>
<div class="content-block">
  <h3>File Modes</h3>
  <ul>
    <li><span class="inline-code">'r'</span> — read (default)</li>
    <li><span class="inline-code">'w'</span> — write (overwrites existing)</li>
    <li><span class="inline-code">'a'</span> — append (adds to end)</li>
    <li><span class="inline-code">'rb'</span> / <span class="inline-code">'wb'</span> — binary modes</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Tip</strong>Use <span class="inline-code">encoding='utf-8'</span> explicitly for text files to avoid platform-specific encoding surprises.</div>`,
        code: `import json

# Simulate file operations (showing the patterns)
data = {
    "students": [
        {"name": "Alice", "grade": 95, "courses": ["Python", "ML"]},
        {"name": "Bob",   "grade": 87, "courses": ["Python", "Web"]},
        {"name": "Carol", "grade": 91, "courses": ["Python", "Data"]}
    ],
    "course": "Advanced Python",
    "year": 2024
}

# Serialize to JSON string (simulating file write)
json_str = json.dumps(data, indent=2)
print("JSON Output:")
print(json_str[:200] + "...")

# Parse JSON back
parsed = json.loads(json_str)
students = parsed["students"]

print(f"\\nCourse: {parsed['course']}")
print(f"Total students: {len(students)}")

# Process data
for student in students:
    grade = student['grade']
    letter = 'A' if grade >= 90 else 'B' if grade >= 80 else 'C'
    courses = ', '.join(student['courses'])
    print(f"  {student['name']}: {grade} ({letter}) — {courses}")

# Calculate stats
grades = [s['grade'] for s in students]
print(f"\\nClass average: {sum(grades)/len(grades):.1f}")
print(f"Highest: {max(grades)} | Lowest: {min(grades)}")`
      }
    ]
  },
  {
    id: 7,
    title: "Modules, Packages & APIs",
    icon: "🌐",
    color: "#f43f5e",
    difficulty: "hard",
    duration: "75 min",
    lessons: 8,
    topics: ["import", "pip", "requests", "json API", "urllib"],
    shortDesc: "Connect Python to the outside world.",
    hoverDesc: "Learn to use Python's standard library and third-party packages. Make real HTTP requests, parse JSON from public APIs, handle responses and errors, and build programs that interact with the web.",
    steps: [
      {
        title: "Importing Modules",
        content: `
<div class="content-block">
  <h3>Python's Module System</h3>
  <p>Python ships with a huge <strong>standard library</strong> — hundreds of modules covering everything from math to networking. You can also install third-party packages with <span class="inline-code">pip</span>.</p>
</div>
<div class="content-block">
  <h3>Import Styles</h3>
  <ul>
    <li><span class="inline-code">import math</span> — import the whole module</li>
    <li><span class="inline-code">from math import sqrt</span> — import specific names</li>
    <li><span class="inline-code">import numpy as np</span> — import with an alias</li>
    <li><span class="inline-code">from math import *</span> — import everything (avoid!)</li>
  </ul>
</div>
<div class="info-box warn"><strong>⚠️ Best Practice</strong>Avoid <span class="inline-code">from module import *</span> — it pollutes your namespace and makes it unclear where names come from.</div>`,
        code: `# Standard library — no installation needed
import math
import random
import datetime
import collections
from itertools import combinations

# math module
print("=== Math ===")
print(f"π = {math.pi:.10f}")
print(f"e = {math.e:.6f}")
print(f"sqrt(144) = {math.sqrt(144)}")
print(f"ceil(4.2) = {math.ceil(4.2)}")
print(f"log2(1024) = {math.log2(1024)}")

# random module
print("\\n=== Random ===")
random.seed(42)  # For reproducibility
print(f"randint(1,100): {random.randint(1, 100)}")
print(f"choice: {random.choice(['python', 'java', 'rust'])}")
deck = list(range(1, 14))
random.shuffle(deck)
print(f"Shuffled deck (first 5): {deck[:5]}")

# datetime
print("\\n=== Datetime ===")
now = datetime.datetime.now()
print(f"Now: {now.strftime('%Y-%m-%d %H:%M')}")
print(f"Year: {now.year}, Day of week: {now.strftime('%A')}")

# collections — advanced data structures
print("\\n=== Collections ===")
words = "the quick brown fox jumps over the lazy dog the".split()
counter = collections.Counter(words)
print(f"Word counts: {dict(counter.most_common(3))}")

deque = collections.deque([1, 2, 3])
deque.appendleft(0)
deque.append(4)
print(f"Deque: {list(deque)}")`
      }
    ]
  },
  {
    id: 8,
    title: "Data Analysis with Python",
    icon: "📊",
    color: "#8b5cf6",
    difficulty: "hard",
    duration: "90 min",
    lessons: 10,
    topics: ["statistics", "csv analysis", "sorting", "groupby", "visualization"],
    shortDesc: "Turn raw data into real insights.",
    hoverDesc: "Apply Python to real data problems. Process CSV-like datasets, compute statistics, find patterns, group and aggregate data, and generate text-based visualizations — all from first principles.",
    steps: [
      {
        title: "Analyzing Real Data",
        content: `
<div class="content-block">
  <h3>Data Analysis from First Principles</h3>
  <p>Before reaching for pandas or numpy, it's crucial to understand how data analysis works at the Python level. We'll process a sales dataset using only Python built-ins.</p>
</div>
<div class="content-block">
  <h3>Key Concepts</h3>
  <ul>
    <li><strong>Aggregation</strong> — summarizing many values into one (sum, mean, max)</li>
    <li><strong>Filtering</strong> — selecting records that match criteria</li>
    <li><strong>Grouping</strong> — segmenting data by a category</li>
    <li><strong>Sorting</strong> — ordering records by one or more fields</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 Real World</strong>In production you'd use pandas for this. But understanding the underlying patterns makes you a better pandas user.</div>`,
        code: `import statistics

# Simulated sales dataset
sales = [
    {"month": "Jan", "region": "North", "product": "Widget A", "units": 150, "revenue": 7500},
    {"month": "Jan", "region": "South", "product": "Widget B", "units": 200, "revenue": 8000},
    {"month": "Feb", "region": "North", "product": "Widget A", "units": 180, "revenue": 9000},
    {"month": "Feb", "region": "South", "product": "Widget B", "units": 160, "revenue": 6400},
    {"month": "Mar", "region": "North", "product": "Widget B", "units": 220, "revenue": 8800},
    {"month": "Mar", "region": "South", "product": "Widget A", "units": 190, "revenue": 9500},
    {"month": "Mar", "region": "East",  "product": "Widget C", "units": 300, "revenue": 15000},
]

# Total revenue
total = sum(r["revenue"] for r in sales)
print(f"Total Revenue: \${total:,}")

# Revenue by region
by_region = {}
for r in sales:
    by_region[r["region"]] = by_region.get(r["region"], 0) + r["revenue"]

print("\\nRevenue by Region:")
for region, rev in sorted(by_region.items(), key=lambda x: -x[1]):
    bar = "█" * (rev // 1000)
    print(f"  {region:10} \${rev:6,} {bar}")

# Best month
by_month = {}
for r in sales:
    by_month[r["month"]] = by_month.get(r["month"], 0) + r["revenue"]

best_month = max(by_month, key=by_month.get)
print(f"\\nBest Month: {best_month} (\${by_month[best_month]:,})")

# Revenue stats
revenues = [r["revenue"] for r in sales]
print(f"\\nRevenue Statistics:")
print(f"  Mean:   \${statistics.mean(revenues):,.0f}")
print(f"  Median: \${statistics.median(revenues):,.0f}")
print(f"  Stdev:  \${statistics.stdev(revenues):,.0f}")`
      }
    ]
  },
  {
    id: 9,
    title: "Algorithms & Problem Solving",
    icon: "🧠",
    color: "#10b981",
    difficulty: "advanced",
    duration: "100 min",
    lessons: 10,
    topics: ["sorting", "searching", "recursion", "Big O", "dynamic programming"],
    shortDesc: "Think algorithmically and solve hard problems.",
    hoverDesc: "Develop computational thinking by implementing and analyzing classic algorithms. Master recursive thinking, understand Big O complexity, implement sorting and searching algorithms, and tackle dynamic programming.",
    steps: [
      {
        title: "Sorting Algorithms",
        content: `
<div class="content-block">
  <h3>Why Learn Sorting?</h3>
  <p>Sorting is the "Hello World" of algorithms. Understanding different sorting strategies reveals how to think about <strong>time complexity</strong>, <strong>space complexity</strong>, and <strong>algorithmic trade-offs</strong> — skills that apply to every problem you'll ever solve.</p>
</div>
<div class="content-block">
  <h3>Complexity at a Glance</h3>
  <ul>
    <li><strong>Bubble Sort</strong> — O(n²) — simple but slow</li>
    <li><strong>Merge Sort</strong> — O(n log n) — divide and conquer</li>
    <li><strong>Quick Sort</strong> — O(n log n) avg — fastest in practice</li>
    <li><strong>Python's sort()</strong> — O(n log n) — Timsort hybrid</li>
  </ul>
</div>
<div class="info-box tip"><strong>💡 In Practice</strong>Always use Python's built-in <span class="inline-code">sorted()</span> or <span class="inline-code">.sort()</span> for real code. Study these implementations to understand the concepts.</div>`,
        code: `import time
import random

# ─── Bubble Sort — O(n²) ───
def bubble_sort(arr):
    n = len(arr)
    arr = arr.copy()
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

# ─── Merge Sort — O(n log n) ───
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]

# ─── Binary Search — O(log n) ───
def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:    return mid
        elif arr[mid] < target:   low = mid + 1
        else:                     high = mid - 1
    return -1

# Benchmark
random.seed(42)
data = [random.randint(1, 1000) for _ in range(500)]

for name, fn in [("Bubble Sort", bubble_sort), ("Merge Sort", merge_sort)]:
    t0 = time.perf_counter()
    result = fn(data)
    t1 = time.perf_counter()
    print(f"{name}: {(t1-t0)*1000:.3f}ms — first 5: {result[:5]}")

# Binary search test
sorted_data = sorted(data)
idx = binary_search(sorted_data, sorted_data[250])
print(f"\\nBinary search: found value at index {idx}")
print(f"Python built-in: {sorted_data.index(sorted_data[250])}")`
      }
    ]
  },
  {
    id: 10,
    title: "Async Python & Web Scraping",
    icon: "⚡",
    color: "#f97316",
    difficulty: "advanced",
    duration: "110 min",
    lessons: 10,
    topics: ["async/await", "asyncio", "generators", "decorators", "web scraping"],
    shortDesc: "Write concurrent, high-performance Python.",
    hoverDesc: "Master advanced Python patterns. Write asynchronous code with async/await, build efficient generators and iterators, use decorators to augment functions, and understand Python's concurrency model.",
    steps: [
      {
        title: "Decorators",
        content: `
<div class="content-block">
  <h3>Functions are First-Class</h3>
  <p>In Python, functions are <strong>first-class objects</strong> — you can pass them as arguments, return them from other functions, and store them in variables. Decorators exploit this to elegantly modify function behavior.</p>
</div>
<div class="content-block">
  <h3>What is a Decorator?</h3>
  <p>A decorator is a function that takes another function and returns a new, enhanced version of it. The <span class="inline-code">@decorator</span> syntax is syntactic sugar for <span class="inline-code">func = decorator(func)</span>.</p>
</div>
<div class="info-box tip"><strong>💡 Real Usage</strong>Decorators power Flask's <span class="inline-code">@app.route()</span>, Django's <span class="inline-code">@login_required</span>, pytest's <span class="inline-code">@pytest.fixture</span>, and Python's built-in <span class="inline-code">@property</span>.</div>`,
        code: `import time
import functools

# ─── Basic Decorator ───
def timer(func):
    """Measure and print function execution time."""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        t0 = time.perf_counter()
        result = func(*args, **kwargs)
        t1 = time.perf_counter()
        print(f"⏱  {func.__name__} took {(t1-t0)*1000:.3f}ms")
        return result
    return wrapper

def retry(max_attempts=3, exceptions=(Exception,)):
    """Retry a function on failure."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    if attempt == max_attempts:
                        raise
                    print(f"Attempt {attempt} failed: {e}. Retrying...")
        return wrapper
    return decorator

def memoize(func):
    """Cache function results."""
    cache = {}
    @functools.wraps(func)
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

# Apply decorators
@timer
@memoize
def fibonacci(n):
    if n < 2: return n
    return fibonacci(n-1) + fibonacci(n-2)

print("Fibonacci sequence:")
for i in [10, 20, 30, 35]:
    result = fibonacci(i)
    print(f"  fib({i}) = {result}")

# Generator — memory-efficient infinite sequences
def fibonacci_gen():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

gen = fibonacci_gen()
fibs = [next(gen) for _ in range(12)]
print(f"\\nFirst 12 Fibonacci: {fibs}")`
      }
    ]
  }
];

// ============================================================
// APP STATE
// ============================================================
let currentModule = null;
let currentStep = 0;
let sidebarOpen = false;
let currentView = 'home'; // 'home' | 'lesson' | 'playground'

// ============================================================
// CANVAS RAIN EFFECT
// ============================================================
function initCodeRain(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789{}[]()=<>+*-/&|%#@!;:.,pyth'.split('');
  const fontSize = 13;
  const cols = Math.floor(canvas.width / fontSize);
  const drops = Array(cols).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(8,9,13,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00d4ff';
    ctx.font = `${fontSize}px JetBrains Mono, monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = Math.random() > 0.95 ? '#ffffff' : '#00d4ff';
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  return setInterval(draw, 50);
}

// ============================================================
// SYNTAX HIGHLIGHTING (Simple tokenizer)
// ============================================================
function highlight(code) {
  const keywords = /\b(def|class|if|elif|else|for|while|in|not|and|or|return|import|from|as|with|try|except|finally|raise|pass|break|continue|lambda|yield|global|nonlocal|True|False|None|async|await)\b/g;
  const builtins = /\b(print|input|len|range|type|int|float|str|bool|list|dict|set|tuple|sum|max|min|sorted|enumerate|zip|map|filter|open|super|self|hasattr|getattr|setattr|isinstance|repr|format)\b/g;
  const strings = /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g;
  const comments = /(#.*$)/gm;
  const numbers = /\b(\d+\.?\d*(?:[eE][+-]?\d+)?)\b/g;
  const decorators = /(@\w+)/g;

  return code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(strings, '<span class="hl-str">$1</span>')
    .replace(comments, '<span class="hl-cmt">$1</span>')
    .replace(keywords, '<span class="hl-kw">$1</span>')
    .replace(builtins, '<span class="hl-bi">$1</span>')
    .replace(numbers, '<span class="hl-num">$1</span>')
    .replace(decorators, '<span class="hl-dec">$1</span>');
}

// ============================================================
// PYTHON RUNTIME — real CPython in the browser via Pyodide (WASM)
// ============================================================
const pyRuntime = {
  pyodide: null,
  loadingPromise: null,

  async ensureReady(onStatus) {
    if (this.pyodide) return this.pyodide;
    if (!this.loadingPromise) {
      this.loadingPromise = (async () => {
        if (onStatus) onStatus('Loading Python engine…');
        const pyodide = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
        });
        // input() has no real stdin in the browser — make it a harmless no-op
        // instead of throwing, so lessons that demo input() still run.
        pyodide.runPython(`
import builtins, sys, io
def _safe_input(prompt=""):
    if prompt:
        sys.stdout.write(str(prompt))
    return ""
builtins.input = _safe_input
`);
        this.pyodide = pyodide;
        return pyodide;
      })();
    }
    return this.loadingPromise;
  },

  async execute(code, onStatus) {
    let pyodide;
    try {
      pyodide = await this.ensureReady(onStatus);
    } catch (err) {
      return { success: false, output: [], error: 'Python engine failed to load: ' + (err.message || err) };
    }

    if (onStatus) onStatus('Running…');

    pyodide.runPython('import sys, io\nsys.stdout = io.StringIO()\nsys.stderr = sys.stdout');
    try {
      // Run in a fresh global namespace each time so modules don't bleed
      // state between separate "Run" clicks.
      const namespace = pyodide.globals.get('dict')();
      await pyodide.runPythonAsync(code, { globals: namespace });
      namespace.destroy();
      const captured = pyodide.runPython('sys.stdout.getvalue()');
      const output = captured.length ? captured.replace(/\n$/, '').split('\n').map(l => l.replace(/\r$/, '')) : [];
      return { success: true, output };
    } catch (err) {
      const captured = pyodide.runPython('sys.stdout.getvalue()');
      const partial = captured.length ? captured.replace(/\n$/, '').split('\n').map(l => l.replace(/\r$/, '')) : [];
      const message = (err && err.message) ? err.message : String(err);
      const lines = message.trim().split('\n');
      const lastLine = lines[lines.length - 1] || message;
      return { success: false, output: partial, error: lastLine };
    } finally {
      pyodide.runPython('sys.stdout = sys.__stdout__\nsys.stderr = sys.__stderr__');
    }
  }
};

// ============================================================
// RENDER HOME PAGE
// ============================================================
function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <!-- NAV -->
    <nav class="home-nav">
      <div class="nav-logo">
        <div class="logo-icon">🐍</div>
        Python<span>Pro</span>
      </div>
      <ul class="nav-links">
        <li><a href="#modules">Modules</a></li>
        <li><a href="#playground-section">Playground</a></li>
      </ul>
      <a class="nav-cta" href="#modules">Start Learning →</a>
    </nav>

    <div id="homeContent">
    <!-- HERO -->
    <section class="hero">
      <canvas class="hero-canvas" id="heroCanvas"></canvas>
      <div class="hero-badge">Interactive Python Course</div>
      <h1 class="hero-title">
        Learn Python by<br><span class="accent">Building Things</span>
      </h1>
      <p class="hero-subtitle">
        Ten hands-on modules from zero to algorithms. Write real code, see real output — right in your browser.
      </p>
      <div class="hero-actions">
        <a class="btn-primary" href="#modules">Browse Modules ↓</a>
        <a class="btn-secondary" onclick="openPlayground()">⚡ Open Playground</a>
      </div>
      <div class="hero-stats">
        <div class="stat"><div class="stat-num">10</div><div class="stat-label">Modules</div></div>
        <div class="stat"><div class="stat-num">32</div><div class="stat-label">Lessons</div></div>
        <div class="stat"><div class="stat-num">0</div><div class="stat-label">Prerequisites</div></div>
      </div>
    </section>

    <!-- MODULES -->
    <section class="modules-section" id="modules">
      <div class="modules-header">
        <div class="section-eyebrow">// curriculum</div>
        <h2 class="section-title">Ten Modules.<br>One Complete Path.</h2>
        <p class="section-desc">Hover a card to preview the module. Click to dive in.</p>
      </div>
      <div class="modules-grid" id="modulesGrid"></div>
    </section>

    <!-- PLAYGROUND FEATURE -->
    <section class="playground-section" id="playground-section">
      <div class="playground-feature">
        <div class="playground-content">
          <div class="section-eyebrow">// your workspace</div>
          <h2>Python Playground</h2>
          <p>A full-featured code editor where you can experiment freely. No setup, no configuration — just open and start coding.</p>
          <a class="btn-primary" onclick="openPlayground()">Launch Playground →</a>
        </div>
        <div class="playground-preview">
          <div class="preview-titlebar">
            <div class="dot dot-r"></div>
            <div class="dot dot-y"></div>
            <div class="dot dot-g"></div>
          </div>
          <div class="preview-code">
<span class="cm"># Python Playground — experiment freely</span>

<span class="kw">def</span> <span class="fn">fibonacci</span>(n):
    a, b = <span class="num">0</span>, <span class="num">1</span>
    <span class="kw">for</span> _ <span class="kw">in</span> range(n):
        a, b = b, a + b
    <span class="kw">return</span> a

<span class="kw">for</span> i <span class="kw">in</span> range(<span class="num">8</span>):
    <span class="fn">print</span>(<span class="str">f"fib({i}) = {fibonacci(i)}"</span>)
<div class="output">→ fib(0) = 0
→ fib(1) = 1
→ fib(5) = 5
→ fib(7) = 13<span class="cursor-blink">█</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="home-footer">
      <div class="footer-logo">Python<span>Pro</span></div>
      <p>Built for learners who want to actually understand Python.</p>
    </footer>
    </div>
  `;

  // Render module cards
  const grid = document.getElementById('modulesGrid');
  MODULES.forEach((mod, i) => {
    const card = document.createElement('div');
    card.className = 'module-card';
    card.style.setProperty('--card-color', mod.color);
    card.setAttribute('data-index', i);
    card.innerHTML = `
      <!-- NORMAL VIEW -->
      <div class="card-header">
        <div class="card-icon">${mod.icon}</div>
        <div class="card-meta">
          <span class="card-num">MODULE ${String(mod.id).padStart(2,'0')}</span>
          <span class="difficulty-badge diff-${mod.difficulty}">${mod.difficulty}</span>
        </div>
      </div>
      <div class="card-title">${mod.title}</div>
      <div class="card-desc-short">${mod.shortDesc}</div>
      <div class="card-footer">
        <span class="card-duration">⏱ ${mod.duration}</span>
        <span class="card-lessons">${mod.lessons} lessons</span>
      </div>

      <!-- HOVER VIEW -->
      <div class="card-desc-hover">
        <div class="hover-title">${mod.icon} ${mod.title}</div>
        <div class="hover-desc">${mod.hoverDesc}</div>
        <div class="hover-topics">
          ${mod.topics.map(t => `<span class="topic-pill">${t}</span>`).join('')}
        </div>
        <a class="hover-cta" onclick="openLesson(${i})">Start Module →</a>
      </div>
    `;
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.hover-cta')) openLesson(i);
    });
    grid.appendChild(card);
  });

  // Start canvas rain
  const canvas = document.getElementById('heroCanvas');
  if (canvas) {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    initCodeRain(canvas);
  }

  currentView = 'home';
}

// ============================================================
// LESSON PAGE
// ============================================================
function openLesson(moduleIndex, stepIndex = 0) {
  currentModule = moduleIndex;
  currentStep = stepIndex;
  currentView = 'lesson';

  const mod = MODULES[moduleIndex];
  const step = mod.steps[stepIndex] || mod.steps[0];

  // Build lesson page if not exists
  let lessonWrap = document.getElementById('lessonWrap');
  if (!lessonWrap) {
    lessonWrap = document.createElement('div');
    lessonWrap.id = 'lessonWrap';
    lessonWrap.className = 'lesson-wrap';
    document.body.appendChild(lessonWrap);
  }

  lessonWrap.className = 'lesson-wrap active';
  const homeContentEl = document.getElementById('homeContent');
  if (homeContentEl) homeContentEl.style.display = 'none';
  const playWrapEl = document.getElementById('playgroundWrap');
  if (playWrapEl) playWrapEl.className = 'playground-wrap';
  lessonWrap.innerHTML = `
    <!-- SIDEBAR TRIGGER -->
    <div class="sidebar-trigger" id="sidebarTrigger"></div>

    <!-- SIDEBAR -->
    <aside class="lesson-sidebar" id="lessonSidebar">
      <div class="sidebar-header">
        <div class="sidebar-logo">Python<span>Pro</span></div>
        <button class="sidebar-close" onclick="closeSidebar()">✕</button>
      </div>
      <nav class="sidebar-nav">
        <div class="sidebar-section-label">Current Module</div>
        ${mod.steps.map((s, i) => `
          <div class="sidebar-item ${i === stepIndex ? 'active' : ''}" onclick="openLesson(${moduleIndex}, ${i}); closeSidebar();">
            <div class="sidebar-item-icon" style="color:${mod.color}">${i === stepIndex ? '▶' : `${i+1}`}</div>
            <div class="sidebar-item-text">
              <div class="sidebar-item-title">${s.title}</div>
            </div>
          </div>
        `).join('')}

        <div class="sidebar-divider"></div>
        <div class="sidebar-section-label">All Modules</div>
        ${MODULES.map((m, i) => `
          <div class="sidebar-item ${i === moduleIndex ? 'active' : ''}" onclick="openLesson(${i}); closeSidebar();">
            <div class="sidebar-item-icon">${m.icon}</div>
            <div class="sidebar-item-text">
              <div class="sidebar-item-title">${m.title}</div>
              <div class="sidebar-item-sub">Module ${m.id} · ${m.difficulty}</div>
            </div>
          </div>
        `).join('')}

        <div class="sidebar-divider"></div>
        <div class="sidebar-section-label">Navigation</div>
        <div class="sidebar-special">
          <button class="sidebar-special-btn playground" onclick="openPlayground()">⚡ Open Playground</button>
          <button class="sidebar-special-btn home" onclick="goHome()">← Back to Home</button>
        </div>
      </nav>
    </aside>

    <!-- MAIN LESSON AREA -->
    <div class="lesson-main">
      <!-- TOP BAR -->
      <div class="lesson-topbar">
        <div class="topbar-left">
          <div class="menu-hint">
            <div class="menu-hint-icon">◀</div>
            hover left edge
          </div>
          <div class="lesson-crumb">
            <span>${mod.title}</span>
            <span class="crumb-sep">/</span>
            <span class="crumb-current" id="crumbCurrent">${step.title}</span>
          </div>
        </div>
        <div class="topbar-right">
          <div class="lesson-progress-bar">
            <div class="lesson-progress-fill" id="lessonProgressFill" style="width:${((stepIndex+1)/mod.steps.length*100).toFixed(0)}%"></div>
          </div>
          <button class="topbar-btn" onclick="goHome()">← Home</button>
          <button class="topbar-btn" onclick="openPlayground()">⚡ Playground</button>
        </div>
      </div>

      <!-- CONTENT AREA -->
      <div class="lesson-content-area">
        <!-- TEXT PANEL -->
        <div class="lesson-text-panel" id="lessonTextPanel">
          <div class="lesson-header">
            <div class="lesson-number">MODULE ${mod.id} · LESSON ${stepIndex + 1} OF ${mod.steps.length}</div>
            <h1 class="lesson-title">${step.title}</h1>
            <p class="lesson-lead">${mod.shortDesc}</p>
          </div>
          <div id="lessonContent">${step.content}</div>
          <div class="step-nav">
            ${stepIndex > 0 ? `<button class="step-btn prev" onclick="openLesson(${moduleIndex}, ${stepIndex-1})">← Previous</button>` : '<div></div>'}
            ${stepIndex < mod.steps.length - 1
              ? `<button class="step-btn next" onclick="openLesson(${moduleIndex}, ${stepIndex+1})">Next Lesson →</button>`
              : `<button class="step-btn next" onclick="goHome()">Complete Module ✓</button>`}
          </div>
        </div>

        <!-- CODE PANEL -->
        <div class="lesson-code-panel" id="lessonCodePanel">
          <div class="code-panel-header">
            <div class="code-tab active">main.py</div>
            <button class="run-btn" id="runBtn" onclick="runLessonCode()">▶ Run</button>
          </div>
          <div class="code-editor-area">
            <div class="line-numbers" id="lineNumbers"></div>
            <textarea
              id="lessonEditor"
              spellcheck="false"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              oninput="updateLineNumbers(); syncHighlight()"
              onkeydown="handleTab(event)"
            >${step.code.trim()}</textarea>
          </div>
          <div class="output-panel">
            <div class="output-header">
              <span class="output-label">Output</span>
              <span class="output-status ok" id="outputStatus">READY</span>
              <button class="clear-btn" onclick="clearOutput()">clear</button>
            </div>
            <div class="output-body" id="outputBody">
              <div class="output-line prompt">// Press ▶ Run to execute your code</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Init sidebar hover trigger
  const trigger = document.getElementById('sidebarTrigger');
  trigger.addEventListener('mouseenter', openSidebar);

  updateLineNumbers();
  updateSidebarStyles(mod.color);
}

function updateSidebarStyles(color) {
  const style = document.getElementById('dynamicSidebarStyle') || document.createElement('style');
  style.id = 'dynamicSidebarStyle';
  style.textContent = `
    .sidebar-item.active { background: ${color}18; border: 1px solid ${color}30; }
    .sidebar-item.active .sidebar-item-title { color: ${color}; }
    .sidebar-item.active::before { background: ${color}; }
    .lesson-number { color: ${color}; }
    .lesson-lead { border-left-color: ${color}; }
    .step-btn.next { background: ${color}; }
  `;
  document.head.appendChild(style);
}

// ============================================================
// SIDEBAR
// ============================================================
function openSidebar() {
  const sidebar = document.getElementById('lessonSidebar');
  if (sidebar) { sidebar.classList.add('open'); sidebarOpen = true; }
}

function closeSidebar() {
  const sidebar = document.getElementById('lessonSidebar');
  if (sidebar) { sidebar.classList.remove('open'); sidebarOpen = false; }
}

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
  if (sidebarOpen && !e.target.closest('.lesson-sidebar') && !e.target.closest('.sidebar-trigger')) {
    closeSidebar();
  }
});

// ============================================================
// CODE EDITOR
// ============================================================
function updateLineNumbers() {
  const editor = document.getElementById('lessonEditor');
  if (!editor) return;
  const lines = editor.value.split('\n');
  const container = document.getElementById('lineNumbers');
  if (!container) return;
  container.innerHTML = lines.map((_, i) =>
    `<span class="line-num">${i + 1}</span>`
  ).join('');
}

function syncHighlight() {
  // Simple textarea approach — no overlay needed for simplicity
  updateLineNumbers();
}

function handleTab(e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const ta = e.target;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    ta.value = ta.value.substring(0, start) + '    ' + ta.value.substring(end);
    ta.selectionStart = ta.selectionEnd = start + 4;
    updateLineNumbers();
  }
}

// ============================================================
// RUN CODE
// ============================================================
async function runLessonCode() {
  const editor = document.getElementById('lessonEditor');
  const outputBody = document.getElementById('outputBody');
  const outputStatus = document.getElementById('outputStatus');
  const runBtn = document.getElementById('runBtn');
  if (!editor) return;

  runBtn.textContent = '⏳ Running...';
  runBtn.classList.add('running');
  outputStatus.textContent = 'RUNNING';
  outputStatus.className = 'output-status run';
  outputBody.innerHTML = '<div class="output-line info">// Executing...</div>';

  const code = editor.value;
  const result = await pyRuntime.execute(code, (status) => {
    outputBody.innerHTML = `<div class="output-line info">// ${escapeHtml(status)}</div>`;
  });

  runBtn.textContent = '▶ Run';
  runBtn.classList.remove('running');

  if (result.success) {
    outputStatus.textContent = 'SUCCESS';
    outputStatus.className = 'output-status ok';
    if (result.output.length === 0) {
      outputBody.innerHTML = '<div class="output-line info">// No output produced</div>';
    } else {
      outputBody.innerHTML = result.output.map(line =>
        `<div class="output-line stdout">${escapeHtml(String(line))}</div>`
      ).join('');
    }
  } else {
    outputStatus.textContent = 'ERROR';
    outputStatus.className = 'output-status err';
    outputBody.innerHTML = `<div class="output-line stderr">⚠ ${escapeHtml(result.error)}</div>`;
  }
}

function clearOutput() {
  const outputBody = document.getElementById('outputBody');
  const outputStatus = document.getElementById('outputStatus');
  if (outputBody) outputBody.innerHTML = '<div class="output-line prompt">// Press ▶ Run to execute your code</div>';
  if (outputStatus) { outputStatus.textContent = 'READY'; outputStatus.className = 'output-status ok'; }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================
// PLAYGROUND
// ============================================================
const PLAYGROUND_STARTER = `# ⚡ Python Playground — Your Free Coding Space
# Write any Python code here and run it!

def greet(name, title="Pythonista"):
    """Generate a personalized greeting."""
    return f"Hello, {title} {name}! 🐍"

# Try changing these values
names = ["Alice", "Bob", "Carol", "Dave"]

for i, name in enumerate(names, start=1):
    message = greet(name)
    print(f"{i}. {message}")

# Some math fun
print()
print("Powers of 2:")
powers = [2**i for i in range(0, 11)]
for i, p in enumerate(powers):
    bar = "█" * (p // 32 + 1) if p <= 512 else "█" * 20 + "…"
    print(f"  2^{i:2d} = {p:5d}  {bar}")
`;

function openPlayground() {
  let playWrap = document.getElementById('playgroundWrap');
  if (!playWrap) {
    playWrap = document.createElement('div');
    playWrap.id = 'playgroundWrap';
    playWrap.className = 'playground-wrap';
    document.body.appendChild(playWrap);
  }

  playWrap.className = 'playground-wrap active';
  const homeContentEl = document.getElementById('homeContent');
  if (homeContentEl) homeContentEl.style.display = 'none';
  const lessonWrapEl = document.getElementById('lessonWrap');
  if (lessonWrapEl) lessonWrapEl.className = 'lesson-wrap';
  playWrap.innerHTML = `
    <div class="playground-topbar">
      <div class="pg-title">
        <div class="dot dot-g"></div>
        ⚡ Python Playground
      </div>
      <div class="pg-filename">playground.py</div>
      <div class="pg-actions">
        <button class="pg-btn-run" onclick="runPlaygroundCode()">▶ Run Code</button>
        <button class="pg-btn-home" onclick="closePlayground()">← Back</button>
      </div>
    </div>
    <div class="playground-body">
      <div class="pg-editor">
        <div class="pg-editor-header">editor — playground.py</div>
        <div class="pg-editor-area">
          <div class="line-numbers" id="pgLineNumbers"></div>
          <textarea
            id="pgEditor"
            spellcheck="false"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            oninput="updatePgLineNumbers()"
            onkeydown="handleTab(event)"
          >${PLAYGROUND_STARTER.trim()}</textarea>
        </div>
      </div>
      <div class="pg-output">
        <div class="pg-output-header">
          <span>output</span>
          <span class="output-status ok" id="pgStatus">READY</span>
        </div>
        <div class="pg-output-body" id="pgOutputBody">
          <div class="output-line prompt">// Click ▶ Run Code to execute</div>
        </div>
      </div>
    </div>
  `;

  updatePgLineNumbers();
  currentView = 'playground';
}

function closePlayground() {
  const wrap = document.getElementById('playgroundWrap');
  if (wrap) wrap.className = 'playground-wrap';
  if (currentModule !== null) {
    currentView = 'lesson';
    const lessonWrap = document.getElementById('lessonWrap');
    if (lessonWrap) lessonWrap.className = 'lesson-wrap active';
  } else {
    currentView = 'home';
    const homeContentEl = document.getElementById('homeContent');
    if (homeContentEl) homeContentEl.style.display = '';
  }
}

function updatePgLineNumbers() {
  const editor = document.getElementById('pgEditor');
  const container = document.getElementById('pgLineNumbers');
  if (!editor || !container) return;
  container.innerHTML = editor.value.split('\n').map((_, i) =>
    `<span class="line-num">${i + 1}</span>`
  ).join('');
}

async function runPlaygroundCode() {
  const editor = document.getElementById('pgEditor');
  const outputBody = document.getElementById('pgOutputBody');
  const pgStatus = document.getElementById('pgStatus');
  if (!editor) return;

  pgStatus.textContent = 'RUNNING';
  pgStatus.className = 'output-status run';
  outputBody.innerHTML = '<div class="output-line info">// Executing...</div>';

  const result = await pyRuntime.execute(editor.value, (status) => {
    outputBody.innerHTML = `<div class="output-line info">// ${escapeHtml(status)}</div>`;
  });

  if (result.success) {
    pgStatus.textContent = 'SUCCESS';
    pgStatus.className = 'output-status ok';
    outputBody.innerHTML = result.output.length === 0
      ? '<div class="output-line info">// Program ran with no output</div>'
      : result.output.map(l => `<div class="output-line stdout">${escapeHtml(String(l))}</div>`).join('');
  } else {
    pgStatus.textContent = 'ERROR';
    pgStatus.className = 'output-status err';
    outputBody.innerHTML = `<div class="output-line stderr">⚠ ${escapeHtml(result.error)}</div>`;
  }
}

// ============================================================
// NAVIGATION
// ============================================================
function goHome() {
  // Hide lesson and playground
  const lessonWrap = document.getElementById('lessonWrap');
  const playWrap = document.getElementById('playgroundWrap');
  if (lessonWrap) lessonWrap.className = 'lesson-wrap';
  if (playWrap) playWrap.className = 'playground-wrap';
  sidebarOpen = false;
  currentModule = null;
  currentView = 'home';
  renderHome();
}

// ============================================================
// SYNTAX HIGHLIGHT STYLES (injected)
// ============================================================
function injectHighlightStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .hl-kw  { color: #ff79c6; font-weight: 600; }
    .hl-bi  { color: #8be9fd; }
    .hl-str { color: #f1fa8c; }
    .hl-cmt { color: #6272a4; font-style: italic; }
    .hl-num { color: #bd93f9; }
    .hl-dec { color: #50fa7b; }

    /* Editor textarea styles */
    #lessonEditor, #pgEditor {
      color: #cdd6f4;
      padding-left: 60px !important;
    }

    /* Scrollbar for textareas */
    #lessonEditor::-webkit-scrollbar,
    #pgEditor::-webkit-scrollbar { width: 4px; }
    #lessonEditor::-webkit-scrollbar-thumb,
    #pgEditor::-webkit-scrollbar-thumb { background: #3d4f61; }

    /* Hover card animation stagger */
    .module-card:nth-child(1) { animation-delay: 0.05s; }
    .module-card:nth-child(2) { animation-delay: 0.10s; }
    .module-card:nth-child(3) { animation-delay: 0.15s; }
    .module-card:nth-child(4) { animation-delay: 0.20s; }
    .module-card:nth-child(5) { animation-delay: 0.25s; }
    .module-card:nth-child(6) { animation-delay: 0.30s; }
    .module-card:nth-child(7) { animation-delay: 0.35s; }
    .module-card:nth-child(8) { animation-delay: 0.40s; }
    .module-card:nth-child(9) { animation-delay: 0.45s; }
    .module-card:nth-child(10) { animation-delay: 0.50s; }

    @keyframes cardIn {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .module-card {
      animation: cardIn 0.5s var(--ease-out) both;
    }

    /* Sidebar hover glow */
    .sidebar-item:hover .sidebar-item-icon {
      background: rgba(255,255,255,0.08);
    }
  `;
  document.head.appendChild(style);
}

// ============================================================
// BOOT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  injectHighlightStyles();
  renderHome();
});
