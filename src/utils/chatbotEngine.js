// Intelligent built-in CodeQuest AI coding tutor engine
// Covers Java, OOP, Python, Data Structures, Debugging, Quizzes, and Code-Play-Learn guidance.

const QUIZZES = {
  loops: [
    {
      question: "What will this Java loop print?\n```java\nfor (int i = 1; i <= 3; i++) {\n    System.out.print(i + \" \");\n}\n```",
      options: ["1 2 3", "0 1 2", "1 2", "Infinite loop"],
      answerIndex: 0,
      explanation: "`i` starts at `1`, continues while `i <= 3`, and increments by `1` each iteration, so it prints `1 2 3`."
    },
    {
      question: "Which loop is guaranteed to execute its body **at least once** even if the condition is `false`?",
      options: ["for loop", "while loop", "do-while loop", "enhanced for-each loop"],
      answerIndex: 2,
      explanation: "A `do-while` loop checks its condition at the **end** of each iteration, so the body always runs at least once."
    },
    {
      question: "What does the `continue` keyword do inside a loop?",
      options: [
        "Exits the entire loop immediately",
        "Skips the rest of the current iteration and jumps to the next one",
        "Restarts the program from main()",
        "Pauses the loop for 1 second"
      ],
      answerIndex: 1,
      explanation: "`continue` skips the remaining statements in the current iteration and moves to the next iteration (unlike `break`, which exits the loop)."
    }
  ],
  oop: [
    {
      question: "Which OOP concept hides internal object fields using `private` and exposes them via `public` getters/setters?",
      options: ["Inheritance", "Polymorphism", "Encapsulation", "Overloading"],
      answerIndex: 2,
      explanation: "**Encapsulation** bundles data and methods together and protects fields using access modifiers like `private`."
    },
    {
      question: "Which keyword is used in Java when a subclass inherits from a superclass?",
      options: ["implements", "inherits", "extends", "super"],
      answerIndex: 2,
      explanation: "In Java, classes inherit from a parent class using `extends` (whereas `implements` is used for interfaces)."
    },
    {
      question: "What is **method overriding**?",
      options: [
        "Defining two methods with the same name and different parameters in the same class",
        "A subclass providing a specific implementation of a method already defined in its parent class",
        "Calling a private method from another class",
        "Creating multiple constructors in one class"
      ],
      answerIndex: 1,
      explanation: "Method overriding (runtime polymorphism) occurs when a subclass redefines a parent class method with the same signature."
    }
  ],
  arrays: [
    {
      question: "In Java, what is the index of the **last** element in an array `int[] arr = new int[5];`?",
      options: ["5", "4", "0", "-1"],
      answerIndex: 1,
      explanation: "Java arrays are 0-indexed, so an array of length `5` has valid indices `0, 1, 2, 3, 4`."
    },
    {
      question: "What exception is thrown when you access `arr[arr.length]` in Java?",
      options: [
        "NullPointerException",
        "ArrayIndexOutOfBoundsException",
        "ArithmeticException",
        "ClassCastException"
      ],
      answerIndex: 1,
      explanation: "Valid indices stop at `arr.length - 1`. Accessing `arr[arr.length]` triggers `ArrayIndexOutOfBoundsException`."
    },
    {
      question: "Which property gives the number of elements in a Java array `nums`?",
      options: ["nums.size()", "nums.length()", "nums.length", "nums.count"],
      answerIndex: 2,
      explanation: "Arrays use the field `nums.length` (no parentheses), while `String` uses `.length()` and `ArrayList` uses `.size()`."
    }
  ],
  python: [
    {
      question: "What is the output of `print(len([10, 20, 30]))` in Python?",
      options: ["2", "3", "30", "Error"],
      answerIndex: 1,
      explanation: "`len()` returns the number of items in the list, which is `3`."
    },
    {
      question: "Which Python data structure stores key-value pairs?",
      options: ["list", "tuple", "dict", "set"],
      answerIndex: 2,
      explanation: "A Python `dict` (dictionary) stores `key: value` pairs, e.g. `{\"name\": \"Alex\"}`."
    },
    {
      question: "How do you define a function in Python?",
      options: ["function myFunc():", "def myFunc():", "void myFunc() {}", "fn myFunc():"],
      answerIndex: 1,
      explanation: "Python functions are declared using the `def` keyword followed by the function name and parentheses."
    }
  ]
};

