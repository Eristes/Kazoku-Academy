// All the lessons, in order. Two lessons make one week.
// Keep each id unique: saved points use it. README.md explains how to edit.
const LESSONS = [

// ---------- Week 1, Lesson 1 ----------
{
  id: "m1",
  menuName: `Code and the terminal (1.1–1.2)`,
  title: `Code and the terminal`,
  explanation: `Code is a list of instructions for a computer. It follows them exactly, from top to bottom. print shows words on the screen.

A terminal is a window where you type commands and read what the computer says back. On a computer, the command python3 game.py runs a code file. Here, the button runs your code and the box under it shows the result.`,
  guessCode: `print("2")
print("1")`,
  guessAnswer: `2, then 1. Lines run in order.`,
  tasks: [
    {
      question: `Make the computer say: Hello, world!`,
      startingCode: ``,
      hint: `Print exactly: Hello, world!`,
      typedAnswers: ``,
      check: `words==["hello","world"]`,
    },
    {
      question: `Fix the bug (a mistake in code).`,
      startingCode: `print("Run me)`,
      hint: `It should say: Run me`,
      typedAnswers: ``,
      check: `words==["run","me"]`,
    },
  ],
},

// ---------- Week 1, Lesson 2 ----------
{
  id: "m2",
  menuName: `Printing (1.3–1.4)`,
  title: `Printing`,
  explanation: `A print statement is the word print, then brackets. Words go inside quotes.

A comma lets print show several things, with spaces between them. Python can do math too.`,
  guessCode: `print("Cats:", 2 + 1)`,
  guessAnswer: `Cats: 3`,
  tasks: [
    {
      question: `Use one print with a comma to show a word and a number.`,
      startingCode: ``,
      hint: `Put a comma between two things inside print.`,
      typedAnswers: ``,
      check: `any(len(c.args)>1 for c in prints)`,
    },
    {
      question: `Let Python add 7 and 5 and print the answer.`,
      startingCode: ``,
      hint: `Use + inside print, with no quotes.`,
      typedAnswers: ``,
      check: `words==["12"] and adds`,
    },
  ],
},

// ---------- Week 2, Lesson 1 ----------
{
  id: "1.5",
  menuName: `Print practice (1.5)`,
  title: `Print Practice`,
  explanation: `A line starting with # is a comment: a note for people. Python skips it. * repeats text.`,
  guessCode: `# a line
print("-" * 5)`,
  guessAnswer: `----- (the comment does not show).`,
  tasks: [
    {
      question: `Write a comment, then print something.`,
      startingCode: ``,
      hint: `You need a comment and a print.`,
      typedAnswers: ``,
      check: `has_comment and len(lines)>=1`,
    },
    {
      question: `Make a silly sign with at least 5 lines and a comment.`,
      startingCode: ``,
      hint: `Use at least 5 lines and a comment.`,
      typedAnswers: ``,
      check: `has_comment and len(lines)>=5`,
    },
  ],
},

// ---------- Week 2, Lesson 2 ----------
{
  id: "1.6",
  menuName: `Variables (1.6)`,
  title: `Variables`,
  explanation: `A variable is a name that holds something, like a labeled box.
color = "blue"
print(color)`,
  guessCode: `x = 1
x = 2
print(x)`,
  guessAnswer: `2. The newest value replaces the old one.`,
  tasks: [
    {
      question: `Make a variable called pet, then print it.`,
      startingCode: ``,
      hint: `Use pet = ... and then print(pet)`,
      typedAnswers: ``,
      check: `"pet" in assigned and "pet" in printed and len(lines)>=1`,
    },
    {
      question: `Set age to 10, change it to 11, then print age.`,
      startingCode: ``,
      hint: `Give age a value twice, then print(age).`,
      typedAnswers: ``,
      check: `assigned.count("age")>=2 and words==["11"] and "age" in printed`,
    },
  ],
},

// ---------- Week 3, Lesson 1 ----------
{
  id: "m3",
  menuName: `Tracing variables (1.7–1.8)`,
  title: `Tracing variables`,
  explanation: `Tracing means reading code one line at a time and keeping track of what each variable holds.

Variables can work together.
coins = 2
print(coins + coins)`,
  guessCode: `n = 3
print("n", n)`,
  guessAnswer: `n 3. Quotes show the letter, no quotes shows the value.`,
  tasks: [
    {
      question: `Change one number so this prints 8.`,
      startingCode: `x = 3
x = x + 1
print(x)`,
      hint: `It should print 8.`,
      typedAnswers: ``,
      check: `words==["8"] and "x" in printed`,
    },
    {
      question: `Set apples to 4 and more to 3. Add them into total and print total.`,
      startingCode: ``,
      hint: `total should be apples + more.`,
      typedAnswers: ``,
      check: `{"apples","more","total"}<=set(assigned) and adds and words==["7"]`,
    },
  ],
},

// ---------- Week 3, Lesson 2 ----------
{
  id: "1.9",
  menuName: `Chapter 1 summary (1.9)`,
  title: `Summary`,
  explanation: `You can print, write comments, use variables and trace code. Time to put them together!`,
  guessCode: `hero = "Max"
print("Go", hero)`,
  guessAnswer: `Go Max`,
  tasks: [
    {
      question: `Store your name in a variable called name and print a greeting with it.`,
      startingCode: ``,
      hint: `Use name inside print, without quotes.`,
      typedAnswers: ``,
      check: `"name" in printed and len(words)>=2`,
    },
    {
      question: `About Me: use 2 or more variables, print 4 or more lines, and add a comment.`,
      startingCode: ``,
      hint: `2 variables, 4 lines, 1 comment.`,
      typedAnswers: ``,
      check: `has_comment and len(set(assigned))>=2 and printed and len(lines)>=4`,
    },
  ],
},

// ---------- Week 4, Lesson 1 ----------
{
  id: "w5b",
  menuName: `Whole numbers, decimals and types (2.1–2.3)`,
  title: `Numbers and types`,
  explanation: `Whole numbers are called integers (int). Numbers with a decimal point are floats. type() tells you which.`,
  guessCode: `print(type(2.5))`,
  guessAnswer: `<class 'float'>: it has a decimal point.`,
  tasks: [
    {
      question: `Print one whole number and one decimal number.`,
      startingCode: ``,
      hint: `Print one whole number and one decimal number.`,
      typedAnswers: ``,
      check: `any("." in x for x in words+lines) and len(lines)>=2`,
    },
    {
      question: `Use print(type(...)) on a whole number.`,
      startingCode: ``,
      hint: `Use print(type(...)) on a whole number.`,
      typedAnswers: ``,
      check: `"int" in output`,
    },
  ],
},

// ---------- Week 4, Lesson 2 ----------
{
  id: "w6a",
  menuName: `Math operators (2.4–2.6)`,
  title: `Math operators`,
  explanation: `+ add, - subtract, * times, / divide. // divides and drops the leftover. % gives the leftover.`,
  guessCode: `print(7 % 3)`,
  guessAnswer: `1. 3 fits twice with 1 left.`,
  tasks: [
    {
      question: `Use * to print 6 times 7.`,
      startingCode: ``,
      hint: `Use * to print 6 times 7.`,
      typedAnswers: ``,
      check: `"42" in words and has("Mult")`,
    },
    {
      question: `Use % to print the leftover of 17 split by 5.`,
      startingCode: ``,
      hint: `Use % to print the leftover of 17 split by 5.`,
      typedAnswers: ``,
      check: `"2" in words and has("Mod")`,
    },
  ],
},

// ---------- Week 5, Lesson 1 ----------
{
  id: "w6b",
  menuName: `Order of operations and math practice (2.7–2.9)`,
  title: `Order of operations`,
  explanation: `Python does brackets first, then * and /, then + and -.`,
  guessCode: `print(2 + 3 * 4)`,
  guessAnswer: `14. The times happens first.`,
  tasks: [
    {
      question: `Use brackets to add 2 and 3, then times by 4.`,
      startingCode: ``,
      hint: `Use brackets to add 2 and 3, then times by 4.`,
      typedAnswers: ``,
      check: `words==["20"] and has("Mult")`,
    },
    {
      question: `3 packs have 8 cards. You give away 5. Use math to print how many are left.`,
      startingCode: ``,
      hint: `3 packs have 8 cards. You give away 5. Use math to print how many are left.`,
      typedAnswers: ``,
      check: `words==["19"] and has("Mult") and has("Sub")`,
    },
  ],
},

// ---------- Week 5, Lesson 2 ----------
{
  id: "w7a",
  menuName: `Input (3.1–3.2)`,
  title: `Input`,
  explanation: `input() waits for an answer. Here, type the answers in the small box first. Answers are text; int() turns one into a number.`,
  guessCode: `x = "4"
print(x + x)`,
  guessAnswer: `44. Text gets joined.`,
  tasks: [
    {
      question: `Ask for a name with input, then print it.`,
      startingCode: ``,
      hint: `Ask for a name with input, then print it.`,
      typedAnswers: `Sam`,
      check: `has("Call") and typed[0] in output.splitlines()[-1]`,
    },
    {
      question: `Ask for a number and print it doubled.`,
      startingCode: ``,
      hint: `Ask for a number and print it doubled.`,
      typedAnswers: `6`,
      check: `str(int(typed[0])*2) in output.splitlines()[-1].split()`,
    },
  ],
},

// ---------- Week 6, Lesson 1 ----------
{
  id: "3.3",
  menuName: `String operators (3.3)`,
  title: `String Operators`,
  explanation: `Text in quotes is called a string. + glues strings together and * repeats one. Use double quotes if the text has an apostrophe.`,
  guessCode: `print("ha" * 3)`,
  guessAnswer: `hahaha`,
  tasks: [
    {
      question: `Print a sentence with an apostrophe.`,
      startingCode: ``,
      hint: `Use an apostrophe, like in: it's`,
      typedAnswers: ``,
      check: String.raw`"'" in output or "\u2019" in output`,
    },
    {
      question: `Use + to join your first name and a silly last name.`,
      startingCode: ``,
      hint: `Join two strings with +, with a space between.`,
      typedAnswers: ``,
      check: `adds and len(words)>=2`,
    },
  ],
},

// ---------- Week 6, Lesson 2 ----------
{
  id: "w8a",
  menuName: `F-strings and longer statements (3.4–3.7)`,
  title: `F-strings`,
  explanation: `Put f before the quotes, then a variable inside { } shows its value.`,
  guessCode: `n = 2
print(f"I have {n} cats")`,
  guessAnswer: `I have 2 cats`,
  tasks: [
    {
      question: `Make a variable and show it with an f-string.`,
      startingCode: ``,
      hint: `Make a variable and show it with an f-string.`,
      typedAnswers: ``,
      check: `has("JoinedStr") and len(words)>=1`,
    },
    {
      question: `Make a and b numbers. Use one f-string to show their total.`,
      startingCode: ``,
      hint: `Make a and b numbers. Use one f-string to show their total.`,
      typedAnswers: ``,
      check: `has("JoinedStr") and adds`,
    },
  ],
},

// ---------- Week 7, Lesson 1 ----------
{
  id: "w8b",
  menuName: `Booleans (4.1–4.3)`,
  title: `Booleans`,
  explanation: `A boolean is True or False. and needs both true, or needs one, not flips it.`,
  guessCode: `print(True and False)`,
  guessAnswer: `False. and needs both.`,
  tasks: [
    {
      question: `Use and, or, or not to print True.`,
      startingCode: ``,
      hint: `Use and, or, or not to print True.`,
      typedAnswers: ``,
      check: `"true" in words and has("And","Or","Not")`,
    },
    {
      question: `Use and, or, or not to print False.`,
      startingCode: ``,
      hint: `Use and, or, or not to print False.`,
      typedAnswers: ``,
      check: `"false" in words and has("And","Or","Not")`,
    },
  ],
},

// ---------- Week 7, Lesson 2 ----------
{
  id: "w9a",
  menuName: `Comparing values (4.4–4.5)`,
  title: `Comparing values`,
  explanation: `== equal, != not equal, > bigger, < smaller. The answer is True or False.`,
  guessCode: `print(5 > 9)`,
  guessAnswer: `False`,
  tasks: [
    {
      question: `Compare two numbers so it prints True.`,
      startingCode: ``,
      hint: `Compare two numbers so it prints True.`,
      typedAnswers: ``,
      check: `words==["true"] and has("Compare")`,
    },
    {
      question: `Make a variable pet = "dog" and print whether it equals "cat".`,
      startingCode: ``,
      hint: `Make a variable pet = "dog" and print whether it equals "cat".`,
      typedAnswers: ``,
      check: `words==["false"] and has("Eq") and "pet" in assigned`,
    },
  ],
},

// ---------- Week 8, Lesson 1 ----------
{
  id: "w9b",
  menuName: `If and if-else (4.6–4.7)`,
  title: `If and else`,
  explanation: `if runs the pushed-in lines only when something is true. else runs otherwise. End those lines with a colon.`,
  guessCode: `if 2 > 5:
    print("A")
else:
    print("B")`,
  guessAnswer: `B`,
  tasks: [
    {
      question: `Make age = 10. If age is over 8, print "big".`,
      startingCode: ``,
      hint: `Make age = 10. If age is over 8, print "big".`,
      typedAnswers: ``,
      check: `has("If") and words==["big"]`,
    },
    {
      question: `Ask for a password. Print "open" if it is "cat", else "locked".`,
      startingCode: ``,
      hint: `Ask for a password. Print "open" if it is "cat", else "locked".`,
      typedAnswers: `dog`,
      check: `has("If") and words[-1]==("open" if typed[0]=="cat" else "locked") and "open" in code and "locked" in code`,
    },
  ],
},

// ---------- Week 8, Lesson 2 ----------
{
  id: "w10a",
  menuName: `Testing and chaining choices (4.8–4.11)`,
  title: `Chaining choices`,
  explanation: `elif means else if. Python picks the first true branch. Try different values to test every path.`,
  guessCode: `n = 5
if n > 9:
    print("A")
elif n > 3:
    print("B")
else:
    print("C")`,
  guessAnswer: `B`,
  tasks: [
    {
      question: `Make score = 7. Use if, elif, else to print "gold" (over 8), "silver" (over 5) or "bronze".`,
      startingCode: ``,
      hint: `Make score = 7. Use if, elif, else to print "gold" (over 8), "silver" (over 5) or "bronze".`,
      typedAnswers: ``,
      check: `words==["silver"] and "gold" in code and "bronze" in code and "elif" in code`,
    },
    {
      question: `Ask for a number. Print "positive", "negative" or "zero".`,
      startingCode: ``,
      hint: `Ask for a number. Print "positive", "negative" or "zero".`,
      typedAnswers: `-3`,
      check: `"elif" in code and words[-1]==("positive" if int(typed[0])>0 else "negative" if int(typed[0])<0 else "zero")`,
    },
  ],
},

// ---------- Week 9, Lesson 1 ----------
{
  id: "w10b",
  menuName: `Nesting choices and practice (4.12–4.16)`,
  title: `Nesting choices`,
  explanation: `An if can sit inside another if. Push it in one more step.`,
  guessCode: `if True:
    if False:
        print("A")
    print("B")`,
  guessAnswer: `B only.`,
  tasks: [
    {
      question: `Make sunny = True and warm = True. Use an if inside an if to print "swim".`,
      startingCode: ``,
      hint: `Make sunny = True and warm = True. Use an if inside an if to print "swim".`,
      typedAnswers: ``,
      check: `sum(type(n).__name__=="If" for n in nodes)>=2 and words==["swim"]`,
    },
    {
      question: `Make coins = 5. If coins is over 0, print "shop". Inside, if coins is over 3, also print "toy".`,
      startingCode: ``,
      hint: `Make coins = 5. If coins is over 0, print "shop". Inside, if coins is over 3, also print "toy".`,
      typedAnswers: ``,
      check: `sum(type(n).__name__=="If" for n in nodes)>=2 and words==["shop","toy"]`,
    },
  ],
},

// ---------- Week 9, Lesson 2 ----------
{
  id: "w11a",
  menuName: `While loops (5.1–5.2)`,
  title: `While loops`,
  explanation: `A while loop repeats as long as something is true. Change the value or it never stops.`,
  guessCode: `n = 2
while n > 0:
    print(n)
    n = n - 1`,
  guessAnswer: `2 then 1`,
  tasks: [
    {
      question: `Count from 1 to 5 with while.`,
      startingCode: ``,
      hint: `Count from 1 to 5 with while.`,
      typedAnswers: ``,
      check: `has("While") and words==list("12345")`,
    },
    {
      question: `Count down from 3 to 1, then print Go.`,
      startingCode: ``,
      hint: `Count down from 3 to 1, then print Go.`,
      typedAnswers: ``,
      check: `has("While") and words==["3","2","1","go"]`,
    },
  ],
},

// ---------- Week 10, Lesson 1 ----------
{
  id: "w11b",
  menuName: `For loops (5.3)`,
  title: `For loops`,
  explanation: `for repeats once for each item. range(3) gives 0, 1, 2.`,
  guessCode: `for i in range(3):
    print(i)`,
  guessAnswer: `0, 1, 2`,
  tasks: [
    {
      question: `Use for to print Hi 4 times.`,
      startingCode: ``,
      hint: `Use for to print Hi 4 times.`,
      typedAnswers: ``,
      check: `has("For") and words==["hi"]*4`,
    },
    {
      question: `Use for to print 1 to 10.`,
      startingCode: ``,
      hint: `Use for to print 1 to 10.`,
      typedAnswers: ``,
      check: `has("For") and words==[str(i) for i in range(1,11)]`,
    },
  ],
},

// ---------- Week 10, Lesson 2 ----------
{
  id: "p1",
  menuName: `Loop practice`,
  title: `Loop practice`,
  explanation: `Use for when you know how many times. A variable can keep a running total as the loop goes.`,
  guessCode: `t = 0
for i in range(3):
    t = t + 2
print(t)`,
  guessAnswer: `6`,
  tasks: [
    {
      question: `Use a loop to print 2, 4, 6, 8, 10.`,
      startingCode: ``,
      hint: `Use a loop to print 2, 4, 6, 8, 10.`,
      typedAnswers: ``,
      check: `has("For","While") and words==["2","4","6","8","10"]`,
    },
    {
      question: `Use a loop to add the numbers 1 to 4 and print the total.`,
      startingCode: ``,
      hint: `Use a loop to add the numbers 1 to 4 and print the total.`,
      typedAnswers: ``,
      check: `has("For","While") and words==["10"]`,
    },
  ],
},

// ---------- Week 11, Lesson 1 ----------
{
  id: "w12a",
  menuName: `Input, testing and loop practice (5.4–5.7)`,
  title: `Loops with input`,
  explanation: `A loop can keep asking until it gets the right answer. Test with wrong answers first.`,
  guessCode: `n = 0
while n < 3:
    n = n + 2
print(n)`,
  guessAnswer: `4`,
  tasks: [
    {
      question: `Keep asking until the answer is "yes", then print "done".`,
      startingCode: ``,
      hint: `Keep asking until the answer is "yes", then print "done".`,
      typedAnswers: `no
yes`,
      check: `has("While") and words[-1]=="done" and output.count("?")>=len(typed)`,
    },
    {
      question: `Secret number is 7. Ask until it is guessed, then print win.`,
      startingCode: ``,
      hint: `Secret number is 7. Ask until it is guessed, then print win.`,
      typedAnswers: `3
7`,
      check: `has("While") and words[-1]=="win" and output.count("?")>=len(typed)`,
    },
  ],
},

// ---------- Week 11, Lesson 2 ----------
{
  id: "w12b",
  menuName: `Nested loops (5.8–5.13)`,
  title: `Nested loops`,
  explanation: `A loop inside a loop runs fully each time round.`,
  guessCode: `for a in range(2):
    for b in range(2):
        print("*")`,
  guessAnswer: `4 stars`,
  tasks: [
    {
      question: `Use two loops to print 6 stars.`,
      startingCode: ``,
      hint: `Use two loops to print 6 stars.`,
      typedAnswers: ``,
      check: `sum(type(n).__name__=="For" for n in nodes)>=2 and output.count("*")==6`,
    },
    {
      question: `Use two loops to print a 3 by 3 square of #.`,
      startingCode: ``,
      hint: `Use two loops to print a 3 by 3 square of #.`,
      typedAnswers: ``,
      check: `sum(type(n).__name__=="For" for n in nodes)>=2 and ["".join(x.split()) for x in lines]==["###"]*3`,
    },
  ],
},

// ---------- Week 12, Lesson 1 ----------
{
  id: "p2",
  menuName: `Nested loop practice`,
  title: `Nested loop practice`,
  explanation: `The outside loop picks the row. The inside loop does the work for that row.`,
  guessCode: `for r in range(1, 3):
    print("*" * r)`,
  guessAnswer: `* then **`,
  tasks: [
    {
      question: `Use a loop to make a triangle of # with 1, 2 and 3 in the rows.`,
      startingCode: ``,
      hint: `Use a loop to make a triangle of # with 1, 2 and 3 in the rows.`,
      typedAnswers: ``,
      check: `has("For","While") and [x.strip() for x in lines]==["#","##","###"]`,
    },
    {
      question: `Use two loops to print 1 1, 1 2, 2 1, 2 2 on separate lines.`,
      startingCode: ``,
      hint: `Use two loops to print 1 1, 1 2, 2 1, 2 2 on separate lines.`,
      typedAnswers: ``,
      check: `sum(type(n).__name__=="For" for n in nodes)>=2 and words==list("11122122")`,
    },
  ],
},

// ---------- Week 12, Lesson 2 ----------
{
  id: "w13a",
  menuName: `Function basics (6.1–6.3)`,
  title: `Function basics`,
  explanation: `def makes your own command, called a function. It runs when you call its name with ().`,
  guessCode: `def hi():
    print("yo")
hi()
hi()`,
  guessAnswer: `yo twice`,
  tasks: [
    {
      question: `Make a function that prints Hello, and call it 2 times.`,
      startingCode: ``,
      hint: `Make a function that prints Hello, and call it 2 times.`,
      typedAnswers: ``,
      check: `functions and words==["hello"]*2`,
    },
    {
      question: `Make a function called main that prints Start, then call it.`,
      startingCode: ``,
      hint: `Make a function called main that prints Start, then call it.`,
      typedAnswers: ``,
      check: `"main" in functions and words==["start"]`,
    },
  ],
},

// ---------- Week 13, Lesson 1 ----------
{
  id: "w13b",
  menuName: `Parameters and return (6.4–6.5)`,
  title: `Parameters and return`,
  explanation: `A function can take values in and hand an answer back with return.`,
  guessCode: `def d(n):
    return n * 2
print(d(4))`,
  guessAnswer: `8`,
  tasks: [
    {
      question: `Make add(a, b) that returns the total. Print add(2, 3).`,
      startingCode: ``,
      hint: `Make add(a, b) that returns the total. Print add(2, 3).`,
      typedAnswers: ``,
      check: `"add" in functions and has("Return") and words==["5"]`,
    },
    {
      question: `Make square(n) that returns n times n. Print square(6).`,
      startingCode: ``,
      hint: `Make square(n) that returns n times n. Print square(6).`,
      typedAnswers: ``,
      check: `"square" in functions and has("Return") and words==["36"]`,
    },
  ],
},

// ---------- Week 13, Lesson 2 ----------
{
  id: "w14a",
  menuName: `Functions practice (6.6–6.8)`,
  title: `Functions practice`,
  explanation: `Small functions can be reused inside loops.`,
  guessCode: `def f(x):
    return x + "!"
print(f("hi"))`,
  guessAnswer: `hi!`,
  tasks: [
    {
      question: `Make greet(name) and call it with two names.`,
      startingCode: ``,
      hint: `Make greet(name) and call it with two names.`,
      typedAnswers: ``,
      check: `"greet" in functions and len(set(lines))>=2`,
    },
    {
      question: `Make double(n) with return. Use a for loop to print double of 1, 2 and 3.`,
      startingCode: ``,
      hint: `Make double(n) with return. Use a for loop to print double of 1, 2 and 3.`,
      typedAnswers: ``,
      check: `"double" in functions and has("For") and words==["2","4","6"]`,
    },
  ],
},

// ---------- Week 14, Lesson 1 ----------
{
  id: "w14b",
  menuName: `Lists (7.1–7.2)`,
  title: `Lists`,
  explanation: `A list holds many things in order. Counting starts at 0. append adds to the end.`,
  guessCode: `a = ["x","y"]
print(a[1])`,
  guessAnswer: `y`,
  tasks: [
    {
      question: `Make a list of 3 foods and print the first one.`,
      startingCode: ``,
      hint: `Make a list of 3 foods and print the first one.`,
      typedAnswers: ``,
      check: `has("List") and has("Subscript") and len(lines)==1`,
    },
    {
      question: `Make a list with 2 items, append one, then print len of the list.`,
      startingCode: ``,
      hint: `Make a list with 2 items, append one, then print len of the list.`,
      typedAnswers: ``,
      check: `"append" in code and words==["3"]`,
    },
  ],
},

// ---------- Week 14, Lesson 2 ----------
{
  id: "w15a",
  menuName: `Using lists (7.3–7.6)`,
  title: `Using lists`,
  explanation: `Loop over a list, pass it to a function, or slice part of it with [start:end]. Text can be sliced too.`,
  guessCode: `print("python"[0:2])`,
  guessAnswer: `py`,
  tasks: [
    {
      question: `Loop over a list of 3 pets and print each.`,
      startingCode: ``,
      hint: `Loop over a list of 3 pets and print each.`,
      typedAnswers: ``,
      check: `has("For") and has("List") and len(lines)==3`,
    },
    {
      question: `Make word = "rocket" and use a slice to print roc.`,
      startingCode: ``,
      hint: `Make word = "rocket" and use a slice to print roc.`,
      typedAnswers: ``,
      check: `words==["roc"] and has("Slice")`,
    },
  ],
},

// ---------- Week 15, Lesson 1 ----------
{
  id: "w15b",
  menuName: `Lists practice (7.7–7.9)`,
  title: `Lists practice`,
  explanation: `You can total a list with a loop.`,
  guessCode: `t = 0
for n in [1,2]:
    t = t + n
print(t)`,
  guessAnswer: `3`,
  tasks: [
    {
      question: `Use a loop to add up [4, 5, 6] and print the total.`,
      startingCode: ``,
      hint: `Use a loop to add up [4, 5, 6] and print the total.`,
      typedAnswers: ``,
      check: `has("For") and has("List") and words==["15"]`,
    },
    {
      question: `Make total(nums) that returns the sum. Print total([2, 8]).`,
      startingCode: ``,
      hint: `Make total(nums) that returns the sum. Print total([2, 8]).`,
      typedAnswers: ``,
      check: `"total" in functions and has("Return") and words==["10"]`,
    },
  ],
},

// ---------- Week 15, Lesson 2 ----------
{
  id: "w16a",
  menuName: `Dictionaries (8.1–8.2)`,
  title: `Dictionaries`,
  explanation: `A dictionary pairs a key with a value, like a word and its meaning.`,
  guessCode: `d = {"cat": "meow"}
print(d["cat"])`,
  guessAnswer: `meow`,
  tasks: [
    {
      question: `Make ages = {"Sam": 10} and print Sam's age.`,
      startingCode: ``,
      hint: `Make ages = {"Sam": 10} and print Sam's age.`,
      typedAnswers: ``,
      check: `has("Dict") and has("Subscript") and words==["10"]`,
    },
    {
      question: `Make a dictionary, add a new key, then print its len.`,
      startingCode: ``,
      hint: `Make a dictionary, add a new key, then print its len.`,
      typedAnswers: ``,
      check: `has("Dict") and has("Subscript") and words==["2"]`,
    },
  ],
},

// ---------- Week 16, Lesson 1 ----------
{
  id: "w16b",
  menuName: `Using dictionaries (8.3–8.7)`,
  title: `Using dictionaries`,
  explanation: `A for loop goes through the keys. Functions can take dictionaries.`,
  guessCode: `for k in {"a":1,"b":2}:
    print(k)`,
  guessAnswer: `a then b`,
  tasks: [
    {
      question: `Make a dictionary of 2 pets and sounds. Loop and print each pair.`,
      startingCode: ``,
      hint: `Make a dictionary of 2 pets and sounds. Loop and print each pair.`,
      typedAnswers: ``,
      check: `has("Dict") and has("For") and len(lines)==2`,
    },
    {
      question: `Make show(d) that prints d["name"]. Call it with a dictionary.`,
      startingCode: ``,
      hint: `Make show(d) that prints d["name"]. Call it with a dictionary.`,
      typedAnswers: ``,
      check: `"show" in functions and has("Dict") and len(lines)==1`,
    },
  ],
},

// ---------- Week 16, Lesson 2 ----------
{
  id: "w17a",
  menuName: `Tic-tac-toe: the board`,
  title: `Tic-tac-toe: the board`,
  explanation: `The board is a list of 9 squares. Squares 0 to 2 are the top row.`,
  guessCode: `b = ["X","O","X"]
print(b[1])`,
  guessAnswer: `O`,
  tasks: [
    {
      question: `Make b, a list of "1" to "9", and print it as 3 rows.`,
      startingCode: ``,
      hint: `Make b, a list of "1" to "9", and print it as 3 rows.`,
      typedAnswers: ``,
      check: `has("List") and "".join(words)=="123456789" and len(lines)==3`,
    },
    {
      question: `Make b again, put X in the middle (b[4]) and print 3 rows.`,
      startingCode: ``,
      hint: `Make b again, put X in the middle (b[4]) and print 3 rows.`,
      typedAnswers: ``,
      check: `"".join(words)=="1234x6789" and len(lines)==3`,
    },
  ],
},

// ---------- Week 17, Lesson 1 ----------
{
  id: "w17b",
  menuName: `Tic-tac-toe: moves`,
  title: `Tic-tac-toe: moves`,
  explanation: `Players type 1 to 9. Lists start at 0, so take away 1.`,
  guessCode: `move = 5
print(move - 1)`,
  guessAnswer: `4`,
  tasks: [
    {
      question: `Ask for a square, put X there, print the board as 3 rows.`,
      startingCode: ``,
      hint: `Ask for a square, put X there, print the board as 3 rows.`,
      typedAnswers: `5`,
      check: `"".join(words[-9:])=="".join("x" if str(i)==typed[0] else str(i) for i in range(1,10))`,
    },
    {
      question: `Ask for two squares: put X in the first, O in the second. Print the board as a list.`,
      startingCode: ``,
      hint: `Ask for two squares: put X in the first, O in the second. Print the board as a list.`,
      typedAnswers: `1
2`,
      check: `"".join(words[-9:])=="".join("x" if str(i)==typed[0] else "o" if str(i)==typed[1] else str(i) for i in range(1,10))`,
    },
  ],
},

// ---------- Week 17, Lesson 2 ----------
{
  id: "w18a",
  menuName: `Tic-tac-toe: turns and wins`,
  title: `Tic-tac-toe: turns and wins`,
  explanation: `Swap players after each turn. A win is three the same in a line.`,
  guessCode: `p = "X"
p = "O" if p == "X" else "X"
print(p)`,
  guessAnswer: `O`,
  tasks: [
    {
      question: `Start with p = "X". Loop 4 times, printing p and then swapping.`,
      startingCode: ``,
      hint: `Start with p = "X". Loop 4 times, printing p and then swapping.`,
      typedAnswers: ``,
      check: `has("For","While") and words==["x","o","x","o"]`,
    },
    {
      question: `Make win(b) that returns True if the top row matches. Print win(["X","X","X"]) and win(["X","O","X"]).`,
      startingCode: ``,
      hint: `Make win(b) that returns True if the top row matches. Print win(["X","X","X"]) and win(["X","O","X"]).`,
      typedAnswers: ``,
      check: `"win" in functions and has("Return") and words==["true","false"]`,
    },
  ],
},

// ---------- Week 18, Lesson 1 ----------
{
  id: "p3",
  menuName: `Tic-tac-toe: checking lines`,
  title: `Tic-tac-toe: checking lines`,
  explanation: `There are 8 ways to win: 3 rows, 3 columns and 2 corner-to-corner lines. Squares are numbered 0 to 8.`,
  guessCode: `b = ["X","O","O","X","O","O","X","O","X"]
print(b[0] == b[3] == b[6])`,
  guessAnswer: `True: the left column is all X.`,
  tasks: [
    {
      question: `Make b = ["O","X"," "," ","X"," "," ","X","O"]. Print whether squares 1, 4 and 7 match.`,
      startingCode: ``,
      hint: `Make b = ["O","X"," "," ","X"," "," ","X","O"]. Print whether squares 1, 4 and 7 match.`,
      typedAnswers: ``,
      check: `words==["true"] and has("Compare") and has("Subscript")`,
    },
    {
      question: `Make win(b) that checks both corner-to-corner lines. Print win(["X"," "," "," ","X"," "," "," ","X"]).`,
      startingCode: ``,
      hint: `Make win(b) that checks both corner-to-corner lines. Print win(["X"," "," "," ","X"," "," "," ","X"]).`,
      typedAnswers: ``,
      check: `"win" in functions and has("Return") and words==["true"]`,
    },
  ],
},

// ---------- Week 18, Lesson 2 ----------
{
  id: "w18b",
  menuName: `Tic-tac-toe: ties and finish`,
  title: `Tic-tac-toe: finish the game`,
  explanation: `Put it together: show the board, take turns, check all 8 lines, and call a tie after 9 moves. The answer box holds the moves, one per line.`,
  guessCode: `print(len([1,2,3]))`,
  guessAnswer: `3`,
  tasks: [
    {
      question: `Build the game. When someone wins, print "X wins" or "O wins".`,
      startingCode: ``,
      hint: `Build the game. When someone wins, print "X wins" or "O wins".`,
      typedAnswers: `1
4
2
5
3`,
      check: `"x wins" in output.lower() if typed==["1","4","2","5","3"] else "wins" in output or "tie" in output.lower()`,
    },
    {
      question: `Play it again with a full board and no winner. Your game should print "tie".`,
      startingCode: ``,
      hint: `Play it again with a full board and no winner. Your game should print "tie".`,
      typedAnswers: `1
2
3
5
4
6
8
7
9`,
      check: `"tie" in words and "wins" not in words and has("For","While")`,
    },
  ],
},
];
