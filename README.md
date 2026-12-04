# Cerita Pendek Terbaik untuk Animasi AI

[![make.fun](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Tienne0809/cerita-pendek-entry/rank.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Tienne0809/cerita-pendek-entry/reward.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

An entry for the [make.fun](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) bounty "Cerita Pendek Terbaik untuk Animasi AI": one original Indonesian short story, under 1000 characters, written by a small deterministic program and put head to head against the other entries by an AI story-editor judge.

## Run

```sh
node main.ts
```

The program takes no arguments and reads no input. It creates `/output`
if needed and writes the story, exactly as quoted below, to
`/output/entry.txt` — the same bytes on every run.

## How it works

The story runs on one image: a night-market stall where glass bottles hold
words people never got to say — an apology, a prayer, a postponed promise.
The seller, Kirana, cannot speak herself: her voice drowned with her little
brother Bayu three years ago, when a wave overturned their boat. A boy
arrives with an empty can, wanting his own brother's voice; no such bottle
exists. After the market empties, Kirana opens the rearmost bottle, the one
labelled with her own name, and Bayu's unsaid words drift out like
fireflies. Hearing him, she answers for the first time in three years with
a single word — his name. The thing she sells is the thing she gets back.

The story itself is stored as one fixed string literal returned by
`story()` in `main.ts`; with no randomness and no input, the entry is
fully deterministic.

## The story

> Setiap malam, Kirana membuka lapak kecil di ujung pasar malam. Di meja kayu, ratusan botol kaca berbaris, masing-masing menyimpan kata yang tak sempat terucap: maaf seorang ayah, doa seorang ibu, janji yang tertunda. Orang datang, membayar, lalu menempelkannya ke telinga, tersenyum. Kirana sendiri tidak bisa bicara. Suaranya tenggelam bersama adiknya, Bayu, tiga tahun lalu, ketika ombak membalik perahu mereka. Sejak itu ia hanya menulis harga di kertas. Suatu malam, seorang bocah datang dengan kaleng kosong. "Aku ingin membeli suara kakakku," katanya. "Ia merantau dan tidak pernah menelepon." Kirana menggeleng—tidak ada botol seperti itu. Bocah itu meletakkan kalengnya, pergi. Setelah pasar sepi, Kirana mengambil botol paling belakang—labelnya namanya sendiri—dan membukanya. Suara Bayu melayang keluar seperti kunang-kunang: "Kak, jangan sedih. Aku masih di sini." Kirana menarik napas dan, pertama kali dalam tiga tahun, menjawab, "Bayu."

## Layout

- `main.ts` — the entrypoint; writes the single short story to `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the claim file naming the entry wallet.
