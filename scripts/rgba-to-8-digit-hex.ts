function rgbaToHex(rgba: string) {
  const match = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),\s*(\d+)\)/);
  if (!match) return rgba;

  const [, r, g, b, a] = match;
  return (
    "#" +
    [r, g, b, a].map((v) => parseInt(v).toString(16).padStart(2, "0")).join("")
  );
}

function convertRgbaToHex(obj: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      typeof value === "string" ? rgbaToHex(value) : value,
    ]),
  );
}

console.log("[SCRIPT] Generating hex codes...");

// You can't import from StyleX files,
// so it's just easier to copy/paste the objects over real quick
// console.log("light", convertRgbaToHex(light));
// console.log("dark", convertRgbaToHex(dark));
