import { generateURLPermutations } from "./crawl-redis";

describe("generateURLPermutations", () => {
  it("generates permutations correctly", () => {
    const bareHttps = generateURLPermutations("https://zeeekh35k.github.io/firecrawl").map(
      x => x.href,
    );
    expect(bareHttps.length).toBe(12);
    expect(bareHttps.includes("https://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttps.includes("https://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(bareHttps.includes("https://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(bareHttps.includes("https://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttps.includes("https://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(
      true,
    );
    expect(bareHttps.includes("https://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(
      true,
    );
    expect(bareHttps.includes("http://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttps.includes("http://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(bareHttps.includes("http://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(bareHttps.includes("http://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttps.includes("http://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(
      true,
    );
    expect(bareHttps.includes("http://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);

    const bareHttp = generateURLPermutations("http://zeeekh35k.github.io/firecrawl").map(
      x => x.href,
    );
    expect(bareHttp.length).toBe(12);
    expect(bareHttp.includes("https://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttp.includes("https://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(bareHttp.includes("https://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(bareHttp.includes("https://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttp.includes("https://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(
      true,
    );
    expect(bareHttp.includes("https://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(bareHttp.includes("http://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttp.includes("http://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(bareHttp.includes("http://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(bareHttp.includes("http://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(bareHttp.includes("http://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(bareHttp.includes("http://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);

    const wwwHttps = generateURLPermutations("https://www.zeeekh35k.github.io/firecrawl").map(
      x => x.href,
    );
    expect(wwwHttps.length).toBe(12);
    expect(wwwHttps.includes("https://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttps.includes("https://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttps.includes("https://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(wwwHttps.includes("https://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttps.includes("https://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(
      true,
    );
    expect(wwwHttps.includes("https://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(wwwHttps.includes("http://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttps.includes("http://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttps.includes("http://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(wwwHttps.includes("http://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttps.includes("http://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttps.includes("http://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);

    const wwwHttp = generateURLPermutations("http://www.zeeekh35k.github.io/firecrawl").map(
      x => x.href,
    );
    expect(wwwHttp.length).toBe(12);
    expect(wwwHttp.includes("https://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttp.includes("https://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttp.includes("https://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(wwwHttp.includes("https://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttp.includes("https://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttp.includes("https://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(wwwHttp.includes("http://zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttp.includes("http://zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttp.includes("http://zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
    expect(wwwHttp.includes("http://www.zeeekh35k.github.io/firecrawl/")).toBe(true);
    expect(wwwHttp.includes("http://www.zeeekh35k.github.io/firecrawl/index.html")).toBe(true);
    expect(wwwHttp.includes("http://www.zeeekh35k.github.io/firecrawl/index.php")).toBe(true);
  });
});
