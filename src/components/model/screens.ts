import type { Draw } from "./kit";

/** Simple example screens for the illustrations. They are not copies of client systems. */
const GREEN = "#0f7a58";
const INK = "#10201b";
const GREY = "#6b7a74";
const LINE = "#dbe2de";

const font = (px: number, weight = 500) => `${weight} ${px}px ${getComputedStyle(document.body).fontFamily}`;

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, px: number, color = INK, weight = 500, align: CanvasTextAlign = "left") {
  ctx.font = font(px, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(value, x, y);
}

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string, r = 10) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function app(ctx: CanvasRenderingContext2D, w: number, h: number, title: string) {
  rect(ctx, 0, 0, w, h, "#f5f7f6", 0);
  rect(ctx, 0, 0, w, 84, "#ffffff", 0);
  rect(ctx, 32, 24, 36, 36, GREEN, 8);
  text(ctx, title, 88, 54, 32, INK, 600);
}

const table =
  (title: string, rows: [string, string, boolean][]): Draw =>
  (ctx, w, h) => {
    app(ctx, w, h, title);
    rows.forEach(([name, state, done], i) => {
      const y = 112 + i * 104;
      rect(ctx, 32, y, w - 64, 88, "#ffffff");
      rect(ctx, 56, y + 20, 48, 48, done ? "#d5ebe2" : LINE, 24);
      text(ctx, name, 128, y + 55, 30);
      rect(ctx, w - 280, y + 20, 216, 48, done ? GREEN : LINE, 24);
      text(ctx, state, w - 172, y + 54, 26, done ? "#fff" : INK, 600, "center");
    });
  };

export const adminQueue = table("Admin console", [
  ["Photo review", "Approved", true],
  ["Reported message", "In review", false],
  ["New event", "Approved", true],
  ["Verification", "In review", false],
  ["Support request", "Answered", true],
]);

export const eventList = table("Upcoming events", [
  ["Wedding dinner", "Confirmed", true],
  ["Office lunch", "Confirmed", true],
  ["Birthday party", "New", false],
  ["Annual meet", "Confirmed", true],
  ["Tasting", "New", false],
]);

export const orders = table("Gift orders", [
  ["Welcome kits", "Packed", true],
  ["Festival hampers", "New", false],
  ["Award gifts", "Delivered", true],
  ["Client gifts", "Packed", true],
  ["Team mugs", "New", false],
]);

/** What the builder's monitor shows at each of the four steps. */
export const builder = [
  table("What we agreed", [
    ["Take orders online", "Agreed", true],
    ["Owner sees every sale", "Agreed", true],
    ["Staff see their own work", "Agreed", true],
    ["Monthly report", "Discussing", false],
  ]),
  table("Working screens", [
    ["Sign in", "Ready", true],
    ["Orders", "Ready", true],
    ["Stock", "Ready", true],
    ["Monthly report", "Building", false],
  ]),
  table("Going live", [
    ["Tests", "Passed", true],
    ["Server", "Running", true],
    ["Secure address", "Working", true],
    ["Your site", "Live", true],
  ]),
  table("After launch", [
    ["Slow report", "Fixed", true],
    ["Question from staff", "Answered", true],
    ["New filter", "Added", true],
    ["Next idea", "Planned", false],
  ]),
];

export const shop =
  (title: string): Draw =>
  (ctx, w, h) => {
    app(ctx, w, h, title);
    const colors = ["#27405e", "#0f7a58", "#b4552f", "#c9a24a", "#7a5a86", "#4f7f57"];
    const cw = (w - 128) / 3;
    const ch = (h - 84 - 96) / 2;
    colors.forEach((color, i) => {
      const x = 32 + (i % 3) * (cw + 32);
      const y = 116 + Math.floor(i / 3) * (ch + 32);
      rect(ctx, x, y, cw, ch, "#ffffff");
      const s = ch * 0.42;
      const bx = x + cw / 2 - s / 2;
      const by = y + ch * 0.16;
      rect(ctx, bx, by, s, s, color, 6);
      rect(ctx, bx + s * 0.43, by, s * 0.14, s, "#f1e4bf", 0);
      rect(ctx, bx, by + s * 0.3, s, s * 0.14, "#f1e4bf", 0);
      rect(ctx, x + 24, y + ch - 66, cw * 0.55, 16, "#b9c5bf", 8);
      rect(ctx, x + 24, y + ch - 38, cw * 0.3, 14, LINE, 7);
      rect(ctx, x + cw - 90, y + ch - 66, 66, 42, GREEN, 21);
    });
  };

export const till: Draw = (ctx, w, h) => {
  app(ctx, w, h, "Bill");
  ["Rice 5 kg", "Cooking oil", "Tea", "Biscuits"].forEach((item, i) => {
    const y = 166 + i * 78;
    text(ctx, item, 40, y, 34);
    text(ctx, ["350", "180", "120", "50"][i], w - 40, y, 34, INK, 500, "right");
    rect(ctx, 40, y + 24, w - 80, 2, LINE, 0);
  });
  rect(ctx, 32, h - 238, w - 64, 206, GREEN, 16);
  text(ctx, "Total", 64, h - 118, 40, "#d5ebe2");
  text(ctx, "₹700", w - 64, h - 108, 84, "#fff", 600, "right");
};

