---
slug: do-candlestick-patterns-work
title: Do candlestick patterns work?
description: Do candlestick patterns work? In our test of 88 variants, most famous patterns were too rare to measure and none clearly beat random entry.
query: do candlestick patterns work
pillar: candlestick-patterns
publish: 2026-12-11
reviewed: 16 November 2026
guides: [hammer, bullish-engulfing, confluence, support-and-resistance]
siblings: [which-candlestick-patterns-are-most-common, do-you-need-confirmation-after-a-candlestick-pattern]
value: [data, table, verdict, example]
---

Candlestick patterns work as a way of reading what buyers and sellers just did, but on their own they are weak predictions. In our test of 88 pattern variants against random entries, most famous patterns were too rare to measure in strict form, and none we could measure clearly beat random entry; traders use them as timing tools at levels that already matter, which our test did not measure.

## Two different questions

"Do candlestick patterns work?" usually means one of two things:

1. **Do they describe the market accurately?** Yes, by definition. A [hammer](/hammer/) is a record of a period in which lower prices were rejected. A [bullish engulfing](/bullish-engulfing/) candle is a record of buyers erasing the previous period's selling. Those things happened.
2. **Do they predict what comes next, well enough to trade?** That is a statistical question, and the honest answer is "much less than chart books suggest".

Most of the confusion around candlesticks comes from mixing the two up. A description can be accurate and still tell you little about the future.

## Why chart books look better than reality

Pattern books show examples where the pattern was followed by a big move. That is natural: they are teaching what the pattern looks like. But for every hammer at a major low, there are many hammers in the middle of falls that kept falling. Looking back, we remember the ones that worked. This is hindsight bias, and the only cure is to count every occurrence with a fixed rule, not just the memorable ones.

A second problem is what you compare with. If a market rose 80% over the test period, almost any buy signal looks good. The fair question is not "did price go up after a hammer?" but "did price go up more after a hammer than after a random day?"

## What our test found

We built 45 candlestick detectors and ran them on daily bars for 10 large US stocks and funds (SPY, QQQ, IWM, Apple, Microsoft, Nvidia, Tesla, Amazon, JPMorgan, Exxon), January 2021 to October 2025, the tuning period. Each pattern was traded in its usual direction at the next open, with a 2R target, a 20-day limit, costs on both sides, and two stop rules. That gave 88 variants, of which 10 had the 30 trades needed to assess. The detectors require a real prior trend and an extreme, so they find fewer, cleaner examples than a loose definition. Each was compared with random entries on the same markets, same side, same risk, same quarter.

| Pattern (stop 1 ATR) | Trades | Edge over random entry, R per trade | Label |
|---|---|---|---|
| Doji, short after a rise | 148 | +0.08 | No evidence of an edge |
| Doji, long after a fall | 58 | +0.37 | Exploratory, not a tested result |
| Bearish engulfing | 48 | -0.21 | Exploratory, not a tested result |
| Shooting star | 19 | None published | Too few to measure |
| Bullish engulfing | 18 | None published | Too few to measure |
| Hammer | 13 | None published | Too few to measure |
| Hanging man | 5 | None published | Too few to measure |
| Inverted hammer | 0 | None published | None found in these markets |

After adjusting for the number of variants tried, **no variant passed**. The doji long came closest, but its adjusted p was 0.210 and its 95% range, -0.08 to +0.86, includes zero. The bearish engulfing did worse than random entries. Under our rules a figure needs 30 trades, so the patterns below that line have no result at all. ([How we test](/methods/).)

An earlier run, with looser detectors, picked out the inverted hammer and tweezer tops and re-ran them on 39 other markets. The inverted hammer gave 420 trades and an edge of +0.20R per trade (**exploratory, not a tested result**); tweezer tops gave 215 trades and -0.07R (**no evidence of an edge**). Those figures have not been re-run under the new rule, and the strict detector finds no inverted hammers at all in our first 10 markets, so they describe a looser pattern.

Two more findings:

- **Many famous patterns barely occur.** Even with the gap rule relaxed, our detectors found 4 morning star trades, 11 three white soldiers and no abandoned babies in almost five years on 10 markets.
- **Stop placement mattered as much as the pattern.** For the doji long, the edge was +0.37R with a stop one ATR away and -0.03R with the stop just beyond the pattern, where 62% of trades ended on the entry day.

## Why traders still use them

Our test was deliberately blind. It took every pattern that met the rule, anywhere on the chart. Real traders do not. They look for a pattern at a [support or resistance](/support-and-resistance/) level, after a stretched move, on higher volume, in the direction of the bigger trend. That stacking of reasons is [confluence](/confluence/), and it is the part a mechanical test of the candle alone does not measure.

Seen that way, a candlestick pattern is the last piece of a setup, not the setup itself. The level says "price might turn here". The candle says "price is trying to turn here, now". It gives you a precise moment to act and a natural place for a stop.

## Worked example

This is an illustration with round numbers.

Two traders watch the same stock for six months.

**Trader A** buys every bullish engulfing pattern on the daily chart. Over six months there are eight. Our sample cannot say how those eight will do: under our strict rule, the bullish engulfing produced only 18 trades in almost five years on 10 markets, too few to measure. Trader A is trusting a result nobody has measured.

**Trader B** marks three levels in advance: 120, 112 and 105, each a prior turning point. She only buys a bullish candle pattern that forms within half an average daily range of one of them, after at least five lower closes. In six months, two patterns qualify. Each gets a stop one average range below the signal close and a 2R target.

Trader B's rule is not tested here, so we cannot tell you it works. But it is a different strategy from Trader A's, and our results only describe Trader A's.

## Verdict

Candlestick patterns have not been shown to work as stand-alone predictions: in our tuning-period test, most of the best-known ones were too rare to measure in their strict form, and none of those we could measure clearly beat random entry. They do work as a precise, readable language for what happened at a level you already care about. Traders use them for timing and stop placement. Any rule worth relying on can be tested, with the results measured in R against random entry. The [candlestick patterns guide](/guide/candlestick-patterns/) sets out the full test, and [Which candlestick patterns are most common?](/answers/which-candlestick-patterns-are-most-common/) shows how often each one actually appears.
