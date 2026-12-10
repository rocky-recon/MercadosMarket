import { Icon } from "./Icons.jsx";
import { stockStatus } from "../lib/catalog.js";

const ICONS = { in: "check", low: "alert", out: "x" };

// Icon + words + color, so stock level never depends on color alone.
export default function StockBadge({ stock }) {
  const { level, label } = stockStatus(stock);
  return (
    <span className={`stock stock-${level}`}>
      <Icon name={ICONS[level]} />
      {label}
    </span>
  );
}
