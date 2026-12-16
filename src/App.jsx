import { useEffect, useRef } from "react";
import DemoBanner from "./components/DemoBanner.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Product from "./pages/Product.jsx";
import Shop from "./pages/Shop.jsx";
import { CATALOG } from "./data/catalog.js";
import { productBySlug, withKnownCategory } from "./lib/catalog.js";
import { useRoute } from "./hooks/useRoute.js";
import { useSettings } from "./hooks/useSettings.js";

const { categories } = CATALOG;
const categoryById = new Map(categories.map((c) => [c.id, c]));
const categoryIds = new Set(categoryById.keys());
// Every page looks up each product's category, so drop any product whose category is missing.
const products = withKnownCategory(CATALOG.products, categoryIds);

export default function App() {
  const route = useRoute(categoryIds);
  const [settings, updateSetting] = useSettings();
  const product = route.name === "product" ? productBySlug(products, route.slug) : null;
  const page = route.name === "product" && !product ? "notfound" : route.name;
  const firstRender = useRef(true);

  // On every page change: update the tab title, scroll to top, and move keyboard/screen-reader
  // focus to the new page's heading (single-page apps don't do this on their own).
  useEffect(() => {
    const titles = {
      home: "Mercado’s Market | Demo grocery store",
      shop: "Shop | Mercado’s Market",
      product: `${product?.name} | Mercado’s Market`,
      notfound: "Page not found | Mercado’s Market",
    };
    document.title = titles[page];
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    document.getElementById("page-title")?.focus();
  }, [route.visit, page, product]);

  const shared = { categories, products, categoryById };

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => {
        // A plain "#main" link would change the hash router's route, so move focus directly.
        e.preventDefault();
        document.getElementById("main")?.focus();
      }}>
        Skip to content
      </a>
      <DemoBanner />
      <Header route={route} settings={settings} onSetting={updateSetting} />
      <main id="main" tabIndex={-1} className="wrap main">
        {page === "home" && <Home {...shared} />}
        {page === "shop" && <Shop key={route.visit} route={route} {...shared} />}
        {page === "product" && <Product product={product} {...shared} />}
        {page === "notfound" && <NotFound />}
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>Mercado’s Market is a fictional store built as a portfolio project. No real products, orders or payments.</p>
        </div>
      </footer>
    </>
  );
}