const TOPICS = [
  {
    id: "recursion",
    keywords: ["recursion", "recursive", "base case", "factorial", "fibonacci", "call stack"],
    title: "Recursion in Java",
    summary:
      "**Recursion** is when a method calls itself to solve smaller subproblems until it reaches a **base case** (stopping condition). Without a base case, it causes a `StackOverflowError`.",
    code: `public class RecursionDemo {
    static int factorial(int n) {
        if (n <= 1) return 1;        // Base case: stops recursion
        return n * factorial(n - 1); // Recursive step
    }

    public static void main(String[] args) {
        System.out.println(factorial(5)); // Output: 120
    }
}`,
    simpler:
      "Think of Russian nesting dolls: you open each doll (recursive call) until you hit the smallest solid doll inside (base case), then put everything back together on the way out.",
    tips: [
      "Always write the **base case** first.",
      "Make sure every recursive call moves closer to the base case (e.g. `n - 1`).",
      "Each call adds a frame to the call stack, so deep recursion uses `O(n)` stack memory."
    ],
    links: [{ label: "Java Loops & Practice", to: "/Java/Loops/for-loop" }]
  },
  {
    id: "oop",
    keywords: ["oop", "oops", "object oriented", "4 pillars", "four pillars", "classes and objects", "class and object"],
    title: "Object-Oriented Programming (OOP)",
    summary:
      "OOP organizes code into **classes** (blueprints) and **objects** (instances). Java OOP rests on 4 core pillars:\n- **Encapsulation**: Hiding internal data with `private` fields + getters/setters.\n- **Inheritance**: Reusing code across parent/child classes via `extends`.\n- **Polymorphism**: One interface/method behaving differently (overloading & overriding).\n- **Abstraction**: Exposing only essential behavior via `abstract` classes or `interface`s.",
    code: `class Animal {
    private String name; // Encapsulation

    Animal(String name) {
        this.name = name;
    }

    public void speak() {
        System.out.println(name + " makes a sound");
    }
}

class Dog extends Animal { // Inheritance
    Dog(String name) {
        super(name);
    }

    @Override
    public void speak() { // Polymorphism
        System.out.println("Woof!");
    }
}`,
    simpler:
      "A **class** is like a blueprint for a car; an **object** is an actual car built from that blueprint. OOP keeps large programs modular and reusable.",
    tips: [
      "Ask me specifically about **encapsulation**, **inheritance**, **polymorphism**, **constructors**, or **abstraction** for deep dives.",
      "Try `\"OOP quiz\"` to test yourself!"
    ],
    links: [
      { label: "Classes & Objects Game", to: "/Java/OOPS/ClassesAndObjects" },
      { label: "Encapsulation Game", to: "/Java/OOPS/encapsulation" },
      { label: "Inheritance Game", to: "/Java/OOPS/inheritance" }
    ]
  },
  {
    id: "encapsulation",
    keywords: ["encapsulation", "getter", "setter", "private", "access modifier"],
    title: "Encapsulation in Java",
    summary:
      "**Encapsulation** protects an object's state by marking fields `private` and controlling access through `public` getter and setter methods where you can add validation.",
    code: `public class BankAccount {
    private double balance; // Cannot be modified directly from outside

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }
}`,
    simpler:
      "Encapsulation is like an ATM: you can't reach inside and grab cash directly — you have to go through the verified buttons (methods) that enforce rules.",
    tips: [
      "Keep fields `private` by default.",
      "Validate inputs inside setter/mutator methods so invalid data never enters your object."
    ],
    links: [{ label: "Play Encapsulation Game", to: "/Java/OOPS/encapsulation" }]
  },
  {
    id: "inheritance",
    keywords: ["inheritance", "extends", "super", "multilevel", "hierarchical", "hybrid", "subclass", "superclass"],
    title: "Inheritance in Java",
    summary:
      "**Inheritance** lets a child class (`subclass`) acquire fields and methods from a parent class (`superclass`) using `extends`.\n- **Single**: `B extends A`\n- **Multilevel**: `C extends B extends A`\n- **Hierarchical**: `B extends A` and `C extends A`\n- **Multiple / Hybrid**: Java classes don't support multiple class inheritance, so use `interface`s (`implements`).",
    code: `class Vehicle {
    void start() {
        System.out.println("Engine started");
    }
}

class Car extends Vehicle {
    void honk() {
        System.out.println("Beep beep!");
    }
}`,
    simpler:
      "Inheritance lets a child class reuse everything from a parent class and add or customize its own features without rewriting code.",
    tips: [
      "Use `super(...)` as the first line of a subclass constructor to call the parent constructor.",
      "Prefer interfaces (`implements`) when a class needs multiple capabilities."
    ],
    links: [
      { label: "Inheritance Game", to: "/Java/OOPS/inheritance" },
      { label: "Multilevel Inheritance", to: "/Java/OOPS/MultilevelInheritance" },
      { label: "Hierarchical Inheritance", to: "/Java/OOPS/HierarchicalInheritanceGame" }
    ]
  },
  {
    id: "polymorphism",
    keywords: ["polymorphism", "overloading", "overriding", "override", "overload", "interface", "abstract"],
    title: "Polymorphism & Abstraction in Java",
    summary:
      "**Polymorphism** means \"many forms\":\n1. **Compile-time (Method Overloading)**: Same method name, different parameter list in the same class.\n2. **Runtime (Method Overriding)**: Subclass provides its own version of a parent method using `@Override`.",
    code: `class Calculator {
    // Method Overloading
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}

interface Shape {
    double area();
}

class Circle implements Shape {
    double r;
    Circle(double r) { this.r = r; }
    @Override
    public double area() { return Math.PI * r * r; }
}`,
    simpler:
      "One button name (`play()`) does different things depending on whether you press it on a Video, Song, or Game object.",
    tips: [
      "Always annotate overridden methods with `@Override` so the compiler catches typos.",
      "Use `abstract` classes for shared state + partial implementation, and `interface`s for contracts."
    ],
    links: [{ label: "Java OOP Track", to: "/Java" }]
  },
  {
    id: "constructors",
    keywords: ["constructor", "constructors", "this(", "default constructor", "parameterized"],
    title: "Constructors in Java",
    summary:
      "A **constructor** is a special block called automatically when you create an object with `new`. It has the **exact same name as the class** and **no return type** (not even `void`).",
    code: `public class Student {
    String name;
    int score;

    // Parameterized constructor
    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }
}`,
    simpler:
      "A constructor sets up an object's starting values the moment you create it with `new`.",
    tips: [
      "If you write a parameterized constructor, Java stops generating the empty default constructor unless you explicitly define it.",
      "Use `this.field = field` when parameter names match field names."
    ],
    links: [{ label: "Constructors Game", to: "/Java/OOPS/Constructors" }]
  },
  {
    id: "loops",
    keywords: ["loop", "loops", "for loop", "while loop", "do-while", "for-each", "iteration"],
    title: "Loops in Java",
    summary:
      "Java has four main loop styles:\n- `for`: Best when you know the exact number of iterations.\n- `while`: Best when repeating until a condition changes.\n- `do-while`: Runs at least once, then checks the condition.\n- `for (Type item : collection)`: Enhanced for-each loop for arrays and collections.",
    code: `// 1. Standard for loop
for (int i = 0; i < 5; i++) {
    System.out.println("Step " + i);
}

// 2. While loop
int count = 3;
while (count > 0) {
    System.out.println(count);
    count--;
}`,
    simpler:
      "A loop repeats a block of code automatically so you don't have to copy-paste the same lines 100 times.",
    tips: [
      "Always ensure your loop variable updates toward termination so you avoid an infinite loop.",
      "Try `\"Java loops quiz\"` to test your loop knowledge!"
    ],
    links: [
      { label: "For Loop Game", to: "/Java/Loops/for-loop" },
      { label: "While Loop Game", to: "/Java/Loops/while-loop" }
    ]
  },
  {
    id: "conditionals",
    keywords: ["if else", "if-else", "switch", "conditional", "conditionals", "ternary"],
    title: "Conditionals in Java (if-else & switch)",
    summary:
      "Conditionals control which code runs based on boolean expressions:\n- Use `if / else if / else` for ranges and complex boolean logic.\n- Use `switch` when matching one variable against fixed constant values.",
    code: `int score = 85;
if (score >= 90) {
    System.out.println("Grade A");
} else if (score >= 75) {
    System.out.println("Grade B");
} else {
    System.out.println("Keep practicing!");
}`,
    simpler:
      "Conditionals are forks in the road: *if* it's raining, take an umbrella; *else*, wear sunglasses.",
    tips: [
      "Don't forget `break;` inside traditional `switch` cases unless you want fall-through.",
      "Compare `String` values with `.equals()`, NOT `==`!"
    ],
    links: [
      { label: "If-Else Game", to: "/Java/Conditionals/if-else" },
      { label: "Switch Game", to: "/Java/Conditionals/switch" }
    ]
  },
  {
    id: "arrays",
    keywords: ["array", "arrays", "2d array", "matrix", "arraylist"],
    title: "Arrays & ArrayList in Java",
    summary:
      "A Java **array** (`int[]`) stores a fixed-size sequence of elements of the same type indexed from `0` to `length - 1`. If you need a **resizable** list, use `ArrayList<T>`.",
    code: `int[] nums = {10, 20, 30, 40};
for (int i = 0; i < nums.length; i++) {
    System.out.println(nums[i]);
}

// Resizable ArrayList
java.util.ArrayList<String> langs = new java.util.ArrayList<>();
langs.add("Java");
langs.add("Python");`,
    simpler:
      "An array is like a row of numbered lockers starting at `0`. `ArrayList` is like a magic locker row that can grow or shrink.",
    tips: [
      "Valid indices are `0` through `arr.length - 1`.",
      "Use `i < arr.length` (strictly `<`, not `<=`) to avoid `ArrayIndexOutOfBoundsException`."
    ],
    links: [
      { label: "Arrays Game", to: "/Java/Arrays/array" },
      { label: "ArrayList Collection Game", to: "/Java/Collections/ArrayGame" }
    ]
  },
  {
    id: "collections",
    keywords: ["hashmap", "hashset", "collections", "collection", "map", "dictionary", "key value"],
    title: "Java Collections (HashMap & ArrayList)",
    summary:
      "`HashMap<K, V>` stores key-value pairs with `O(1)` average lookup time, while `ArrayList<T>` stores ordered, resizable elements.",
    code: `import java.util.HashMap;

HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alice", 95);
scores.put("Bob", 88);

System.out.println(scores.getOrDefault("Alice", 0)); // 95`,
    simpler:
      "A `HashMap` is like a contact book: you look up a unique name (key) and instantly get their phone number (value).",
    tips: [
      "Use `getOrDefault(key, fallback)` to avoid `null` when a key might not exist.",
      "Keys in a `HashMap` are unique; putting an existing key overwrites its value."
    ],
    links: [
      { label: "HashMap Game", to: "/Java/Collections/HashMapGame" },
      { label: "ArrayList Game", to: "/Java/Collections/ArrayGame" }
    ]
  },
  {
    id: "exceptions",
    keywords: ["exception", "exceptions", "try catch", "try-catch", "finally", "throw", "throws"],
    title: "Exception Handling in Java",
    summary:
      "Java uses `try / catch / finally` to handle runtime errors gracefully without crashing your program.",
    code: `try {
    int result = 10 / 0;
    System.out.println(result);
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    System.out.println("Always runs for cleanup!");
}`,
    simpler:
      "`try` is attempting something risky, `catch` is your safety net if it fails, and `finally` runs no matter what.",
    tips: [
      "Catch specific exceptions (`NullPointerException`, `IOException`) before general `Exception`.",
      "Never leave a `catch` block completely empty — log or handle the error."
    ],
    links: [{ label: "Exception Handling Game", to: "/Java/Exception/exception" }]
  },
  {
    id: "variables",
    keywords: ["variable", "variables", "data type", "datatypes", "type casting", "casting", "primitive", "int", "double", "string"],
    title: "Variables, Data Types & Type Casting",
    summary:
      "Java is **statically typed** — every variable declares a type:\n- Primitives: `int`, `long`, `double`, `float`, `boolean`, `char`\n- Reference: `String`, arrays, objects\n- **Widening casting** (`int` → `double`) happens automatically; **narrowing casting** (`double` → `int`) requires `(int) val`.",
    code: `int level = 5;
double exact = level;        // Widening: 5.0
int truncated = (int) 9.87;  // Narrowing: 9
String hero = "CodeQuest";`,
    simpler:
      "A variable is a labeled box that holds a specific kind of value, like whole numbers (`int`), decimals (`double`), or text (`String`).",
    tips: [
      "Use `equals()` to compare `String` contents instead of `==`.",
      "Watch out for integer division: `5 / 2` evaluates to `2`, whereas `5.0 / 2` is `2.5`."
    ],
    links: [
      { label: "Variables Game", to: "/Java/Variables/variables" },
      { label: "Data Types Game", to: "/Java/Variables/data-types" },
      { label: "Type Casting Game", to: "/Java/Variables/type-casting" }
    ]
  },
  {
    id: "syntax",
    keywords: ["basic syntax", "hello world", "println", "print", "main method", "printing output", "file handling", "scanner"],
    title: "Java Basic Syntax & Printing Output",
    summary:
      "Every standalone Java program starts inside `public static void main(String[] args)`. Use `System.out.println(...)` to print with a newline, or `System.out.print(...)` without a newline.",
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, CodeQuest!");
    }
}`,
    simpler:
      "`class Main` is the container, `main(...)` is the front door where Java starts running, and `System.out.println` prints text to the screen.",
    tips: [
      "Every statement in Java ends with a semicolon `;`.",
      "Class names should match their `.java` filename."
    ],
    links: [
      { label: "Printing Output Game", to: "/Java/Beginner/printing-output" },
      { label: "Basic Syntax Game", to: "/Java/Beginner/basic-syntax" }
    ]
  },
  {
    id: "dsa",
    keywords: ["binary search", "sorting", "bubble sort", "merge sort", "quick sort", "linked list", "stack", "queue", "big o", "time complexity", "data structure", "data structures", "algorithm"],
    title: "Data Structures & Algorithms",
    summary:
      "Core DSA concepts every coder should master:\n- **Binary Search**: `O(log n)` search on a **sorted** array by halving the search range.\n- **Stack**: LIFO (`push`/`pop`) — used in undo history & recursion.\n- **Queue**: FIFO (`offer`/`poll`) — used in BFS & task scheduling.\n- **HashMap**: `O(1)` average key-value lookup.",
    code: `static int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
    simpler:
      "Binary search is like finding a word in a dictionary: open to the middle, decide left or right half, and repeat!",
    tips: [
      "Always use `left + (right - left) / 2` to prevent integer overflow.",
      "Binary search only works when the input array is sorted."
    ],
    links: [{ label: "Explore Java Collections", to: "/Java/Collections/HashMapGame" }]
  },
  {
    id: "python",
    keywords: ["python", "def ", "list comprehension", "tuple", "dict", "indentation"],
    title: "Python Basics",
    summary:
      "Python uses clean indentation (4 spaces) instead of curly braces `{}` and dynamic typing (no need to declare `int` or `String`).",
    code: `def greet_all(names):
    for name in names:
        print(f"Hello, {name}!")

greet_all(["Omkar", "Alex"])`,
    simpler:
      "Python reads almost like plain English — indentation defines which lines belong inside a loop or function.",
    tips: [
      "Keep indentation consistent (4 spaces).",
      "Try `\"Python quiz\"` to test your Python fundamentals!"
    ],
    links: [{ label: "Python Course", to: "/python" }]
  }
];

