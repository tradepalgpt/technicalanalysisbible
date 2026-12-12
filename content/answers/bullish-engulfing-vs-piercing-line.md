---
slug: bullish-engulfing-vs-piercing-line
title: "Bullish engulfing vs piercing line: which is stronger?"
description: The bullish engulfing is usually ranked stronger than the piercing line. How they differ, how often each appears, and what our test found.
query: bullish engulfing vs piercing line which is stronger
pillar: candlestick-patterns
publish: 2026-12-14
reviewed: 16 November 2026
guides: [bullish-engulfing, piercing-line, price-gaps]
siblings: [what-is-a-harami-and-how-do-you-trade-it, do-candlestick-patterns-work]
value: [data, table, example, verdict]
---

The bullish engulfing is usually ranked the stronger of the two, because its second candle closes above the whole of the first candle's body, while a piercing line only reaches past the midpoint. In practice the engulfing is also more common, but under our strict detectors neither appeared often enough on our test markets to measure.

## How they differ

Both are two-candle bullish reversal patterns after a fall. Both start with a red candle. The difference is how far the second, green candle gets.

A [bullish engulfing](/bullish-engulfing/) pattern: the green body completely covers the red body. It opens at or below the red close and closes above the red open. In one period, buyers wiped out all of the previous period's selling and more.

A [piercing line](/piercing-line/): the green candle opens below the red candle's low (some sources say below its close), then closes above the midpoint of the red body but below its open. Buyers recovered more than half the previous period's selling, but not all of it.

| | Bullish engulfing | Piercing line |
|---|---|---|
| Second candle opens | At or below the first close | Below the first low (classic) or close |
| Second candle closes | Above the first open | Above the first body's midpoint, below its open |
| How much selling is erased | All of it | Over half |
| Needs a gap? | Not by most definitions | Yes, in the classic version |
| Usual ranking | Stronger | Weaker |
| Our test, 10 US markets | 18 trades: too few to measure | 5 trades: too few to measure |

The usual ranking makes sense. A pattern that erases all the selling shows more buying power than one that erases half. If the green candle in a piercing line had kept going, it would have become an engulfing pattern.

## The gap problem

The classic piercing line needs the green candle to open below the red candle's low: a [price gap](/price-gaps/) down, followed by a strong recovery. That is common on stocks, which reopen each morning at a fresh price. It is rare on forex and crypto, where each candle usually opens at the previous close. On those markets traders either relax the rule (opening below the close is enough) or rarely see the pattern at all.

The engulfing pattern, by most definitions, only needs the green candle to open at or below the red close. On a 24-hour market that happens all the time. So the two patterns are not only different in strength; they are different in how often they are possible.

## What our test found

Daily bars for 10 US stocks and funds (SPY, QQQ, IWM, Apple, Microsoft, Nvidia, Tesla, Amazon, JPMorgan, Exxon), January 2021 to October 2025, tuning period. Entry at the next open, 2R target, 20-day limit, costs both ways, compared with random entries in the same markets and quarters. Our detectors require a real prior trend and an extreme, so they find fewer, cleaner examples than a loose definition.

- **Bullish engulfing:** 18 trades in almost five years, with either stop.
- **Piercing line:** 5 trades in almost five years.

Under our rules, fewer than 30 trades means no figure is published, so we have none for either.

([How we test](/methods/).)

So the honest answer to "which is stronger?" from our data is: neither was common enough on these markets to measure. The engulfing appeared more than three times as often as the piercing line. The comparison page for these two patterns covers shape and psychology; this count is the part it does not have.

One more detail comes from the mirror pattern, the bearish engulfing, which did appear often enough (48 trades). With the stop just beyond the pattern, 23% of its trades ended on the entry day, against 31% with the one-ATR stop. That is the reverse of what we saw on the doji. An engulfing pattern's extreme is the farther of two candles, so a stop beyond it is usually wider and sits outside the next day's noise. Neither stop did better than random entries: -0.05R and -0.21R per trade, exploratory, on fewer than 100 trades.

## Worked example

This is an illustration with round numbers, not a real trade.

Day 1: a stock opens at 52, closes at 50. Red body from 52 to 50, midpoint 51.

**Engulfing version.** Day 2 opens at 49.80 and closes at 52.40, above the red open. A trader buys at the next open, 52.50, with a stop below the two-candle low of 49.50 at 49.40. Risk: 3.10. Target 2R: 58.70.

**Piercing version.** Day 2 opens at 49.30, below Day 1's low of 49.50, and closes at 51.40, above the 51 midpoint but below 52. A trader buys at 51.50 with a stop at 49.20. Risk: 2.30. Target 2R: 56.10.

The engulfing entry is higher and its risk larger, because the pattern itself already contains more of the move.

## Verdict

By definition the bullish engulfing is the stronger pattern: it erases all of the prior selling. Under our strict detectors neither was common enough on these 10 markets to measure in our tuning-period test: 18 bullish engulfing trades and 5 piercing line trades in almost five years. Traders who use them choose on location and context, not on which name sounds stronger. If the second candle is small and sits inside the first, you have a different pattern: see [What is a harami and how do you trade it?](/answers/what-is-a-harami-and-how-do-you-trade-it/). The [candlestick patterns guide](/guide/candlestick-patterns/) covers all the two-candle patterns.
