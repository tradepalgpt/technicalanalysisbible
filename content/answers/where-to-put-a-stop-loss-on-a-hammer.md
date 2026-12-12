---
slug: where-to-put-a-stop-loss-on-a-hammer
title: Where should you put a stop loss on a hammer?
description: The usual stop for a hammer is just below its low, which can sit inside daily noise. What our tests could and could not show, with an example in R.
query: where to put stop loss on hammer candle
pillar: candlestick-patterns
publish: 2026-12-28
reviewed: 16 November 2026
guides: [hammer, stop-loss, atr-stop, structure-stop]
siblings: [is-a-hammer-candle-bullish-or-bearish, best-timeframe-for-candlestick-patterns]
value: [data, table, example, verdict]
---

The usual place for a stop loss on a hammer is just below the hammer's low, because a move below it means the rejection failed. On daily charts a small hammer puts that stop inside normal movement. Our strict detector found too few hammers to measure, but on dojis a stop one average daily range from the close was hit on the entry day far less often.

## The textbook stop

A [hammer](/hammer/) says that sellers pushed price down and buyers pushed it back. Its low is the point the market rejected. If price trades below that low again, the rejection did not hold, and the reason for the trade is gone. So the textbook [stop loss](/stop-loss/) sits just below the low, with a small buffer for the spread.

This is a [structure stop](/structure-stop/): it is placed where the chart says the idea is wrong. It has two strengths. It is easy to explain, and it is tied to the pattern itself.

## The problem with it

A hammer closes near its high, with a long lower wick. So the stop under its low is the length of the hammer's whole range below the close. That causes two opposite problems:

- **A big hammer gives a wide stop.** If the hammer's range is three times a normal day, your risk per share is large and your position must be small.
- **A small hammer gives a stop inside the noise.** If the hammer's range is smaller than a normal day, the next day's ordinary movement can reach the stop without the idea being wrong at all.

The second problem is the common one, because the hammer's low is often close to where the next day opens.

## What our test found

Daily bars for 10 US stocks and funds (SPY, QQQ, IWM, Apple, Microsoft, Nvidia, Tesla, Amazon, JPMorgan, Exxon), January 2021 to October 2025, tuning period. Every hammer after a real fall was bought at the next open, with a 2R target and a 20-day limit, compared with random entries. We ran two stops. Our detectors require a real prior trend and an extreme, so they find fewer, cleaner examples than a loose definition: a fall needs the close below its 10-bar average, a net drop of at least 3 average true ranges, and the hammer's low at the lowest of those 10 bars.

Under that rule the detector found 13 hammer trades in almost five years, the same with either stop. Our rules need 30 before we publish an edge, a range or a same-day-exit figure, so we have no hammer result for either stop. ([How we test](/methods/).)

The doji, another small candle, was traded with the same two stops and had enough trades to show the stop effect:

| Doji trade | Stop | Trades | Edge over random entry, R per trade | Trades exited on the entry day | Label |
|---|---|---|---|---|---|
| Long after a fall | Just beyond the doji | 60 | -0.03 | 62% | Exploratory, not a tested result |
| Long after a fall | One average daily range from the close | 58 | +0.37 | 21% | Exploratory, not a tested result |
| Short after a rise | Just beyond the doji | 156 | -0.01 | 71% | No evidence of an edge |
| Short after a rise | One average daily range from the close | 148 | +0.08 | 24% | No evidence of an edge |

This is what the hammer guide cannot tell you: **with the stop at the candle's extreme, most doji trades ended on the day they were entered.** The [ATR stop](/atr-stop/), one average range from the close, cut that to about one in five. None of the four is a tested result. The doji long with the ATR stop came closest, and its 95% range, -0.08 to +0.86, still includes zero.

Same-day exits matter for two reasons. Daily bars cannot show whether the stop or the target was hit first on a day that touched both, so a high share makes any backtest less trustworthy. And in live trading, a stop that is hit within hours of entry on routine movement is a sign the stop was inside the noise.

The effect depends on the size of the candle. A pattern with a large range showed the opposite: the marubozu, a full-bodied candle, had 6% and 0% same-day exits with the stop beyond the pattern, against 34% and 21% with the one-ATR stop. A hammer's range varies, so which of the two stops is tighter changes from one hammer to the next.

## Choosing between the two

| | Under the low | One ATR from the close |
|---|---|---|
| Logic | Where the pattern fails | Where normal movement ends |
| Risk size | Varies with the hammer | Steady relative to the market |
| Risk of noise hits | High on small hammers | Lower |
| Position size | Changes trade to trade | Steadier |

A blend many traders use is the **wider** of the two: the stop goes under the hammer's low, but never closer to the entry than about one average daily range. If that makes the risk too large for the target available, they skip the trade.

## Worked example

This is an illustration with round numbers, not a real trade.

A stock forms a hammer: open 40.20, high 40.60, low 39.40, close 40.50. The 14-day average range is 1.50. Next day opens at 40.60.

- **Stop under the low:** 39.30. Risk 1.30, less than one normal day's range. Very likely to be within reach of ordinary movement.
- **Stop one ATR below the signal close:** 40.50 - 1.50 = 39.00. Risk 1.60.
- **Wider of the two:** 39.00.

With 200 at risk, the position is 200 / 1.60 = 125 shares. The 2R target is 40.60 + 3.20 = 43.80. Check that no resistance sits between 40.60 and 43.80; if the last swing high is at 42.00, a 2R target is unrealistic and the trade may not be worth taking.

## Verdict

The textbook stop sits where the hammer's idea fails, below its low. On a small candle that stop sits inside normal daily movement. In our tuning-period test, a stop at the doji's extreme ended 62 to 71% of trades on day one, against 21 to 24% with a one-ATR stop. Our strict detector found too few hammers (13) to measure either stop on the hammer itself. A stop protects a trade; it cannot create an edge the pattern does not have. For timeframes and noise, see [What is the best timeframe for candlestick patterns?](/answers/best-timeframe-for-candlestick-patterns/), and for the full entry and stop section, the [candlestick patterns guide](/guide/candlestick-patterns/).