const status = (ctx: CanvasRenderingContext2D, w: number) => {
  text(ctx, "9:41", 40, 56, 28, INK, 600);
  rect(ctx, w / 2 - 70, 24, 140, 38, INK, 19);
};

export const paid: Draw = (ctx, w, h) => {
  rect(ctx, 0, 0, w, h, "#ffffff", 0);
  status(ctx, w);
  rect(ctx, w / 2 - 110, h * 0.27, 220, 220, GREEN, 110);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 26;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(w / 2 - 50, h * 0.27 + 114);
  ctx.lineTo(w / 2 - 12, h * 0.27 + 152);
  ctx.lineTo(w / 2 + 56, h * 0.27 + 72);
  ctx.stroke();
  text(ctx, "Payment received", w / 2, h * 0.56, 44, INK, 600, "center");
  text(ctx, "₹700", w / 2, h * 0.65, 72, GREEN, 600, "center");
};

export const nearby: Draw = (ctx, w, h) => {
  rect(ctx, 0, 0, w, h, "#e7ede9", 0);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 34;
  for (const [a, b, c, d] of [
    [0, 330, w, 250],
    [0, 720, w, 820],
    [150, 0, 210, h],
    [w, 420, 330, h],
  ]) {
    ctx.beginPath();
    ctx.moveTo(a, b);
    ctx.lineTo(c, d);
    ctx.stroke();
  }
  rect(ctx, 250, 420, 190, 210, "#c9dccf", 24);
  for (const [x, y] of [[130, 420], [400, 300], [300, 740], [460, 640]]) {
    ctx.fillStyle = GREEN;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.moveTo(x - 26, y + 14);
    ctx.lineTo(x, y + 62);
    ctx.lineTo(x + 26, y + 14);
    ctx.fill();
    rect(ctx, x - 11, y - 11, 22, 22, "#fff", 11);
  }
  rect(ctx, 0, 0, w, 170, "#ffffff", 0);
  status(ctx, w);
  text(ctx, "Nearby", 40, 138, 48, INK, 600);
  rect(ctx, 32, h - 220, w - 64, 180, "#ffffff", 28);
  text(ctx, "Coffee meet-up", 68, h - 144, 38, INK, 600);
  text(ctx, "Today, 1.2 km away", 68, h - 92, 32, GREY);
};

export const booking: Draw = (ctx, w, h) => {
  rect(ctx, 0, 0, w, h, "#ffffff", 0);
  status(ctx, w);
  text(ctx, "Book a visit", 40, 160, 52, INK, 600);
  ["Name", "Doctor", "Day"].forEach((label, i) => {
    const y = 236 + i * 170;
    text(ctx, label, 40, y, 30, GREY);
    rect(ctx, 40, y + 22, w - 80, 96, "#eef1ef", 16);
    rect(ctx, 68, y + 60, [220, 260, 170][i], 20, "#a9b8b1", 10);
  });
  rect(ctx, 40, h - 260, w - 80, 116, GREEN, 20);
  text(ctx, "Confirm", w / 2, h - 188, 42, "#fff", 600, "center");
};

export const compliance: Draw = (ctx, w, h) => {
  app(ctx, w, h, "Compliance overview");
  rect(ctx, 32, 112, w * 0.6, h - 144, "#ffffff");
  text(ctx, "Emissions by month", 64, 164, 28, GREY);
  const base = h - 80;
  const values = [0.86, 0.78, 0.8, 0.66, 0.6, 0.52, 0.47, 0.4];
  const bw = (w * 0.6 - 96) / values.length;
  values.forEach((v, i) => rect(ctx, 64 + i * bw, base - v * 330, bw - 18, v * 330, i > 3 ? GREEN : "#b9c5bf", 6));
  ctx.setLineDash([16, 12]);
  ctx.strokeStyle = "#b4552f";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(56, base - 235);
  ctx.lineTo(w * 0.6 + 10, base - 235);
  ctx.stroke();
  ctx.setLineDash([]);
  text(ctx, "Limit", w * 0.6 + 4, base - 250, 26, "#b4552f", 600, "right");
  ["Air", "Water", "Waste", "Energy"].forEach((name, i) => {
    const y = 112 + i * ((h - 144 + 20) / 4);
    rect(ctx, w * 0.6 + 56, y, w * 0.4 - 88, (h - 144 + 20) / 4 - 20, "#ffffff");
    text(ctx, name, w * 0.6 + 88, y + 72, 32);
    rect(ctx, w - 204, y + 36, 136, 50, i === 2 ? LINE : GREEN, 25);
    text(ctx, i === 2 ? "Check" : "OK", w - 136, y + 71, 27, i === 2 ? INK : "#fff", 600, "center");
  });
};
