---
slug: which-candlestick-patterns-are-most-common
title: Which candlestick patterns are most common?
description: Under strict definitions the doji is by far the most common candlestick pattern. A ranked count from our detectors on 10 US markets.
query: most common candlestick patterns
pillar: candlestick-patterns
publish: 2027-01-15
reviewed: 16 November 2026
guides: [doji, bearish-engulfing, hammer, shooting-star]
siblings: [how-many-candlestick-patterns-are-there, do-candlestick-patterns-work]
value: [data, table, verdict]
---

Under strict definitions, the doji is by far the most common candlestick pattern, followed at a distance by the bearish engulfing and the marubozu. On our detectors' count over almost five years of daily bars on 10 US markets, the doji produced 206 trades, the bearish engulfing 48, and famous three-candle patterns like the morning star a handful. Hammers and shooting stars were rare once a real trend was required.

## Why single candles dominate

The more candles a pattern needs, and the more exact the rules, the rarer it is. A [doji](/doji/) only needs one candle whose open and close are close together. A morning star needs three candles in a precise order, with a gap and a strong recovery. Every extra condition cuts the count.

There is also a market effect. Patterns that need a gap between candles (piercing line, dark cloud cover, stars, abandoned baby, kicker) can only form when the market opens away from the previous close. On stocks that happens most days, but usually by a small amount. On 24-hour markets like forex and crypto it almost never happens during the week.

## Our count

We ran 45 detectors with their standard rules over daily bars for 10 large US stocks and funds (SPY, QQQ, IWM, Apple, Microsoft, Nvidia, Tesla, Amazon, JPMorgan, Exxon), January 2021 to October 2025, the tuning period. The table counts **trades** in our test, using the stop one average range from the signal close. Trades slightly undercount sightings, because only one trade per pattern per market was open at a time, so a pattern that repeats within a few days is counted once. Our detectors require a real prior trend and an extreme, so they find fewer, cleaner examples than a loose definition; a chart scan with looser rules will count far more of every reversal pattern.

| Rank | Pattern | Candles | Trades | Our test label |
|---|---|---|---|---|
| 1 | Doji, after a rise (traded short) | 1 | 148 | No evidence of an edge |
| 2 | Doji, after a fall (traded long) | 1 | 58 | Exploratory, not a tested result |
| 3 | [Bearish engulfing](/bearish-engulfing/) | 2 | 48 | Exploratory, not a tested result |
| 4 | Marubozu, green | 1 | 35 | Exploratory, not a tested result |
| 5 | Marubozu, red | 1 | 33 | Exploratory, not a tested result |

([How we test](/methods/).) Every row: tuning period, 10 US stocks and funds, January 2021 to October 2025. Only these five reached the 30 trades we need before publishing any figure.

Below the 30-trade line, where we publish no result:

| Pattern | Trades |
|---|---|
| Bearish harami | 24 |
| Pin bar, bullish | 20 |
| [Shooting star](/shooting-star/) | 19 |
| Bullish engulfing | 18 |
| Tweezer tops | 17 |
| Three outside down | 15 |
| [Hammer](/hammer/) | 13 |
| Three white soldiers | 11 |
| Evening star | 10 |
| Tweezer bottoms | 9 |
| Three outside up | 9 |
| Harami cross, bearish | 8 |
| Bullish harami | 6 |
| Dark cloud cover | 6 |
| Three black crows | 6 |
| Hanging man | 5 |
| Piercing line | 5 |
| Belt hold, bullish and bearish | 5 each |
| Morning star | 4 |
| Dragonfly doji | 3 |
| Gravestone doji | 2 |
| Homing pigeon | 2 |
| Morning doji star | 1 |
| Inverted hammer | 0 |
| Abandoned baby | 0 |

## What the count tells you

**The famous patterns are not the common ones.** The morning star, three white soldiers and abandoned baby fill pages of candlestick books. On these 10 markets, strictly defined, they appeared a handful of times in almost five years. The doji appeared over 200 times.

**Strict rules make most reversal patterns rare.** The hammer produced 13 trades, the hanging man 5, the shooting star 19, and the inverted hammer none. A hammer-shaped candle is common; one after a real fall, with its low at the bottom of that fall, is not.

**Bearish counts ran higher than bullish for most pairs.** Bearish engulfing (48) outnumbered bullish engulfing (18); the doji after a rise (148) outnumbered the doji after a fall (58); bearish harami (24) outnumbered bullish harami (6). These markets rose over most of the period, so there were simply more "after a rise" moments for bearish patterns to appear in. The count depends on the market's history as much as on the pattern.

**Being common did not mean being useful.** None of the five rows above the line did clearly better than random entry after adjusting for the number of variants tried. The bearish engulfing did worse: -0.21R per trade against random entries. The doji is common partly because its rule is simple: one small body, no shape to its wicks.

**Definitions change the count.** These figures use our detectors' standard rules. A platform with a looser doji rule or a looser tweezer tolerance will find more. A detector that drops the gap rule for stars will find many more morning stars. Always ask how a pattern was defined before comparing counts.

## What this means for a trader

On one daily chart, the doji is the named pattern that turns up often. Hammer and shooting-star shapes appear far more often than our counts suggest, but most of them do not come after a real trend. Three-candle patterns are worth knowing, but there can be a long wait between clean examples on any one market, which also means little personal evidence about them.

It also means most of your pattern decisions will be about common, noisy signals. That is where context does the work: the level, the trend before the pattern, volume, and the timeframe.

## Verdict

Under strict definitions the doji is the most common candlestick pattern by a wide margin. On 10 US markets over almost five years it produced 206 trades with a one-ATR stop, the bearish engulfing 48, the hammer 13 and the morning star 4. None of the patterns common enough to measure did clearly better than random entry in our tuning-period test. For the full list of names, see [How many candlestick patterns are there?](/answers/how-many-candlestick-patterns-are-there/), and the comparison table in the [candlestick patterns guide](/guide/candlestick-patterns/).
