import { Icon } from "./Icons.jsx";

// Accurate representation: this must never look like a real store taking real orders.
export default function DemoBanner() {
  return (
    <div className="demo-banner" role="note">
      <Icon name="info" />
      <p>
        <strong>Demo store.</strong> Mercado’s Market is a fictional grocery store built as a
        portfolio project. Products and prices are made up, and no real orders or payments are taken.
      </p>
    </div>
  );
}
