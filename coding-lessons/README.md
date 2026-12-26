# Coding Lessons

Upload everything inside `website/` to one folder on your site. It needs a web
address: double-clicking `index.html` may not work. Do not upload `ANSWERS.md`.

| To change | Edit |
|---|---|
| Lesson text, tasks, checks | `website/lessons.js` |
| Colors, fonts, spacing | `website/style.css` |
| Buttons, points, time limit | `website/app.js` |
| How Python runs and is checked | `website/python-runner.js` |

## Editing a lesson
Text sits between backticks and can span several lines. Do not type a backtick
or `${` inside it. Change one thing, refresh the page, and test it.
If the whole page goes blank, a quote, comma or bracket is probably missing
(press F12 and read the Console).

## Writing a check
A check is one Python expression that is true when he passes. It can use:

- `words`: output in lowercase without punctuation, e.g. `words == ["hello", "world"]`
- `lines`: non-blank output lines, e.g. `len(lines) >= 3`
- `output`, `code`: the full text
- `typed`: the input answers
- `has("For")`: the code uses that Python construct (`If`, `While`, `List`...)
- `assigned`, `printed`, `functions`: variable and function names
- `adds`, `has_comment`: True or False
