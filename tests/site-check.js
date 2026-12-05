const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const html = read("index.html");
const questionsSource = read("questions.js");
const appSource = read("app.js");
const styles = read("styles.css");
const schema = read("supabase/schema.sql");

for (const file of [
  "index.html",
  "styles.css",
  "questions.js",
  "app.js",
  "image-data.js",
  "supabase.js",
  "supabase/schema.sql",
  "supabase/migrations/20261205_admin_email.sql",
  "supabase/migrations/20261205_unique_nickname.sql",
  "law-school-logo.png",
  "law-school-emblem.jpg",
  "qrcode-generator.js"
]) {
  assert.ok(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);
}

assert.match(html, /id="main-content"/);
assert.match(html, /src="\.\/image-data\.js"/);
assert.match(html, /src="\.\/supabase\.js"/);
assert.match(html, /src="\.\/questions\.js"/);
assert.match(html, /src="\.\/qrcode-generator\.js"/);
assert.match(html, /src="\.\/app\.js"/);
assert.match(html, /href="\.\/styles\.css"/);
assert.match(appSource, /#\/home/);
assert.match(appSource, /#\/screen/);
assert.match(appSource, /#\/admin/);
assert.match(appSource, /signInAnonymously/);
assert.match(appSource, /rpc\("public_stats"\)/);
assert.match(appSource, /rpc\("draw_winners"/);
assert.match(appSource, /该昵称已被使用/);
assert.match(appSource, /isMobileClient/);
assert.match(appSource, /丁未羊年/);
assert.match(appSource, /3698540483@qq\.com/);
assert.match(styles, /@media \(max-width: 620px\)/);
assert.match(styles, /prefers-reduced-motion/);
assert.doesNotMatch(appSource, /\.\/assets\//, "Runtime asset paths should not depend on the assets subdirectory");
assert.match(schema, /enable row level security/i);
assert.match(schema, /create policy "users_select_own_or_admin"/i);
assert.match(schema, /create policy "answers_select_own_or_admin"/i);
assert.match(schema, /function public\.draw_winners/i);
assert.match(schema, /function public\.upsert_profile/i);
assert.match(schema, /users_nickname_unique/i);
assert.match(read("supabase/migrations/20261205_unique_nickname.sql"), /users_nickname_unique/i);
assert.match(read("supabase/migrations/20261205_admin_email.sql"), /3698540483@qq\.com/i);

const sandbox = { window: {} };
vm.runInNewContext(questionsSource, sandbox, { filename: "questions.js" });
const questions = sandbox.window.APP_QUESTIONS;
vm.runInNewContext(read("image-data.js"), sandbox, { filename: "image-data.js" });

assert.match(sandbox.window.SITE_IMAGES.logo, /^data:image\/png;base64,/);
assert.match(sandbox.window.SITE_IMAGES.emblem, /^data:image\/jpeg;base64,/);

assert.ok(Array.isArray(questions), "Question bank should be an array");
assert.equal(questions.length, 50, "Question bank should contain 50 questions");
assert.equal(new Set(questions.map((question) => question.id)).size, questions.length, "Question IDs must be unique");

for (const question of questions) {
  assert.match(question.id, /^q\d{3}$/);
  assert.ok(["single", "judge"].includes(question.type), `Unsupported type: ${question.id}`);
  assert.ok(question.stem.length > 0, `Missing stem: ${question.id}`);
  assert.ok(Array.isArray(question.options) && question.options.length >= 2, `Missing options: ${question.id}`);
  assert.ok(
    question.options.some((option) => option.key === question.correctAnswer),
    `Correct answer must be present in options: ${question.id}`
  );
}

new Function(appSource);

const qrcode = require(path.join(root, "qrcode-generator.js"));
const qr = qrcode(0, "M");
qr.addData("https://18931226mzd.github.io/new/#/home", "Byte");
qr.make();
assert.ok(qr.getModuleCount() >= 21, "QR code matrix should be generated");
assert.match(qr.createSvgTag({ cellSize: 7, margin: 4, scalable: true }), /<svg/);

console.log(
  `Cloud site checks passed: ${questions.length} questions, Supabase RLS schema, QR generation, and all local assets are present.`
);
