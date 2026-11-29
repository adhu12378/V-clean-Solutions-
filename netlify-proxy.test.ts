import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { parse } from "smol-toml";

describe("Netlify reverse proxy", () => {
  const config = parse(readFileSync(new URL("./netlify.toml", import.meta.url), "utf8"));

  it("keeps the custom-domain address using a 200 rewrite, not a redirect", () => {
    const redirects = config["redirects"];
    assert.ok(Array.isArray(redirects));
    assert.equal(redirects.length, 1);
    const rule = redirects[0];
    assert.ok(rule && typeof rule === "object");
    assert.equal(rule["status"], 200);
    assert.equal(rule["from"], "/*");
    assert.equal(rule["to"], "https://vclean-shine-hub.lovable.app/:splat");
    assert.equal(rule["force"], true);
  });

  it("does not deploy a second app server that lacks Cloud credentials", () => {
    const build = config["build"];
    assert.ok(build && typeof build === "object" && !Array.isArray(build));
    assert.equal(build["command"], "mkdir -p netlify-proxy");
    assert.equal(build["publish"], "netlify-proxy");
  });
});