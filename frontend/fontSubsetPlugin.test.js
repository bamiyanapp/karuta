import { describe, expect, it } from "vitest";
import { filterFontFaceCss, parseUnicodeRange } from "./fontSubsetPlugin.js";

const css = [
  "@font-face { font-family: 'X'; src: url(./a.woff2); unicode-range: U+4e00-4e20; }",
  "@font-face { font-family: 'X'; src: url(./b.woff2); unicode-range: U+9fff; }",
  "@font-face { font-family: 'X'; src: url(./c.woff2); unicode-range: U+3042; }",
  "@font-face { font-family: 'X'; src: url(./d.woff2); }",
].join("\n");

describe("parseUnicodeRange", () => {
  it("範囲・単一・ワイルドカードを変換する", () => {
    expect(parseUnicodeRange("U+4e00-4e20,U+9fff,U+30??")).toEqual([
      [0x4e00, 0x4e20],
      [0x9fff, 0x9fff],
      [0x3000, 0x30ff],
    ]);
  });
});

describe("filterFontFaceCss", () => {
  it("使われる文字を含むブロックだけを残す", () => {
    const result = filterFontFaceCss(css, new Set(["一".codePointAt(0)]));
    expect(result).toContain("a.woff2");
    expect(result).not.toContain("b.woff2");
  });

  it("かなは常時含める範囲として、使われていなくても残す", () => {
    const result = filterFontFaceCss(css, new Set());
    expect(result).toContain("c.woff2");
    expect(result).not.toContain("a.woff2");
  });

  it("unicode-rangeの無いブロックは残す", () => {
    expect(filterFontFaceCss(css, new Set())).toContain("d.woff2");
  });
});
