import { ChartInterval, ChartLayout, ChartPane } from "@/types/trade";

export const DEFAULT_CHART_SYMBOL = "ICMARKETS:EURUSD";

export const DEFAULT_CHART_PANES: ChartPane[] = [
  { id: "pane-1", symbol: DEFAULT_CHART_SYMBOL, interval: "60" },
  { id: "pane-2", symbol: "BINANCE:BTCUSDT", interval: "60" },
  { id: "pane-3", symbol: "OANDA:XAUUSD", interval: "60" },
  { id: "pane-4", symbol: "NASDAQ:TSLA", interval: "60" },
];

export const CHART_LAYOUTS: ChartLayout[] = [1, 2, 4];

export const CHART_TIMEFRAMES: Array<{ label: string; value: ChartInterval }> = [
  { label: "1m", value: "1" },
  { label: "5m", value: "5" },
  { label: "15m", value: "15" },
  { label: "30m", value: "30" },
  { label: "1h", value: "60" },
  { label: "4h", value: "240" },
  { label: "1D", value: "D" },
  { label: "1W", value: "W" },
];

export const CHART_INTERVALS: ChartInterval[] = CHART_TIMEFRAMES.map(
  (timeframe) => timeframe.value
);

export function isChartInterval(value: unknown): value is ChartInterval {
  return typeof value === "string" && CHART_INTERVALS.includes(value as ChartInterval);
}

/**
 * Index symbols that TradingView's website supports but the embedded widget
 * refuses to render ("This symbol isn't available here"), or that don't exist
 * on TradingView at all. Map them to index CFD symbols the widget can load.
 */
const EMBED_FRIENDLY_SYMBOL_ALIASES: Record<string, string> = {
  "SP:SPX": "FOREXCOM:SPXUSD",
  "TVC:SPX": "FOREXCOM:SPXUSD",
  "INDEX:SPX": "FOREXCOM:SPXUSD",
  "SP:NQ": "FOREXCOM:NSXUSD",
  "NASDAQ:NDX": "FOREXCOM:NSXUSD",
  "TVC:NDQ": "FOREXCOM:NSXUSD",
  "INDEX:NDX": "FOREXCOM:NSXUSD",
  "SP:US30": "FOREXCOM:DJI",
  "DJ:DJI": "FOREXCOM:DJI",
  "TVC:DJI": "FOREXCOM:DJI",
};

/**
 * Rewrites legacy/unembeddable index tickers to embed-friendly equivalents.
 * Leaves all other symbols untouched (trimmed and uppercased).
 */
export function resolveChartSymbolAlias(raw: string): string {
  const symbol = raw.trim().toUpperCase();
  return EMBED_FRIENDLY_SYMBOL_ALIASES[symbol] ?? symbol;
}

/**
 * Accepts a raw user input and returns a TradingView-style symbol.
 * Keeps the app's existing shortcuts (EURUSD -> FX:EURUSD, BTCUSD -> BINANCE:BTCUSD)
 * while allowing full EXCHANGE:SYMBOL input.
 */
export function normalizeChartSymbol(raw: string): string {
  let symbol = resolveChartSymbolAlias(raw);
  if (!symbol) return "";

  if (!symbol.includes(":")) {
    if (["BTCUSD", "ETHUSD", "SOLUSD"].includes(symbol)) {
      symbol = `BINANCE:${symbol}`;
    } else if (symbol.length === 6) {
      symbol = `FX:${symbol}`;
    }
  }

  return symbol;
}
