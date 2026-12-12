---
slug: how-reliable-is-a-doji
title: How reliable is a doji?
description: A doji on its own is a weak signal. In our test of about 200 doji trades on 10 US markets, none clearly beat random entry; context decides.
query: how reliable is a doji
pillar: candlestick-patterns
publish: 2026-12-04
reviewed: 16 November 2026
guides: [doji, spinning-top, dragonfly-doji, gravestone-doji]
siblings: [do-you-need-confirmation-after-a-candlestick-pattern, morning-star-vs-morning-doji-star]
value: [data, table, verdict, example]
---

A doji on its own is a weak reversal signal. In our test of 206 doji trades on 10 US markets, trading against the prior trend did not clearly beat random entry once we allowed for the number of variants tried; a doji is useful as a warning at a key level, confirmed by the next candle.

## What a doji tells you

A [doji](/doji/) is a candle whose open and close are equal or almost equal. Buyers and sellers ended the period level. After a strong run, that is a change: the side that had been winning failed to win this period. Traders read it as hesitation and a possible turn.

But "possible" is doing a lot of work. Dojis are common. On a liquid daily chart they appear many times a year, most of them in the middle of ordinary movement. A doji is the candle version of a shrug. It says the period was a draw. It does not say what comes next.

## Why "reliable" is hard to pin down

Three things change how often a doji "works":

- **The body limit.** There is no single definition of "almost equal". Many traders and platforms use a body under 5 to 10% of the candle's range. A looser limit finds more dojis and dilutes them.
- **The direction you bet on.** A doji has no direction by itself. You have to decide whether to bet on a reversal (against the trend before it) or a pause. Our detector gives a doji no direction. For this test we used a study rule of our own: trade against the prior 10-bar move, and no trade when there was no clear prior move.
- **The type.** A [dragonfly doji](/dragonfly-doji/) (long lower shadow) and a [gravestone doji](/gravestone-doji/) (long upper shadow) carry a clear rejection; a plain doji or long-legged doji does not.

A doji is also a close relative of the [spinning top](/spinning-top/): both have small bodies, but the spinning top has a visible body and is usually read as a weaker version of the same hesitation.

## What our test found

We traded every doji against its prior 10-bar trend on daily bars for 10 US stocks and funds (SPY, QQQ, IWM, Apple, Microsoft, Nvidia, Tesla, Amazon, JPMorgan, Exxon), January 2021 to October 2025, the tuning period. Entry at the next open, target 2R, 20-day limit, spread paid both ways, compared with random entries in the same markets and quarters. A prior move counts only if it is a real trend: for a fall, the close below its 10-bar average and a net drop of at least 3 average true ranges. Our detectors require a real prior trend and an extreme, so they find fewer, cleaner examples than a loose definition.

| Doji trade | Stop | Trades | Edge over random entry, R per trade | 95% range | Same-day exits | Label |
|---|---|---|---|---|---|---|
| Long after a fall | 1 ATR from close | 58 | +0.37 | -0.08 to +0.86 | 21% | Exploratory, not a tested result |
| Long after a fall | Beyond the doji | 60 | -0.03 | -0.37 to +0.34 | 62% | Exploratory, not a tested result |
| Short after a rise | 1 ATR from close | 148 | +0.08 | -0.13 to +0.30 | 24% | No evidence of an edge |
| Short after a rise | Beyond the doji | 156 | -0.01 | -0.21 to +0.18 | 71% | No evidence of an edge |

The long-after-a-fall version with a one-ATR stop came closest to standing out: +0.37R per trade, raw p 0.021. But it was one of 10 variants assessed, and after adjusting for that, its adjusted p was 0.210, easily explained by luck. It has 58 trades, under the 100 our rules need for a headline, and these 10 markets rose strongly over the period, which flatters any long trade. With the stop beyond the doji, the same trades came out at -0.03R. All four ranges include zero. ([How we test](/methods/).)

Two lessons from the table are not in the doji guide:

1. **A stop just beyond the doji is too tight on daily bars.** A doji's range is small by definition, so a stop at its extreme sits inside normal noise. 62% of the long trades and 71% of the short trades with that stop ended on the day they were entered, against 21% and 24% with a stop one ATR away.
2. **The dragonfly and gravestone versions are rare.** Our detectors found only 3 dragonfly doji trades and 2 gravestone doji trades over almost five years on 10 markets: too few to measure.

## Making a doji more useful

Traders who use dojis tend to apply three rules:

1. **Only after a stretched move.** Several large candles in one direction, or price far from its moving average.
2. **Only at a level.** Resistance, support, a round number, the edge of a Bollinger Band.
3. **Only with confirmation.** After a rise, the next candle closes below the doji's low; after a fall, above its high.

A doji inside a quiet range, or in the first few candles of a new move, can be skipped.

## Worked example

This is an illustration with round numbers, not a real trade.

An index fund rises from 400 to 440 in three weeks, its biggest run in a year, and reaches the top of a range it failed at twice before. Today it opens at 440.10 and closes at 440.00, with a high of 443 and a low of 437. That is a doji at resistance after a stretched move.

Tomorrow it opens at 439.50 and closes at 435, below the doji's low. A trader who sells at the next open, 434.80, with a stop one average daily range (say 5.00) above the signal close of 435, risks 5.20 per unit. A 2R target sits at 424.40.

Without the run, without the level, and without the confirming close, the same doji would not be worth a look.

## Verdict

A doji is a clear description: buyers and sellers drew the period. As a signal, it is weak on our evidence. In our tuning-period test of 206 doji trades with a one-ATR stop (216 with the stop beyond the doji), no version clearly beat random entry after adjustment. The best-looking one, long after a fall with a one-ATR stop, is exploratory: 58 trades, and its range includes zero. Traders read it as a warning at levels they already watch, wait for the next candle, and keep the stop outside the day's noise. For whether that confirmation step is worth its cost, see [Do you need confirmation after a candlestick pattern?](/answers/do-you-need-confirmation-after-a-candlestick-pattern/), and for the full picture, the [candlestick patterns guide](/guide/candlestick-patterns/).
