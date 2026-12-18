<p align="center">
  <a href="https://zeeekh35k.github.io/nvidia-stock/">
    <img src="docs/assets/banner.svg" alt="NVIDIA Stock" width="840">
  </a>
</p>

<a href="https://zeeekh35k.github.io/nvidia-stock/">⬆️ Open the NVIDIA Stock website</a>

<h1 align="center">NVIDIA Stock</h1>

<p align="center"><em>NVIDIA stock analysis in one CLI: price history, RSI(14), SMA20/50, drawdown and 30-day momentum from bundled data.</em></p>

---

## What it does

- Last close, 1d/30d change
- RSI(14), SMA20, SMA50, max drawdown
- Works on any OHLCV CSV

## Quick start

```bash
git clone https://github.com/zeeekh35k/nvidia-stock
cd nvidia-stock
pip install -r requirements.txt
python -m nvidia_stock analyze
```

## Sample output

```text
NVDA 141.28 | RSI 52.4 | SMA20 138.9 | SMA50 131.2 | 30d +4.8% | max DD -18.3%
```

## Markets & indices

Built for NVIDIA (NASDAQ: NVDA) and other Nasdaq names; the same OHLCV columns work for S&P 500 and Dow Jones Industrial Average components or Hang Seng Index constituents.

## FAQ

**How is the NVIDIA stock analysis computed?** — From a bundled daily OHLCV CSV: returns, RSI(14), SMA20/50 and drawdown.
**Can I use it on other tickers?** — Yes — pass --csv with the same columns.
**Is this investment advice?** — No. Educational use only.

## Citation

```bibtex
@software{nvidia_stock,
  title = {NVIDIA Stock},
  author = {zeeekh35k},
  year = {2026},
  url = {https://github.com/zeeekh35k/nvidia-stock}
}
```

Code: https://github.com/zeeekh35k/nvidia-stock

## Disclaimer

Educational and informational use only. Not investment advice.
