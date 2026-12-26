// Runs his Python in the background, so a stuck loop cannot freeze the page.
function backgroundWorker() {
  const PYTHON = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

  // This part is Python. It runs the code, then tests the "check" from lessons.js.
  const CHECKER = String.raw`
import io, ast, tokenize, contextlib

def run(code, typed):
    class Output(io.StringIO):
        def write(self, text):
            if self.tell() > 4000:
                raise RuntimeError("Too much printing")
            return super().write(text)

    output, error = Output(), ""
    answers = iter(typed)

    def fake_input(question=""):
        answer = next(answers, None)
        if answer is None:
            raise EOFError("Add more answers in the answer box")
        output.write(str(question) + answer + "\n")
        return answer

    try:
        with contextlib.redirect_stdout(output):
            exec(code, {"input": fake_input})
    except BaseException as problem:
        error = type(problem).__name__ + ": " + str(problem)
    return output.getvalue(), error

def passes(check, code, typed, output):
    nodes = list(ast.walk(ast.parse(code)))
    prints = [n for n in nodes if isinstance(n, ast.Call) and getattr(n.func, "id", "") == "print"]
    facts = {
        "code": code,
        "typed": typed,
        "output": output,
        "lines": [line for line in output.splitlines() if line.strip()],
        "words": "".join(c for c in output.lower() if c.isalnum() or c.isspace()).split(),
        "nodes": nodes,
        "prints": prints,
        "assigned": [n.id for n in nodes if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)],
        "printed": [n.id for p in prints for n in ast.walk(p) if isinstance(n, ast.Name) and n.id != "print"],
        "functions": [n.name for n in nodes if isinstance(n, ast.FunctionDef)],
        "adds": any(isinstance(n, ast.BinOp) and isinstance(n.op, ast.Add) for n in nodes),
        "has_comment": any(t.type == tokenize.COMMENT and t.string.strip("# ")
                           for t in tokenize.generate_tokens(io.StringIO(code).readline)),
        "has": lambda *kinds: any(type(n).__name__ in kinds for n in nodes),
    }
    try:
        return bool(eval(check, facts))
    except Exception:  # wrong output can break a check; count it as "not yet"
        return False

def grade(code, typed_text, check):
    typed = typed_text.split()
    output, error = run(code, typed)
    return [output, error, not error and passes(check, code, typed, output)]
`;

  importScripts(PYTHON + "pyodide.js");
  const ready = loadPyodide().then((python) => {
    python.runPython(CHECKER);
    postMessage({ ready: true });
    return python;
  });

  onmessage = async (event) => {
    const python = await ready;
    const { code, typed, check } = event.data;
    const grade = python.globals.get("grade");
    const result = grade(code, typed, check);
    const [output, error, passed] = result.toJs();
    result.destroy();
    grade.destroy();
    postMessage({ output, error, passed });
  };
}
