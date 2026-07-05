import fs from "node:fs";
import os from "node:os";
import assert from "node:assert";
import { parse } from "csv-parse";
import { finished } from "node:stream/promises";
import { json } from "body-parser";

const parser = fs
  .createReadStream("C:/documentos/task-api/input.csv")
  .pipe(parse({
    columns: true,
    trim: true,
  }));

for await (const record of parser) {
  console.log("record")
  await fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(record),
  });
}
