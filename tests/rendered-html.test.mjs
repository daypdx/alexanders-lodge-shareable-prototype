import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const routes = [
  "/",
  "/stay-types",
  "/lodge-grounds",
  "/plan-mount-rainier",
  "/history",
  "/availability-contact",
];
const disclosure = "Independent website concept — not the current official website.";
const expectedImageHashes = {
  "01-hero-lodge-at-night.jpg": "a9cb82aa2de0512b81cc4a7246a8f5f1fcf2babe3531070cea59ca2e9ebf1199",
  "02-grounds-patio.jpg": "26762d634e9db3b6eedf786f466e089acec5ce87525b6bb6102a9ec403aa33c6",
  "03-room-dark-wood.jpg": "3f17ff4b4654e564ce6177638fabe189ec811537865d69471e8db66c69884af7",
  "04-tower-and-pond.jpg": "130650b001d8dc93e9184eeb7446e2a9e16296e5fbf9da4344b00d9981b117e5",
  "05-room-window-and-desk.jpg": "1cebbc66c4c49be59626a0e279a47f3423745d7c6782aa266fdb33e6515cc753",
  "06-room-bright-double-bed.jpg": "2c2a6adc26abd2fc628d2d8e8df05be1030a824855e0c5ba26c8212a3f1e1a13",
  "07-suite-loft-and-living.jpg": "4d1e831157fabbfadd326f45b7ffc83baa92788f43e05c2a8f33be2017d244b1",
  "08-breakfast-basket.jpg": "7e74499f2520cf01d3951249c277b9184c36174404d88ffb299fd5d9a58b4d2d",
  "09-breakfast-tray.jpg": "d7a5a8cb2f9492a0c89b16ed67bfcd6d3956007b2be919daa8861b6b4fad6946",
  "10-suite-living-room.jpg": "ee4774f4b94022584956e85a1605fc1b3c17367b5f60205f6e65720c0128737c",
  "11-room-floral-bed.jpg": "f1eb618804dae675e18ad6a904af1deb990d2bfa80758427ed4be19219c4e415",
  "12-hero-lodge-and-mountain.jpg": "90dda266540c4bb39c7c5397125f0385cea5aabc2cc3c55d524ee52259164384",
  "13-grounds-pond.jpg": "ee78289cf169c55943cfce6ed5fa6189bd7b55ac16e98cb14c2b7ec8cfb97ee5",
  "14-full-kitchen.jpg": "741f3eda1542616d6aa9b9d3986191b0bd5d29d61b1af7ae0dfeaba8524b073b",
  "15-winter-lodge-exterior.jpg": "9c1b425338e9f96518f4cb6cdff7514d91fa404b18de62f353c5b2d3fa5a2b82",
  "16-room-two-bed-layout.jpg": "99b9ba16803b6ad3e223c958f0548deee6a948c54fb6a2ec60e36e8f65618ad5",
  "17-tower-interior.jpg": "a0317503164eb342a3a91d996a8d3b1fc171f3bc86ec04f43da31932b5462112",
  "18-forest-trail.jpg": "421ecf0c11e11e763d96ba3f875949cb667140e74184e09a0f72d43ce691005a",
  "19-historic-lodge-photo.jpg": "8a5d66ba5cc42e05ee92dc14e6d6297735ba12b6e8e550dd337cf4a37302e51d",
  "20-lodge-under-construction.jpg": "8ba1b897e78386a37bbdaa63815e9bf741a926ad48ff3f25d8d55fa2954e78c0",
  "21-patio-firepit.jpg": "840af158e752bd94e3295156ba139c04429d96685a3a0cdcaca529005b444724",
  "22-great-room-fireplace.jpg": "b66638742e7c4913a6381e5d008ef3f4a80c50f5b41b9106844180dfd8f3d55d",
};

async function getWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  return (await import(workerUrl.href)).default;
}

async function render(worker, route) {
  return worker.fetch(
    new Request(`http://localhost${route}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("all six routes render with private-prototype safeguards", async () => {
  const worker = await getWorker();
  for (const route of routes) {
    const response = await render(worker, route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.ok(html.split(disclosure).length - 1 >= 2, `${route} disclosure count`);
    assert.match(html, /noindex,nofollow,noarchive,noimageindex/i, route);
    assert.match(html, /<a[^>]+href=["'][.]{1,2}\//i, `${route} relative navigation`);
    assert.doesNotMatch(html, /<(form|input|select|textarea)\b/i, `${route} data-entry UI`);
    assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i, route);
  }
});

test("the booking handoff stays external and no booking UI is simulated", async () => {
  const source = await readFile(new URL("../app/site.tsx", import.meta.url), "utf8");
  assert.match(source, /https:\/\/hotels\.cloudbeds\.com\/reservation\/GJKqRS/);
  assert.doesNotMatch(source, /<form|<input|date picker|payment field/i);
  assert.doesNotMatch(source, /localStorage|sessionStorage|document\.cookie|analytics|tracking pixel/i);
});

test("all 22 approved photographs are present and byte-identical", async () => {
  const imageRoot = new URL("../public/images/", import.meta.url);
  const files = (await readdir(imageRoot)).sort();
  assert.deepEqual(files, Object.keys(expectedImageHashes).sort());
  for (const file of files) {
    const bytes = await readFile(new URL(file, imageRoot));
    const actual = createHash("sha256").update(bytes).digest("hex");
    assert.equal(actual, expectedImageHashes[file], file);
  }
});

test("portable source includes responsive and reduced-motion safeguards", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  const nextConfig = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.match(css, /@media \(max-width: 430px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(readme, /public customer-review prototype/i);
  assert.match(nextConfig, /SITE_BASE_PATH/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
});
