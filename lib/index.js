import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "香薰机用量";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "diffuser_use",
    description: "香薰机用量：按参数返回香氛精油方案。",
    parameters: {"waterMl":{"type":"number","description":"香薰机水箱水量（毫升），默认200"},"strength":{"type":"string","description":"浓度：淡/中/浓，默认中"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const waterMl = Number(a.waterMl) || 200;
  const strength = a.strength || "中";
  const r = { "淡": 0.03, "中": 0.04, "浓": 0.06 }[strength] || 0.04;
  const drops = Math.max(1, Math.round(waterMl * r));
  const minutes = Math.round(waterMl / 30); // 常见雾化 30ml/h
  return { output: { waterMl, strength, drops, durationMinutes: minutes, note: "香薰机每 100ml 水 3-6 滴；先加水后滴精油；连续开勿超 2 小时。" } };
})(args),
  }));
}

export { apply, inject, name };
