import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "site");
const routes = [
  { request: "/", output: "index.html", depth: "." },
  { request: "/stay-types", output: "stay-types/index.html", depth: ".." },
  { request: "/lodge-grounds", output: "lodge-grounds/index.html", depth: ".." },
  { request: "/plan-mount-rainier", output: "plan-mount-rainier/index.html", depth: ".." },
  { request: "/history", output: "history/index.html", depth: ".." },
  { request: "/availability-contact", output: "availability-contact/index.html", depth: ".." },
];

await rm(output, { recursive: true, force: true });
await mkdir(join(output, "assets"), { recursive: true });
await cp(join(root, "public", "images"), join(output, "images"), { recursive: true });

const cssDirectory = join(root, "dist", "client", "_next", "static", "css");
const cssFiles = (await readdir(cssDirectory)).filter((file) => file.endsWith(".css"));
if (cssFiles.length !== 1) throw new Error(`Expected one compiled stylesheet, found ${cssFiles.length}`);
await cp(join(cssDirectory, cssFiles[0]), join(output, "assets", "site.css"));

const workerUrl = pathToFileURL(join(root, "dist", "server", "index.js"));
workerUrl.searchParams.set("export", `${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

for (const route of routes) {
  const response = await worker.fetch(
    new Request(`https://prototype.local${route.request}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  if (response.status !== 200) throw new Error(`${route.request} rendered with status ${response.status}`);
  let html = await response.text();
  html = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b(?=[^>]*rel=["'](?:preload|modulepreload)["'])[^>]*>/gi, "")
    .replace(/<link\b(?=[^>]*href=["'][^"']*_next\/static\/css\/[^"']+["'])[^>]*>/gi, "")
    .replace("</head>", `<link rel="stylesheet" href="${route.depth}/assets/site.css"></head>`);
  const target = join(output, route.output);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
}

await writeFile(join(output, ".nojekyll"), "", "utf8");
await writeFile(join(output, "404.html"), await readFile(join(output, "index.html"), "utf8"), "utf8");

for (const route of routes) {
  const html = await readFile(join(output, route.output), "utf8");
  if (/<script\b/i.test(html) || /_next\//i.test(html)) throw new Error(`${route.output} contains a runtime-only asset`);
  if (!html.includes(`${route.depth}/assets/site.css`)) throw new Error(`${route.output} is missing its stylesheet`);
  if (html.split("Independent website concept — not the current official website.").length - 1 !== 2) {
    throw new Error(`${route.output} is missing a required disclosure`);
  }
}
const exportedImages = (await readdir(join(output, "images"))).filter((file) => file.endsWith(".jpg"));
if (exportedImages.length !== 22) throw new Error(`Expected 22 exported images, found ${exportedImages.length}`);

console.log(`Exported and validated ${routes.length} routes and ${exportedImages.length} images in ${output}`);
