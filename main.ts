import { mkdirSync, writeFileSync } from "node:fs";

// How the story works:
//   Setup    — Kirana sells bottled words at a night market: every bottle
//              holds something somebody never got to say (an apology, a
//              prayer, a postponed promise). Customers listen and smile.
//   Constraint — Kirana herself cannot speak. Her voice drowned with her
//              little brother Bayu three years ago, when a wave overturned
//              their boat. She only writes prices on slips of paper.
//   Turn     — a boy arrives with an empty can, wanting his own brother's
//              voice; no such bottle exists. After the market empties,
//              Kirana opens the rearmost bottle, the one labelled with her
//              own name, and Bayu's unsaid words drift out like fireflies.
//   Landing  — hearing him, she answers for the first time in three years
//              with a single word: his name. The thing she sells is the
//              thing she gets back, and the story ends on her speaking.
//
// The text is one fixed string literal: deterministic, no randomness,
// no input, the same output on every run.
function story(): string {
  return "Setiap malam, Kirana membuka lapak kecil di ujung pasar malam. Di meja kayu, ratusan botol kaca berbaris, masing-masing menyimpan kata yang tak sempat terucap: maaf seorang ayah, doa seorang ibu, janji yang tertunda. Orang datang, membayar, lalu menempelkannya ke telinga, tersenyum. Kirana sendiri tidak bisa bicara. Suaranya tenggelam bersama adiknya, Bayu, tiga tahun lalu, ketika ombak membalik perahu mereka. Sejak itu ia hanya menulis harga di kertas. Suatu malam, seorang bocah datang dengan kaleng kosong. \"Aku ingin membeli suara kakakku,\" katanya. \"Ia merantau dan tidak pernah menelepon.\" Kirana menggeleng—tidak ada botol seperti itu. Bocah itu meletakkan kalengnya, pergi. Setelah pasar sepi, Kirana mengambil botol paling belakang—labelnya namanya sendiri—dan membukanya. Suara Bayu melayang keluar seperti kunang-kunang: \"Kak, jangan sedih. Aku masih di sini.\" Kirana menarik napas dan, pertama kali dalam tiga tahun, menjawab, \"Bayu.\"";
}

// The entry gate: /output/entry.txt must be UTF-8, 1-1000 characters,
// and not only whitespace. Check the text before writing it, so a
// violation fails loudly here instead of shipping a bad entry file.
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars === 0) throw new Error("entry is empty");
  if (chars > 1000) {
    throw new Error(`entry is ${chars} characters, over the 1000-character limit`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text !== text.trimEnd()) throw new Error("entry has trailing whitespace");
}

// Write the story to the fixed output path, creating /output first so a
// fresh environment with no such directory still produces the entry file.
function writeEntry(text: string): void {
  validateEntry(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(story());
