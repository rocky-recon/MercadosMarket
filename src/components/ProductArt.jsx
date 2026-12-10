import { Icon } from "./Icons.jsx";

// No product photos: a category-colored tile with the category icon stands in for one.
export default function ProductArt({ category, size = "md" }) {
  return (
    <div className={`art art-${category.id} art-${size}`} aria-hidden="true">
      <Icon name={category.icon} size="45%" />
    </div>
  );
}
