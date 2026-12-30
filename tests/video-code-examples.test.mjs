import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./support/load-typescript.mjs";
import { model } from "./fixtures/models.mjs";

const { codeExamplesForModel } = loadTypeScript("lib/models/code-examples.ts");
const code = codeExamplesForModel(model("video-one", "video")).find(
  (example) => example.id === "video-poll-python",
).code;

test("video Python example checks creation status before parsing the task", () => {
  assert.match(code, /response = requests\.post\([^\n]*\n[^\n]*\)\nresponse\.raise_for_status\(\)\ntask = response\.json\(\)/);
});

test("video Python example checks polling status before parsing the task", () => {
  assert.match(code, /    response = requests\.get\([^\n]*\n[^\n]*\)\n    response\.raise_for_status\(\)\n    task = response\.json\(\)/);
});

test("video Python example checks download status before writing the file", () => {
  assert.match(code, /video = requests\.get\([^\n]*\n[^\n]*\)\nvideo\.raise_for_status\(\)\nopen\("output\.mp4", "wb"\)\.write\(video\.content\)/);
});