function detectErrorDiagnosis(text) {
  const lower = text.toLowerCase();

  if (lower.includes("nullpointerexception") || lower.includes("null pointer")) {
    return {
      reply: `### Debugging \`NullPointerException\` (NPE)\n\nA \`NullPointerException\` happens when your code calls a method or accesses a field on a reference whose value is \`null\`.\n\n**Common causes & fixes:**\n1. **Uninitialized object or array element**:\n\`\`\`java\nString name = null;\n// Bad: name.length() -> NullPointerException!\n\n// Fix: check for null first\nif (name != null) {\n    System.out.println(name.length());\n}\n\`\`\`\n2. **Comparing Strings safely**: Put the literal first!\n\`\`\`java\nif ("Java".equals(userInput)) { // Safe even if userInput is null\n    System.out.println("Match!");\n}\n\`\`\`\n3. **Constructor forgetting \`this.field = field\`** leaving the field \`null\`.\n\nPaste your code snippet if you want me to point out the exact line!`,
      links: [{ label: "Exception Handling Game", to: "/Java/Exception/exception" }]
    };
  }

  if (lower.includes("arrayindexoutofbounds") || lower.includes("indexoutofbounds") || lower.includes("out of bounds")) {
    return {
      reply: `### Debugging \`ArrayIndexOutOfBoundsException\`\n\nThis means you tried to access an index \`< 0\` or \`>= array.length\`.\n\n**Most common bug (\`<=\` instead of \`<\`):**\n\`\`\`java\nint[] arr = {10, 20, 30};\n// Bug: i <= arr.length accesses arr[3], which doesn't exist!\nfor (int i = 0; i < arr.length; i++) { // Fix: strictly <\n    System.out.println(arr[i]);\n}\n\`\`\`\nRemember: valid indices are always \`0\` to \`arr.length - 1\`.`,
      links: [{ label: "Arrays Game", to: "/Java/Arrays/array" }]
    };
  }

  if (lower.includes("stackoverflow")) {
    return {
      reply: `### Debugging \`StackOverflowError\`\n\nThis happens when a recursive method calls itself endlessly without reaching a base case.\n\n**Check two things:**\n1. Do you have a base case (\`if (n <= 0) return ...;\`)?\n2. Does every recursive call move **closer** to that base case (e.g., \`n - 1\`, not \`n\` or \`n + 1\`)?`,
      links: []
    };
  }

  if (lower.includes("arithmeticexception") || lower.includes("/ by zero") || lower.includes("divide by zero")) {
    return {
      reply: `### Debugging \`ArithmeticException: / by zero\`\n\nInteger division by \`0\` throws \`ArithmeticException\`. Guard your divisor before dividing:\n\`\`\`java\nif (divisor != 0) {\n    int result = total / divisor;\n} else {\n    System.out.println("Cannot divide by zero");\n}\n\`\`\``,
      links: [{ label: "Exception Handling Game", to: "/Java/Exception/exception" }]
    };
  }

  if (lower.includes("cannot find symbol")) {
    return {
      reply: `### Fixing \`cannot find symbol\`\n\nThe Java compiler doesn't recognize a variable, method, or class name:\n- Check **spelling and capitalization** (Java is case-sensitive: \`String\` != \`string\`).\n- Make sure the variable is **declared in scope** (not inside another \`if\` or \`for\` block).\n- Check you **imported** the class (e.g. \`import java.util.Scanner;\`).`,
      links: [{ label: "Basic Syntax Game", to: "/Java/Beginner/basic-syntax" }]
    };
  }

  if (lower.includes("incompatible types")) {
    return {
      reply: `### Fixing \`incompatible types\`\n\nYou're assigning a value of one type into a variable of another incompatible type (e.g., \`double\` into \`int\`, or \`String\` into \`int\`):\n\`\`\`java\nint x = (int) 3.9;               // Type cast double -> int\nint num = Integer.parseInt("42"); // Parse String -> int\n\`\`\``,
      links: [{ label: "Type Casting Game", to: "/Java/Variables/type-casting" }]
    };
  }

  if (lower.includes("indentationerror") || lower.includes("syntaxerror")) {
    return {
      reply: `### Fixing Python Syntax / Indentation Errors\n\n- Make sure \`def\`, \`if\`, \`else\`, \`for\`, and \`while\` lines end with a **colon \`:\`**.\n- Use consistent **4 spaces** for indented blocks (don't mix tabs and spaces).\n- Check for unclosed parentheses \`(\`, brackets \`[\`, or quotes \`"\`.`,
      links: [{ label: "Python Course", to: "/python" }]
    };
  }

  // Inspect pasted code for common patterns
  const looksLikeCode = /[{};]|public\s+class|def\s+\w+|for\s*\(|while\s*\(/.test(text);
  if (looksLikeCode) {
    const findings = [];
    if (/for\s*\([^;]+;\s*\w+\s*<=\s*\w+\.length/.test(text)) {
      findings.push("- Possible **off-by-one bug**: `<= arr.length` will throw `ArrayIndexOutOfBoundsException`. Change `<=` to `<`.");
    }
    if (/if\s*\([^=!<>]*[^=!<>]=[^=]/.test(text)) {
      findings.push("- Possible **assignment inside `if`**: you wrote `=` instead of `==` (or `.equals()` for Strings).");
    }
    if (/==\s*"[^"]*"|"[^"]*"\s*==/.test(text)) {
      findings.push("- **String comparison with `==`**: in Java, `==` compares memory references. Use `.equals(...)` instead.");
    }
    if (/;\s*\n?\s*\{/.test(text) && /(if|for|while)\s*\([^)]*\)\s*;/.test(text)) {
      findings.push("- **Stray semicolon** after `if(...)` / `for(...)` / `while(...)` ends the statement early!");
    }
    if (findings.length > 0) {
      return {
        reply: `### Quick Code Review\n\nHere is what I spotted in your snippet:\n${findings.join("\n")}\n\nTell me what output you expected vs. what you got if you'd like a deeper fix!`,
        links: []
      };
    }
    return {
      reply: `### Code Received!\n\nI see your code snippet. Tell me:\n1. What error message or unexpected output are you getting?\n2. What is the code supposed to do?\n\nWith that, I can walk through it line by line and fix it.`,
      links: []
    };
  }

  return null;
}

function formatQuizQuestion(topicKey, index, prefix = "") {
  const questions = QUIZZES[topicKey];
  const q = questions[index];
  const labels = ["A", "B", "C", "D"];
  const optionsText = q.options.map((opt, i) => `- **${labels[i]}.** ${opt}`).join("\n");
  return `${prefix}**Question ${index + 1} of ${questions.length}** (${topicKey.toUpperCase()} Quiz):\n\n${q.question}\n\n${optionsText}\n\nReply with **A**, **B**, **C**, or **D**!`;
}

function parseQuizChoice(input, options) {
  const trimmed = input.trim().toLowerCase();
  const letterMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
  const cleaned = trimmed.replace(/^option\s+/, "").replace(/[.)]$/, "");
  if (cleaned in letterMap && letterMap[cleaned] < options.length) {
    return letterMap[cleaned];
  }
  const idx = options.findIndex((o) => o.toLowerCase() === trimmed);
  return idx >= 0 ? idx : null;
}

function findTopic(text) {
  const lower = text.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (lower.includes(kw)) {
        score += kw.length; // prefer more specific keyword matches
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return best;
}

export function generateBotReply({ message, history = [], userContext = {}, quizState = null }) {
  const text = (message || "").trim();
  const lower = text.toLowerCase();
  const username = userContext.username || "Coder";
  const points = typeof userContext.points === "number" ? userContext.points : null;
  const totalPoints = 170;

  if (!text) {
    return {
      reply: "Type any coding question, paste an error message, or ask for a Java/Python quiz!",
      quizState,
      links: []
    };
  }

  // 1. Handle active quiz answer if waiting
  if (quizState && quizState.waitingForAnswer) {
    if (/^(stop|quit|exit|cancel|skip quiz)/.test(lower)) {
      return {
        reply: "Quiz ended! Ask me any coding question whenever you're ready.",
        quizState: null,
        links: []
      };
    }

    const questions = QUIZZES[quizState.topic];
    const currentQ = questions[quizState.index];
    const choice = parseQuizChoice(text, currentQ.options);

    if (choice !== null) {
      const isCorrect = choice === currentQ.answerIndex;
      const newScore = quizState.score + (isCorrect ? 1 : 0);
      const labels = ["A", "B", "C", "D"];
      const verdict = isCorrect
        ? `**Correct!** (${labels[currentQ.answerIndex]})\n\n${currentQ.explanation}`
        : `**Not quite.** The right answer is **${labels[currentQ.answerIndex]}. ${currentQ.options[currentQ.answerIndex]}**.\n\n${currentQ.explanation}`;

      const nextIndex = quizState.index + 1;
      if (nextIndex < questions.length) {
        return {
          reply: formatQuizQuestion(quizState.topic, nextIndex, `${verdict}\n\n---\n\n`),
          quizState: {
            topic: quizState.topic,
            index: nextIndex,
            score: newScore,
            waitingForAnswer: true
          },
          links: []
        };
      }

      return {
        reply: `${verdict}\n\n---\n\n**Quiz Complete!** You scored **${newScore} / ${questions.length}**.\nWant to try another quiz (\`OOP quiz\`, \`Arrays quiz\`, \`Python quiz\`) or review a topic?`,
        quizState: null,
        links: [{ label: "Practice in Learn Hub", to: "/learn" }]
      };
    }
  }

  // 2. Quiz triggers
  if (/\bquiz\b|\btest me\b|\bpractice question/.test(lower)) {
    let topicKey = "loops";
    if (/\boops?\b|\bclass\b|\binherit/.test(lower)) topicKey = "oop";
    else if (/\barrays?\b/.test(lower)) topicKey = "arrays";
    else if (/\bpython\b/.test(lower)) topicKey = "python";

    return {
      reply: formatQuizQuestion(topicKey, 0, `Great! Let's start a quick **${topicKey.toUpperCase()}** quiz.\n\n`),
      quizState: { topic: topicKey, index: 0, score: 0, waitingForAnswer: true },
      links: []
    };
  }

  // 3. Greetings & small talk
  if (/^(hi|hello|hey|yo|hola|namaste|good\s*(morning|afternoon|evening))\b[!. ]*$/i.test(lower)) {
    return {
      reply: `Hey ${username}! I'm your **CodeQuest AI Assistant**. Ask me to:\n- Explain Java or Python concepts (e.g. *recursion*, *OOP*, *HashMap*)\n- Debug errors or review code snippets\n- Run a quick coding quiz (e.g. *Java loops quiz*)\n- Check your course & certificate progress`,
      quizState: null,
      links: [{ label: "Browse Courses", to: "/learn" }]
    };
  }

  if (/^(thanks|thank you|thx|ty|awesome|nice|cool|great)[!. ]*$/i.test(lower)) {
    return {
      reply: `You're welcome, ${username}! Let me know if you want another example, a quick quiz, or help with your next lesson.`,
      quizState: null,
      links: []
    };
  }

  if (/who are you|what can you do|help me$/.test(lower)) {
    return {
      reply: `I'm **CodeQuest AI**, built into Code-Play-Learn to help you master Java, OOP, Python, and debugging.\n\nTry asking:\n- *"Explain recursion in Java"*\n- *"Debug a NullPointerException"*\n- *"What is encapsulation?"*\n- *"Java loops quiz"*`,
      quizState: null,
      links: [
        { label: "Java Course", to: "/Java" },
        { label: "Python Course", to: "/python" }
      ]
    };
  }

  // 4. Platform progress / certification questions
  if (/certificat|certgen|points|progress|how many points|score/.test(lower)) {
    const pct = points !== null ? Math.round((points / totalPoints) * 100) : null;
    const needed = points !== null ? Math.max(0, Math.ceil(totalPoints * 0.8) - points) : null;
    const progressLine =
      points !== null
        ? `You currently have **${points} / ${totalPoints} points (${pct}%)**${needed === 0 ? " — you've unlocked your certificate!" : ` — you need **${needed} more points** to reach 80%.`}`
        : `Complete interactive Java games to earn up to **${totalPoints} points**.`;

    return {
      reply: `### CodeQuest Progress & Certification\n\n${progressLine}\n\nYou unlock your official **CodeQuest Certificate** once you complete **80% (136 / 170 points)** of the Java track.`,
      quizState: null,
      links: [
        { label: "Java Course", to: "/Java" },
        { label: "Certification Page", to: "/CertGen" }
      ]
    };
  }

  // 5. Error & pasted code diagnosis
  const debugResult = detectErrorDiagnosis(text);
  if (debugResult) {
    return {
      reply: debugResult.reply,
      quizState: null,
      links: debugResult.links
    };
  }

  // 6. Follow-up handling using recent conversation history
  const isFollowUp = /^(simpler|explain simpler|eli5|example|give an example|show code|more|another example)\b/i.test(lower);
  if (isFollowUp && history.length > 0) {
    const lastTopicMsg = [...history].reverse().find((m) => m.topicId);
    if (lastTopicMsg) {
      const prevTopic = TOPICS.find((t) => t.id === lastTopicMsg.topicId);
      if (prevTopic) {
        if (lower.includes("simpler") || lower.includes("eli5")) {
          return {
            reply: `### ${prevTopic.title} (Simple Analogy)\n\n${prevTopic.simpler}\n\n**Key takeaway:** ${prevTopic.tips[0]}`,
            quizState: null,
            topicId: prevTopic.id,
            links: prevTopic.links
          };
        }
        return {
          reply: `### ${prevTopic.title} — Code Example\n\n\`\`\`java\n${prevTopic.code}\n\`\`\`\n\n${prevTopic.tips.map((t) => `- ${t}`).join("\n")}`,
          quizState: null,
          topicId: prevTopic.id,
          links: prevTopic.links
        };
      }
    }
  }

  // 7. Topic lookup
  const matchedTopic = findTopic(text);
  if (matchedTopic) {
    const lang = matchedTopic.id === "python" ? "python" : "java";
    const tipsBlock = matchedTopic.tips.map((t) => `- ${t}`).join("\n");
    return {
      reply: `### ${matchedTopic.title}\n\n${matchedTopic.summary}\n\n\`\`\`${lang}\n${matchedTopic.code}\n\`\`\`\n\n**Tips:**\n${tipsBlock}`,
      quizState: null,
      topicId: matchedTopic.id,
      links: matchedTopic.links
    };
  }

  // 8. Helpful fallback
  return {
    reply: `I want to make sure I give you an accurate answer on **"${text}"**.\n\nRight now I specialize in:\n- **Java**: syntax, variables, loops, arrays, \`ArrayList\`, \`HashMap\`, exceptions, OOP, recursion\n- **Python**: basics, lists, dicts, functions\n- **Debugging**: paste your code or error message (like \`NullPointerException\`)\n- **Quizzes**: try \`Java loops quiz\`, \`OOP quiz\`, \`Arrays quiz\`, or \`Python quiz\`\n\nTry asking one of those or paste your code snippet!`,
    quizState: null,
    links: [{ label: "Open Learn Hub", to: "/learn" }]
  };
}
