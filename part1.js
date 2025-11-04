import fs from "fs";

const data = fs.readFileSync("input.txt", "utf-8").trim().split("\n");


function isSafe(levels) {
  const diffs = [];
  for (let i = 1; i < levels.length; i++) {
    diffs.push(levels[i] - levels[i - 1]);
  }
  const increasing = diffs.every((d) => d >= 1 && d <= 3);
  const decreasing = diffs.every((d) => d <= -1 && d >= -3);
  return increasing || decreasing;
}

const safeCount = data
  .map((line) => line.split(" ").map(Number))
  .filter(isSafe).length;

console.log("Number of safe reports:", safeCount);
