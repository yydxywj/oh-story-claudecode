#!/usr/bin/env node
"use strict";

// 写书流程 · 正文铁律自查
// 用法：node check-rules.js <正文文件路径> [--min 2100] [--max 2800]
// 退出码：0 通过，1 有违规

const fs = require("node:fs");
const path = require("node:path");

const BANNED_WORDS = [
  "猛地", "满脸", "脸色大变", "声音凉凉", "声音劈叉",
  "淡淡", "微微", "缓缓", "顿时", "竟然", "一丝", "一抹",
  "忍不住", "不由得", "瞳孔", "喉结", "指节",
  "落针可闻", "静透了", "空气仿佛凝固", "鸦雀无声",
];

const BANNED_PUNCT = [
  ["、", "顿号"],
  ["——", "破折号"],
  ["；", "分号"],
  ["（", "左括号"],
  ["）", "右括号"],
  ["？！", "混用叹问"],
  ["！？", "混用叹问"],
];

const HIGH_FREQ = ["压", "盯", "僵", "拍"];

function stripWhitespace(s) {
  return s.replace(/\s/g, "");
}

function checkFile(filePath, opts) {
  const text = fs.readFileSync(filePath, "utf8");
  const lines = text.split(/\r?\n/);
  const titleLine = lines.length > 0 ? lines[0] : "";
  const body = lines.slice(1).join("\n");
  const bodyNoWs = stripWhitespace(body);
  const issues = [];

  // 字数
  const count = bodyNoWs.length;
  if (count < opts.min) {
    issues.push({ level: "error", type: "字数", msg: `正文 ${count} 字，低于底线 ${opts.min}` });
  } else if (count > opts.max) {
    issues.push({ level: "error", type: "字数", msg: `正文 ${count} 字，超过顶线 ${opts.max}` });
  }

  // 禁词
  for (const w of BANNED_WORDS) {
    const idx = body.indexOf(w);
    if (idx !== -1) {
      const before = body.slice(0, idx);
      const line = before.split("\n").length;
      issues.push({ level: "error", type: "禁词", msg: `「${w}」第 ${line} 行（共 ${body.split(w).length - 1} 处）` });
    }
  }

  // 标点
  for (const [ch, name] of BANNED_PUNCT) {
    const n = body.split(ch).length - 1;
    if (n > 0) {
      issues.push({ level: "error", type: "标点", msg: `${name}「${ch}」出现 ${n} 次` });
    }
  }

  // 高频词提示（不报错，只提醒）
  for (const w of HIGH_FREQ) {
    const n = body.split(w).length - 1;
    if (n >= 3) {
      issues.push({ level: "warn", type: "高频", msg: `「${w}」出现 ${n} 次，检查是否重复` });
    }
  }

  return { file: filePath, count, issues };
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
    process.stdout.write(
      "用法: node check-rules.js <正文文件> [--min 2100] [--max 2800]\n" +
      "检查：字数、禁词、标点、高频词。\n"
    );
    return 0;
  }

  let file = null;
  let min = 2100;
  let max = 2800;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--min") min = parseInt(args[++i], 10);
    else if (args[i] === "--max") max = parseInt(args[++i], 10);
    else if (!file) file = args[i];
  }

  if (!file || !fs.existsSync(file)) {
    process.stdout.write(`文件不存在: ${file}\n`);
    return 2;
  }

  const r = checkFile(file, { min, max });
  const errors = r.issues.filter((i) => i.level === "error");
  const warns = r.issues.filter((i) => i.level === "warn");

  process.stdout.write(`【${path.basename(r.file)}】\n`);
  process.stdout.write(`字数: ${r.count}（区间 ${min}–${max}）\n`);

  if (errors.length === 0 && warns.length === 0) {
    process.stdout.write("全部通过\n");
    return 0;
  }

  for (const i of errors) process.stdout.write(`[必改] ${i.type}: ${i.msg}\n`);
  for (const i of warns) process.stdout.write(`[提醒] ${i.type}: ${i.msg}\n`);

  return errors.length > 0 ? 1 : 0;
}

process.exit(main());
