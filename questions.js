const bank = [
  {
    "u": 1,
    "k": "quiz",
    "t": "How is text represented?",
    "opts": [
      "Numeric character codes in binary",
      "Pixels",
      "Routers",
      "Audio waves"
    ],
    "ans": "Numeric character codes in binary",
    "e": "Encoding maps characters to numbers."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Why Unicode?",
    "opts": [
      "Represent many languages and symbols",
      "Compress files",
      "Route packets",
      "Increase resolution"
    ],
    "ans": "Represent many languages and symbols",
    "e": "ASCII has 128 codes; Unicode covers many scripts."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Why do A and a differ?",
    "opts": [
      "Different character codes",
      "Different file formats",
      "Random codes",
      "Different routers"
    ],
    "ans": "Different character codes",
    "e": "Case matters."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Bits per strictly black-and-white pixel?",
    "opts": [
      "1",
      "2",
      "8",
      "24"
    ],
    "ans": "1",
    "e": "Two possible values."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Doubling both image dimensions changes raw storage by:",
    "opts": [
      "4 times",
      "2 times",
      "8 times",
      "No change"
    ],
    "ans": "4 times",
    "e": "Width times height."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "RGB stands for:",
    "opts": [
      "Red Green Blue",
      "Red Gray Black",
      "Random Green Blue",
      "Resolution Graphics Binary"
    ],
    "ans": "Red Green Blue",
    "e": "Three color channels."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Higher color depth allows:",
    "opts": [
      "More possible colors",
      "Fewer pixels",
      "Always smaller files",
      "Fewer colors"
    ],
    "ans": "More possible colors",
    "e": "More bits per pixel."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Width and height information is:",
    "opts": [
      "Metadata",
      "Copyright",
      "Source code",
      "DNS"
    ],
    "ans": "Metadata",
    "e": "It describes the image."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Lossless compression allows:",
    "opts": [
      "Exact reconstruction",
      "Permanent detail removal",
      "Always 50% savings",
      "Only image compression"
    ],
    "ans": "Exact reconstruction",
    "e": "No original information is lost."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Best candidate for lossy compression?",
    "opts": [
      "Social media photo",
      "Source code",
      "Bank records",
      "Exact measurements"
    ],
    "ans": "Social media photo",
    "e": "Small visual changes may be acceptable."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Can lossless compression increase size?",
    "opts": [
      "Yes, due to overhead",
      "Never",
      "Only for photos",
      "Only offline"
    ],
    "ans": "Yes, due to overhead",
    "e": "Compression is not guaranteed to save space."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Unknown photo license: what should you do?",
    "opts": [
      "Check rights and obtain permission if needed",
      "Use freely",
      "Remove author name",
      "Claim ownership"
    ],
    "ans": "Check rights and obtain permission if needed",
    "e": "Public availability is not permission."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "CC BY requires:",
    "opts": [
      "Attribution and license compliance",
      "No commercial use",
      "No modification",
      "No reuse"
    ],
    "ans": "Attribution and license compliance",
    "e": "CC BY permits reuse under conditions."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Fitness app collects location: main dilemma?",
    "opts": [
      "Personalization versus privacy",
      "RGB versus ASCII",
      "TCP versus DNS",
      "Resolution versus color"
    ],
    "ans": "Personalization versus privacy",
    "e": "Benefits must be weighed against privacy."
  },
  {
    "u": 1,
    "k": "quiz",
    "t": "Best privacy safeguard?",
    "opts": [
      "Collect only necessary data",
      "Collect everything",
      "Retain forever",
      "Share without permission"
    ],
    "ans": "Collect only necessary data",
    "e": "Data minimization reduces risk."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Internet versus Web?",
    "opts": [
      "Web is a service using the Internet",
      "They are identical",
      "Internet is one website",
      "Web is a cable"
    ],
    "ans": "Web is a service using the Internet",
    "e": "Internet is a network of networks."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Protocol means:",
    "opts": [
      "Rules for communication",
      "A screen",
      "A variable",
      "A cable"
    ],
    "ans": "Rules for communication",
    "e": "Devices agree on communication rules."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Why IP addresses?",
    "opts": [
      "Identify network sources and destinations",
      "Compress files",
      "Increase storage",
      "Display images"
    ],
    "ans": "Identify network sources and destinations",
    "e": "Addresses support delivery."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Why IPv6?",
    "opts": [
      "Larger address space",
      "Replace JavaScript",
      "Remove routers",
      "Free websites"
    ],
    "ans": "Larger address space",
    "e": "IPv6 supports more addresses."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Router responsibility?",
    "opts": [
      "Forward packets between networks",
      "Create websites",
      "Store all content",
      "Encode text"
    ],
    "ans": "Forward packets between networks",
    "e": "Routers forward packets."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Redundancy means:",
    "opts": [
      "Alternative paths or components",
      "One route only",
      "More colors",
      "Fewer addresses"
    ],
    "ans": "Alternative paths or components",
    "e": "Alternative paths improve resilience."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Why divide data into packets?",
    "opts": [
      "Share network resources in manageable units",
      "Delete information",
      "Prevent delivery",
      "Create images"
    ],
    "ans": "Share network resources in manageable units",
    "e": "Packets can be transmitted independently."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Packets may:",
    "opts": [
      "Arrive out of order",
      "Never be lost",
      "Always use one route",
      "Always arrive together"
    ],
    "ans": "Arrive out of order",
    "e": "Routes and delays can differ."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Reliable ordered transport protocol?",
    "opts": [
      "TCP",
      "DNS",
      "HTML",
      "RGB"
    ],
    "ans": "TCP",
    "e": "TCP provides reliable ordered transport."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "DNS purpose?",
    "opts": [
      "Resolve domain names",
      "Display websites",
      "Compress photos",
      "Run functions"
    ],
    "ans": "Resolve domain names",
    "e": "DNS resolves names to records such as IP addresses."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "HTTP purpose?",
    "opts": [
      "Exchange web resources",
      "Assign character codes",
      "Compress audio",
      "Create IP addresses"
    ],
    "ans": "Exchange web resources",
    "e": "HTTP is a web application protocol."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "HTTPS provides:",
    "opts": [
      "Protected HTTP communication",
      "Guaranteed honest websites",
      "Free Internet",
      "Protection against every attack"
    ],
    "ans": "Protected HTTP communication",
    "e": "TLS protects communication."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "HTTP 404 means:",
    "opts": [
      "Resource not found",
      "Success",
      "No IP address",
      "Malware"
    ],
    "ans": "Resource not found",
    "e": "The requested resource was not found."
  },
  {
    "u": 2,
    "k": "quiz",
    "t": "Unequal access to Internet and devices is:",
    "opts": [
      "Digital divide",
      "Redundancy",
      "Compression",
      "Copyright"
    ],
    "ans": "Digital divide",
    "e": "Access differences affect opportunities."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "What is an app?",
    "opts": [
      "Software for user tasks",
      "An IP address",
      "A packet",
      "A binary digit"
    ],
    "ans": "Software for user tasks",
    "e": "Apps help users perform tasks."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Which is a UI element?",
    "opts": [
      "Button",
      "IP address",
      "Packet",
      "Return value"
    ],
    "ans": "Button",
    "e": "Users interact with buttons."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Design Mode purpose?",
    "opts": [
      "Arrange interface elements",
      "Compress code",
      "Route packets",
      "Calculate results"
    ],
    "ans": "Arrange interface elements",
    "e": "Design Mode creates the interface."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Code Mode activity?",
    "opts": [
      "Program button behavior",
      "Drag a label in Design Mode",
      "Choose a font in Design Mode",
      "Move a button in Design Mode"
    ],
    "ans": "Program button behavior",
    "e": "Code controls behavior."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Why unique element IDs?",
    "opts": [
      "Identify elements in code",
      "Increase speed",
      "Make buttons larger",
      "Remove variables"
    ],
    "ans": "Identify elements in code",
    "e": "IDs identify UI elements."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Calculator input?",
    "opts": [
      "Numbers entered by user",
      "Result label",
      "Background",
      "Title"
    ],
    "ans": "Numbers entered by user",
    "e": "Inputs are supplied by users."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Why programming languages?",
    "opts": [
      "Express precise executable instructions",
      "Understand all human speech",
      "Eliminate algorithms",
      "Create IP addresses"
    ],
    "ans": "Express precise executable instructions",
    "e": "Defined syntax and semantics matter."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Algorithm means:",
    "opts": [
      "Steps for solving a problem",
      "Random instructions",
      "A bug",
      "A button"
    ],
    "ans": "Steps for solving a problem",
    "e": "Algorithms describe procedures."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Example of an event?",
    "opts": [
      "Button click",
      "Function definition",
      "Comment",
      "Variable declaration"
    ],
    "ans": "Button click",
    "e": "Events trigger handlers."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "onEvent() does what?",
    "opts": [
      "Registers an event handler",
      "Deletes a button",
      "Runs forever",
      "Prints all elements"
    ],
    "ans": "Registers an event handler",
    "e": "Handler runs when the event occurs."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "setText(\"scoreLabel\", 100) does what?",
    "opts": [
      "Updates the label text",
      "Creates a variable",
      "Prints to console",
      "Deletes label"
    ],
    "ans": "Updates the label text",
    "e": "App Lab UI command."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Which contains a syntax error?",
    "opts": [
      "var score = ;",
      "var score = 10;",
      "console.log(score);",
      "score = score + 1;"
    ],
    "ans": "var score = ;",
    "e": "Missing expression."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Using addition instead of multiplication for total price is:",
    "opts": [
      "Logic error",
      "Syntax error",
      "Network error",
      "No error"
    ],
    "ans": "Logic error",
    "e": "Valid code, wrong behavior."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "Best debugging strategy?",
    "opts": [
      "Trace values and test parts",
      "Randomly delete code",
      "Always restart",
      "Never test"
    ],
    "ans": "Trace values and test parts",
    "e": "Systematic investigation helps."
  },
  {
    "u": 3,
    "k": "quiz",
    "t": "After testing positive numbers, test:",
    "opts": [
      "Zero, negative and invalid inputs",
      "Nothing",
      "Only the same input",
      "Only colors"
    ],
    "ans": "Zero, negative and invalid inputs",
    "e": "Test boundary cases."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Difference between = and ===?",
    "opts": [
      "Assignment versus strict equality",
      "Both assign",
      "Both compare",
      "Both define functions"
    ],
    "ans": "Assignment versus strict equality",
    "e": "Assignment changes a value."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Which is Boolean?",
    "opts": [
      "true",
      "\"true\"",
      "1",
      "\"false\""
    ],
    "ans": "true",
    "e": "Boolean is a distinct type."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Purpose of if?",
    "opts": [
      "Execute code when condition is true",
      "Create array",
      "Define function",
      "Repeat forever"
    ],
    "ans": "Execute code when condition is true",
    "e": "Conditional execution."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "A && B is true when:",
    "opts": [
      "Both are true",
      "Either is true",
      "Both false",
      "Different"
    ],
    "ans": "Both are true",
    "e": "Logical AND."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "If both if and else-if conditions are true:",
    "opts": [
      "Only first branch runs",
      "Both run",
      "Neither runs",
      "Only else runs"
    ],
    "ans": "Only first branch runs",
    "e": "First matching branch wins."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Function defined but not called:",
    "opts": [
      "Body does not execute",
      "Runs once",
      "Runs forever",
      "Syntax error"
    ],
    "ans": "Body does not execute",
    "e": "Definition is not invocation."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "In function f(x) and f(5), x is:",
    "opts": [
      "Parameter",
      "Argument",
      "Return value",
      "Array"
    ],
    "ans": "Parameter",
    "e": "5 is the argument."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "return does what?",
    "opts": [
      "Ends current call and returns a value if specified",
      "Stops entire program",
      "Restarts function",
      "Deletes globals"
    ],
    "ans": "Ends current call and returns a value if specified",
    "e": "Control returns to caller."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "How to provide a calculated value to caller?",
    "opts": [
      "return result;",
      "console.log(result);",
      "var result;",
      "A comment"
    ],
    "ans": "return result;",
    "e": "Logging is not returning."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Function without return yields:",
    "opts": [
      "undefined",
      "0",
      "false",
      "null"
    ],
    "ans": "undefined",
    "e": "Default return value."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "A var declared inside a function is directly accessible:",
    "opts": [
      "Inside that function",
      "Everywhere",
      "Only outside",
      "In every other function"
    ],
    "ans": "Inside that function",
    "e": "Function scope."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Can two functions have local variables with same name?",
    "opts": [
      "Yes",
      "No",
      "Only strings",
      "Only unused functions"
    ],
    "ans": "Yes",
    "e": "Separate scopes."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Call stack tracks:",
    "opts": [
      "Active function calls",
      "All images",
      "All arrays forever",
      "Compression"
    ],
    "ans": "Active function calls",
    "e": "Frames represent active calls."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Call stack principle?",
    "opts": [
      "Last in, first out",
      "First in, first out",
      "Random",
      "Alphabetical"
    ],
    "ans": "Last in, first out",
    "e": "Most recent call returns first."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Stack bottom to top: start, process, calculate. Which executes?",
    "opts": [
      "calculate",
      "start",
      "process",
      "All simultaneously"
    ],
    "ans": "calculate",
    "e": "Top active frame."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "While second() runs inside first():",
    "opts": [
      "first waits",
      "first is removed",
      "first restarts",
      "Both execute simultaneously"
    ],
    "ans": "first waits",
    "e": "Synchronous calls wait."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "In calculate(double(5)), which runs first?",
    "opts": [
      "double",
      "calculate",
      "Both",
      "Neither"
    ],
    "ans": "double",
    "e": "Arguments evaluated first."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Index of 35 in [15,25,35,45]?",
    "opts": [
      "2",
      "3",
      "1",
      "4"
    ],
    "ans": "2",
    "e": "Zero-based indexing."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Last index of an 8-element array?",
    "opts": [
      "7",
      "8",
      "9",
      "6"
    ],
    "ans": "7",
    "e": "Length minus one."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Can arrays contain mixed types?",
    "opts": [
      "Yes",
      "Only numbers",
      "Only strings",
      "Only booleans"
    ],
    "ans": "Yes",
    "e": "JavaScript arrays support mixed values."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Which accesses 30 in [10,20,30,40]?",
    "opts": [
      "numbers[2]",
      "numbers[3]",
      "numbers[30]",
      "numbers[1]"
    ],
    "ans": "numbers[2]",
    "e": "Index 2."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "After numbers[1] = 50 in [10,20,30]:",
    "opts": [
      "Second element changes, length stays 3",
      "New element added",
      "First changes",
      "Array replaced"
    ],
    "ans": "Second element changes, length stays 3",
    "e": "Assignment to existing index."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "var b = a; b[0] = 50; where a is an array:",
    "opts": [
      "Both refer to same array",
      "All arrays update",
      "Arrays copied",
      "Impossible"
    ],
    "ans": "Both refer to same array",
    "e": "Shared reference."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Passing array to function and changing arr[0]:",
    "opts": [
      "Original array element changes",
      "Always copied",
      "Length increases",
      "Original becomes undefined"
    ],
    "ans": "Original array element changes",
    "e": "Reference value is passed."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Reassigning parameter arr = [100,200]:",
    "opts": [
      "Does not reassign caller variable",
      "Replaces caller variable",
      "Deletes original",
      "Always throws"
    ],
    "ans": "Does not reassign caller variable",
    "e": "Local parameter changes reference."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Why check arr.length === 0?",
    "opts": [
      "Detect empty array",
      "Increase length",
      "Sort array",
      "Create array"
    ],
    "ans": "Detect empty array",
    "e": "Avoid accessing missing element."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Why smaller functions?",
    "opts": [
      "Reuse, test and maintain code",
      "Guarantee speed",
      "Eliminate bugs",
      "Remove variables"
    ],
    "ans": "Reuse, test and maintain code",
    "e": "Decomposition."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Event listener purpose?",
    "opts": [
      "Run code when event occurs",
      "Run continuously",
      "Create array",
      "Store calls"
    ],
    "ans": "Run code when event occurs",
    "e": "Event-driven programming."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Registering onEvent before a click:",
    "opts": [
      "Does not execute handler body",
      "Executes handler immediately",
      "Runs forever",
      "Deletes handler"
    ],
    "ans": "Does not execute handler body",
    "e": "Registration only."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Why does global index persist between clicks?",
    "opts": [
      "Declared outside handler",
      "All locals persist",
      "It is constant",
      "It is an array"
    ],
    "ans": "Declared outside handler",
    "e": "Shared state."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Condition for next valid array element?",
    "opts": [
      "index < colors.length - 1",
      "index === colors.length",
      "index > colors.length",
      "index === 0"
    ],
    "ans": "index < colors.length - 1",
    "e": "Last valid index is length minus one."
  },
  {
    "u": 4,
    "k": "quiz",
    "t": "Why call updateScreen from several handlers?",
    "opts": [
      "Avoid duplicate code",
      "Create elements automatically",
      "Prevent clicks",
      "Remove variables"
    ],
    "ans": "Avoid duplicate code",
    "e": "Reuse interface logic."
  },
  {
    "u": 1,
    "k": "output",
    "t": "Compress RED BLUE RED BLUE RED BLUE using @=RED and #=BLUE.",
    "code": "",
    "ans": "@ # @ # @ #",
    "e": "26 to 11 characters, excluding dictionary.",
    "opts": [
      "@ # @ # @ #",
      "@ # # @ @ #",
      "@ @ @ # # #",
      "@ # @ #"
    ]
  },
  {
    "u": 1,
    "k": "output",
    "t": "1200 KB reduced to 400 KB. How many KB saved?",
    "code": "",
    "ans": "800",
    "e": "About 66.67% saved.",
    "opts": [
      "800",
      "400",
      "1200",
      "600"
    ]
  },
  {
    "u": 1,
    "k": "build",
    "t": "School AI collects grades and study habits. Identify a benefit, risk, stakeholders and safeguard.",
    "code": "",
    "ans": "Personalized learning; privacy risk; limit data access",
    "e": "Personalization; privacy breach; students, parents, teachers; minimize data and restrict access.",
    "opts": [
      "Personalized learning; privacy risk; limit data access",
      "Faster routers; no privacy risk; collect everything",
      "Better colors; copyright risk; publish grades",
      "No benefits; no stakeholders; retain all data"
    ]
  },
  {
    "u": 2,
    "k": "output",
    "t": "Computer A: 192.168.1.10; D: 192.168.1.13. Choose destination IP for A sending to D.",
    "code": "",
    "ans": "192.168.1.13",
    "e": "Destination identifies D.",
    "opts": [
      "192.168.1.13",
      "192.168.1.10",
      "192.168.1.1",
      "192.168.1.12"
    ]
  },
  {
    "u": 2,
    "k": "output",
    "t": "Routes A-B-D-F and A-C-E-F exist. D fails. Choose remaining route.",
    "code": "",
    "ans": "A-C-E-F",
    "e": "Redundancy allows alternative routes.",
    "opts": [
      "A-C-E-F",
      "A-B-D-F",
      "A-C-D-F",
      "A-D-F"
    ]
  },
  {
    "u": 2,
    "k": "output",
    "t": "Packets arrive: 4 PROGRAMMING, 2 LEARNING, 5 LANGUAGE, 1 I AM, 3 A. Reconstruct.",
    "code": "",
    "ans": "I AM LEARNING A PROGRAMMING LANGUAGE",
    "e": "Order by sequence number.",
    "opts": [
      "I AM LEARNING A PROGRAMMING LANGUAGE",
      "I AM A LEARNING PROGRAMMING LANGUAGE",
      "PROGRAMMING LEARNING LANGUAGE I AM A",
      "I AM LEARNING PROGRAMMING A LANGUAGE"
    ]
  },
  {
    "u": 2,
    "k": "output",
    "t": "Order letters: A=response, B=display, C=DNS, D=request, E=enter URL.",
    "code": "",
    "ans": "ECDAB",
    "e": "Simplified web request sequence.",
    "opts": [
      "ECDAB",
      "EDCAB",
      "CEADB",
      "EACDB"
    ]
  },
  {
    "u": 2,
    "k": "build",
    "t": "School requires online homework but some students lack Internet. Explain dilemma and two solutions.",
    "code": "",
    "ans": "Digital divide; lend devices and offer offline work",
    "e": "Digital divide; lend devices, provide access, offline options or flexible deadlines.",
    "opts": [
      "Digital divide; lend devices and offer offline work",
      "Copyright; remove offline work",
      "Redundancy; require faster routers at home",
      "Compression; reduce image quality"
    ]
  },
  {
    "u": 3,
    "k": "build",
    "t": "Which design correctly identifies quiz app inputs, outputs and events?",
    "code": "",
    "ans": "Answer buttons as inputs; question, feedback and score labels as outputs; click events",
    "e": "Answer buttons answerA/answerB, questionLabel, feedbackLabel, scoreLabel, nextButton.",
    "opts": [
      "Answer buttons as inputs; question, feedback and score labels as outputs; click events",
      "Score as input; IP address as output; DNS event",
      "Question label as input; router as output",
      "Only a background image; no events"
    ]
  },
  {
    "u": 3,
    "k": "output",
    "t": "Robot starts A1 facing right. MOVE advances one cell. Reach C4. Choose the correct commands.",
    "code": "",
    "ans": "MOVE MOVE MOVE TURN_RIGHT MOVE MOVE",
    "e": "Three moves right, turn down, two moves.",
    "opts": [
      "MOVE MOVE MOVE TURN_RIGHT MOVE MOVE",
      "MOVE MOVE TURN_RIGHT MOVE MOVE MOVE",
      "TURN_RIGHT MOVE MOVE MOVE TURN_LEFT MOVE",
      "MOVE MOVE MOVE TURN_LEFT MOVE MOVE"
    ]
  },
  {
    "u": 3,
    "k": "output",
    "t": "Clicks: Add, Add, Subtract, Add, Reset, Add, Subtract. Predict final count.",
    "code": "var count = 0;\nonEvent(\"add\", \"click\", function(){ count = count + 2; });\nonEvent(\"subtract\", \"click\", function(){ count = count - 1; });\nonEvent(\"reset\", \"click\", function(){ count = 0; });",
    "ans": "1",
    "e": "2, 4, 3, 5, 0, 2, 1.",
    "opts": [
      "1",
      "2",
      "0",
      "5"
    ]
  },
  {
    "u": 3,
    "k": "debug",
    "t": "Fix the score update. Label ID is scoreLabel.",
    "code": "var score = 0;\nonEvent(\"addButton\", \"click\", function(){\n  score = 5;\n  setText(\"resultLabel\", score);\n});",
    "ans": "score = score + 5; setText(\"scoreLabel\", score);",
    "e": "Use score = score + 5; and setText(\"scoreLabel\", score);",
    "opts": [
      "score = score + 5; setText(\"scoreLabel\", score);",
      "score = 5; setText(\"scoreLabel\", score);",
      "score = score + 5; setText(\"resultLabel\", score);",
      "score = score - 5; setText(\"scoreLabel\", score);"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var points = 10;\nfunction update(points) { return points + 5; }\nconsole.log(update(points));\nconsole.log(points);\npoints = update(points);\nconsole.log(points);",
    "ans": "15\n10\n15",
    "e": "Parameter is local; assignment updates global.",
    "opts": [
      "15\n10\n15",
      "15\n15\n20",
      "10\n10\n15",
      "15\n10\n10"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "function calculate(x) {\n  if (x > 10) return x * 2;\n  if (x > 5) return x + 3;\n  return x - 1;\n}\nconsole.log(calculate(12));\nconsole.log(calculate(8));\nconsole.log(calculate(5));\nconsole.log(calculate(10));",
    "ans": "24\n11\n4\n13",
    "e": "First executed return ends the call.",
    "opts": [
      "24\n11\n4\n13",
      "24\n16\n8\n20",
      "24\n11\n8\n20",
      "12\n8\n5\n10"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "function add(a,b) { console.log(a+b); }\nfunction multiply(a,b) { return a*b; }\nvar x = add(3,4);\nvar y = multiply(3,4);\nconsole.log(x);\nconsole.log(y);\nconsole.log(x+y);",
    "ans": "7\nundefined\n12\nNaN",
    "e": "Logging does not return a value.",
    "opts": [
      "7\nundefined\n12\nNaN",
      "7\n7\n12\n19",
      "undefined\n12\nNaN",
      "7\n0\n12\n12"
    ]
  },
  {
    "u": 4,
    "k": "stack",
    "t": "Choose active user-defined functions from bottom to top when Processing is printed, separated by spaces.",
    "code": "function start(){\n console.log(\"Start\");\n prepare();\n console.log(\"Finish\");\n}\nfunction prepare(){\n console.log(\"Preparing\");\n process();\n console.log(\"Ready\");\n}\nfunction process(){ console.log(\"Processing\"); }\nstart();",
    "ans": "start prepare process",
    "e": "Return order: process, prepare, start. Output: Start, Preparing, Processing, Ready, Finish.",
    "opts": [
      "start prepare process",
      "process prepare start",
      "start process prepare",
      "prepare process"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "function increase(n){ return n+2; }\nfunction square(n){ return n*n; }\nfunction calculate(n){\n var a=increase(n);\n var b=square(a);\n return a+b;\n}\nconsole.log(calculate(3));\nconsole.log(calculate(1));",
    "ans": "30\n12",
    "e": "increase returns before square begins.",
    "opts": [
      "30\n12",
      "25\n9",
      "15\n3",
      "30\n6"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var numbers=[4,8,12,16];\nnumbers[0]=numbers[1];\nnumbers[2]=numbers[0]+numbers[3];\nnumbers[3]=numbers[2]-numbers[1];\nconsole.log(numbers[0]);\nconsole.log(numbers[2]);\nconsole.log(numbers[3]);\nconsole.log(numbers.length);",
    "ans": "8\n24\n16\n4",
    "e": "Final array [8,8,24,16].",
    "opts": [
      "8\n24\n16\n4",
      "4\n24\n16\n4",
      "8\n20\n12\n4",
      "8\n24\n16\n3"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var scores=[10,20,30];\nfunction update(index,value){\n scores[index]=scores[index]+value;\n return scores[index];\n}\nconsole.log(update(0,5));\nconsole.log(update(1,10));\nconsole.log(update(0,20));\nconsole.log(scores[0]);\nconsole.log(scores.length);",
    "ans": "15\n30\n35\n35\n3",
    "e": "Final array [35,30,30].",
    "opts": [
      "15\n30\n35\n35\n3",
      "15\n30\n30\n30\n3",
      "15\n30\n35\n10\n3",
      "15\n30\n35\n35\n5"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var numbers=[5,10,15];\nfunction update(arr){\n arr[0]=100;\n arr=[1,2,3];\n arr[1]=200;\n console.log(arr[1]);\n}\nupdate(numbers);\nconsole.log(numbers[0]);\nconsole.log(numbers[1]);",
    "ans": "200\n100\n10",
    "e": "Mutation affects shared array; reassignment is local.",
    "opts": [
      "200\n100\n10",
      "200\n1\n200",
      "200\n5\n10",
      "100\n100\n200"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var grades=[45,75,90];\nfunction checkGrade(index){\n if(grades[index]>=60) return \"Passed\";\n return \"Failed\";\n}\nconsole.log(checkGrade(0));\nconsole.log(checkGrade(1));\ngrades[0]=grades[0]+20;\nconsole.log(checkGrade(0));\nconsole.log(checkGrade(2));",
    "ans": "Failed\nPassed\nPassed\nPassed",
    "e": "Grade 45 becomes 65.",
    "opts": [
      "Failed\nPassed\nPassed\nPassed",
      "Failed\nPassed\nFailed\nPassed",
      "Passed\nPassed\nPassed\nPassed",
      "Failed\nFailed\nPassed\nPassed"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var numbers=[3,5,7];\nfunction getNumber(index){\n console.log(\"Getting number\");\n return numbers[index];\n}\nfunction double(number){\n console.log(\"Doubling\");\n return number*2;\n}\nfunction calculate(index){\n console.log(\"Calculating\");\n return double(getNumber(index));\n}\nconsole.log(calculate(1));\nconsole.log(calculate(2));",
    "ans": "Calculating\nGetting number\nDoubling\n10\nCalculating\nGetting number\nDoubling\n14",
    "e": "getNumber returns before double starts.",
    "opts": [
      "Calculating\nGetting number\nDoubling\n10\nCalculating\nGetting number\nDoubling\n14",
      "Calculating\nDoubling\nGetting number\n10\nCalculating\nDoubling\nGetting number\n14",
      "Calculating\nGetting number\nDoubling\n6\nCalculating\nGetting number\nDoubling\n10",
      "10\n14"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict the output.",
    "code": "var health=[100,60,20];\nfunction getHealth(i){return health[i];}\nfunction damage(i){\n var current=getHealth(i);\n if(current>=30) health[i]=current-30;\n else health[i]=0;\n showStatus(i);\n}\nfunction showStatus(i){\n if(health[i]===0) console.log(\"Game over\");\n else console.log(\"Health: \"+health[i]);\n}\ndamage(0); damage(1); damage(2); damage(1);",
    "ans": "Health: 70\nHealth: 30\nGame over\nGame over",
    "e": "Final array [70,0,0].",
    "opts": [
      "Health: 70\nHealth: 30\nGame over\nGame over",
      "Health: 70\nHealth: 30\nHealth: -10\nGame over",
      "Health: 70\nHealth: 60\nGame over\nHealth: 30",
      "Game over\nGame over\nGame over\nGame over"
    ]
  },
  {
    "u": 4,
    "k": "debug",
    "t": "Fix indexing and return value so the program prints Winner.",
    "code": "var scores=[20,30,50];\nfunction total(arr){\n var result=arr[1]+arr[2]+arr[3];\n console.log(result);\n}\nfunction checkWinner(arr){\n if(total(arr)>=100) return \"Winner\";\n return \"Try again\";\n}\nconsole.log(checkWinner(scores));",
    "ans": "return arr[0]+arr[1]+arr[2];",
    "e": "function total(arr){ return arr[0]+arr[1]+arr[2]; }\nOriginal prints NaN then Try again.",
    "opts": [
      "return arr[0]+arr[1]+arr[2];",
      "return arr[1]+arr[2]+arr[3];",
      "console.log(arr[0]+arr[1]+arr[2]);",
      "return arr.length;"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Predict console output: click Next three times.",
    "code": "var fruits=[\"Apple\",\"Banana\",\"Orange\",\"Kiwi\"];\nvar index=0;\nfunction updateScreen(){\n setText(\"fruitLabel\",fruits[index]);\n console.log(fruits[index]);\n}\nonEvent(\"nextButton\",\"click\",function(){\n index=index+1;\n updateScreen();\n});\nupdateScreen();",
    "ans": "Apple\nBanana\nOrange\nKiwi",
    "e": "Fourth click would access a nonexistent element.",
    "opts": [
      "Apple\nBanana\nOrange\nKiwi",
      "Banana\nOrange\nKiwi",
      "Apple\nApple\nApple\nApple",
      "Apple\nBanana\nOrange\nundefined"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Click Next, Next, Next, Previous, Previous, Previous, Next. Predict console output.",
    "code": "var colors=[\"Red\",\"Green\",\"Blue\"];\nvar index=0;\nfunction updateScreen(){console.log(colors[index]);}\nonEvent(\"next\",\"click\",function(){\n if(index<colors.length-1) index=index+1;\n updateScreen();\n});\nonEvent(\"previous\",\"click\",function(){\n if(index>0) index=index-1;\n updateScreen();\n});\nupdateScreen();",
    "ans": "Red\nGreen\nBlue\nBlue\nGreen\nRed\nRed\nGreen",
    "e": "Bounds prevent invalid indexes.",
    "opts": [
      "Red\nGreen\nBlue\nBlue\nGreen\nRed\nRed\nGreen",
      "Red\nGreen\nBlue\nGreen\nRed\nGreen",
      "Red\nGreen\nBlue\nundefined\nBlue\nGreen\nRed\nGreen",
      "Red\nGreen\nBlue\nBlue\nBlue\nBlue\nBlue\nBlue"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Clicks: Player 1, Player 2, Player 1, Total, Player 2, Total.",
    "code": "var scores=[10,20,30];\nfunction increaseScore(i){\n scores[i]=scores[i]+5;\n console.log(scores[i]);\n}\nfunction getTotal(){return scores[0]+scores[1]+scores[2];}\nonEvent(\"p1\",\"click\",function(){increaseScore(0);});\nonEvent(\"p2\",\"click\",function(){increaseScore(1);});\nonEvent(\"total\",\"click\",function(){console.log(getTotal());});",
    "ans": "15\n25\n20\n75\n30\n80",
    "e": "Final scores [20,30,30].",
    "opts": [
      "15\n25\n20\n75\n30\n80",
      "15\n25\n20\n60\n30\n60",
      "15\n25\n15\n70\n25\n70",
      "15\n25\n20\n45\n30\n50"
    ]
  },
  {
    "u": 4,
    "k": "output",
    "t": "Click item2 then item1. Predict output.",
    "code": "var prices=[20,50,100];\nfunction getPrice(i){console.log(\"Getting price\");return prices[i];}\nfunction applyDiscount(p){\n console.log(\"Checking discount\");\n if(p>=50) return p-10;\n return p;\n}\nfunction purchase(i){\n console.log(\"Purchase started\");\n var p=getPrice(i);\n console.log(\"Total: \"+applyDiscount(p));\n}\nonEvent(\"item1\",\"click\",function(){purchase(0);});\nonEvent(\"item2\",\"click\",function(){purchase(1);});",
    "ans": "Purchase started\nGetting price\nChecking discount\nTotal: 40\nPurchase started\nGetting price\nChecking discount\nTotal: 20",
    "e": "Array unchanged.",
    "opts": [
      "Purchase started\nGetting price\nChecking discount\nTotal: 40\nPurchase started\nGetting price\nChecking discount\nTotal: 20",
      "Purchase started\nGetting price\nChecking discount\nTotal: 50\nPurchase started\nGetting price\nChecking discount\nTotal: 10",
      "Purchase started\nChecking discount\nGetting price\nTotal: 40\nPurchase started\nChecking discount\nGetting price\nTotal: 20",
      "Total: 40\nTotal: 20"
    ]
  },
  {
    "u": 4,
    "k": "stack",
    "t": "After a click, choose stack bottom to top during getGrade. Use handler as the event handler name.",
    "code": "function getGrade(){return grades[index];}\nfunction getStatus(){return getGrade()>=60;}\nfunction updateScreen(){setText(\"status\",getStatus());}\nfunction updateGrade(n){grades[index]=n;updateScreen();}\nvar grades=[85,45,70]; var index=0;\nonEvent(\"update\",\"click\",function(){updateGrade(75);});",
    "ans": "handler updateGrade updateScreen getStatus getGrade",
    "e": "Five active student-defined frames, ignoring App Lab internals.",
    "opts": [
      "handler updateGrade updateScreen getStatus getGrade",
      "getGrade getStatus updateScreen updateGrade handler",
      "handler getGrade getStatus updateScreen",
      "handler updateGrade getGrade updateScreen getStatus"
    ]
  },
  {
    "u": 4,
    "k": "debug",
    "t": "Choose the correction for three errors in this navigator.",
    "code": "var students=[\"Anna\",\"Tom\",\"Alex\"];\nvar index=0;\nfunction updateScreen(){setText(\"studentLabel\",students[index]);}\nonEvent(\"nextButton\",\"click\",function(){\n var index=0;\n if(index<students.length) index=index+1;\n updateScreen;\n});\nupdateScreen();",
    "ans": "Remove local index declaration; use index < students.length - 1; call updateScreen()",
    "e": "Remove local var index=0; use index < students.length-1; call updateScreen().",
    "opts": [
      "Remove local index declaration; use index < students.length - 1; call updateScreen()",
      "Keep local index; use index < students.length; call updateScreen()",
      "Remove local index; use index <= students.length; call updateScreen()",
      "Remove local index; use index < students.length - 1; leave updateScreen;"
    ]
  },
  {
    "u": 4,
    "k": "build",
    "t": "Which update strategy is correct for a grade manager in App Lab? Use parallel arrays, Next/Previous, grade input, status, and validation from 0 to 100. IDs: nameLabel, gradeLabel, statusLabel, nextButton, previousButton, gradeInput, updateButton, errorLabel.",
    "code": "var students=[\"Anna\",\"Tom\",\"Alex\"];\nvar grades=[85,45,70];\nvar index=0;",
    "ans": "Validate grade, assign grades[index], then call updateScreen()",
    "e": "function getGrade(){return grades[index];}\nfunction getStatus(){if(getGrade()>=60)return \"Passed\";return \"Failed\";}\nfunction updateScreen(){\n setText(\"nameLabel\",students[index]);\n setText(\"gradeLabel\",getGrade());\n setText(\"statusLabel\",getStatus());\n}\nonEvent(\"nextButton\",\"click\",function(){if(index<students.length-1)index=index+1;updateScreen();});\nonEvent(\"previousButton\",\"click\",function(){if(index>0)index=index-1;updateScreen();});\nfunction updateGrade(n){\n if(n>=0 && n<=100){grades[index]=n;setText(\"errorLabel\",\"\");updateScreen();}\n else setText(\"errorLabel\",\"Invalid grade\");\n}\nonEvent(\"updateButton\",\"click\",function(){updateGrade(getNumber(\"gradeInput\"));});\nupdateScreen();",
    "opts": [
      "Validate grade, assign grades[index], then call updateScreen()",
      "Assign grades[0] every time, then call updateScreen()",
      "Change index to the new grade, then call updateScreen()",
      "Display the new grade without modifying the array"
    ]
  },
  {
    "u": 1,
    "k": "image",
    "lab": "pixels",
    "t": "What happens to total pixel count when five white pixels become black?",
    "opts": [
      "It stays the same",
      "It increases by five",
      "It decreases by five",
      "It doubles"
    ],
    "ans": "It stays the same",
    "e": "Changing colors does not change dimensions."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "pixels",
    "t": "What does inverting this black-and-white image do?",
    "opts": [
      "Swaps black and white pixels",
      "Adds a row",
      "Doubles resolution",
      "Deletes black pixels"
    ],
    "ans": "Swaps black and white pixels",
    "e": "Every pixel changes to the opposite color."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "resolution",
    "t": "Switch from 16 × 16 to 32 × 32. How does pixel count change?",
    "opts": [
      "Four times as many",
      "Twice as many",
      "Eight times as many",
      "No change"
    ],
    "ans": "Four times as many",
    "e": "Both dimensions double."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "resolution",
    "t": "Which version can represent the most spatial detail?",
    "opts": [
      "32 × 32",
      "8 × 8",
      "16 × 16",
      "All have equal pixel counts"
    ],
    "ans": "32 × 32",
    "e": "Higher resolution can represent finer spatial detail."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "depth",
    "t": "Which setting can represent the smoothest grayscale gradient?",
    "opts": [
      "256 shades",
      "2 shades",
      "4 shades",
      "16 shades"
    ],
    "ans": "256 shades",
    "e": "More available shades allow smaller brightness steps."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "depth",
    "t": "At equal resolution, what does increasing color depth generally allow?",
    "opts": [
      "More possible colors or shades",
      "More pixels",
      "Fewer possible colors",
      "Automatic lossless compression"
    ],
    "ans": "More possible colors or shades",
    "e": "Color depth controls the number of representable colors."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "compression",
    "t": "What is a common trade-off when lowering JPEG quality?",
    "opts": [
      "Smaller files but more lost detail",
      "More pixels and perfect detail",
      "Exact recovery of original pixels",
      "More available colors"
    ],
    "ans": "Smaller files but more lost detail",
    "e": "JPEG is lossy; lower quality generally reduces size at the cost of detail."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "compression",
    "t": "Which format in this demonstration preserves the original pixel values exactly?",
    "opts": [
      "PNG",
      "JPEG at 5%",
      "JPEG at 50%",
      "Every JPEG setting"
    ],
    "ans": "PNG",
    "e": "PNG uses lossless compression."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "compression",
    "t": "Why might a website choose a lower JPEG quality?",
    "opts": [
      "Reduce transfer size and loading time",
      "Increase resolution",
      "Recover discarded detail",
      "Guarantee identical pixels"
    ],
    "ans": "Reduce transfer size and loading time",
    "e": "Smaller files can reduce transfer time."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "metadata",
    "t": "Which metadata fields specify image dimensions?",
    "opts": [
      "Width and height",
      "File size and format",
      "File name and quality",
      "Format alone"
    ],
    "ans": "Width and height",
    "e": "Dimensions are measured in pixels."
  },
  {
    "u": 1,
    "k": "image",
    "lab": "metadata",
    "t": "When the same image is saved as PNG and JPEG, what can change without changing dimensions?",
    "opts": [
      "File format and encoded size",
      "Width must double",
      "Height must halve",
      "Pixel count must increase"
    ],
    "ans": "File format and encoded size",
    "e": "Encoding can change file size without resizing the image."
  }
];
