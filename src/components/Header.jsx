import { Icon } from "./Icons.jsx";
import SettingsPanel from "./SettingsPanel.jsx";

export default function Header({ route, settings, onSetting }) {
  const current = (name) => (route.name === name ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#/">
          <Icon name="store" size="1.6em" />
          <span>Mercado’s Market</span>
        </a>
        <nav aria-label="Main">
          <ul className="nav-list">
            <li>
              <a href="#/" aria-current={current("home")}>Home</a>
            </li>
            <li>
              <a href="#/shop" aria-current={current("shop")}>Shop</a>
            </li>
          </ul>
        </nav>
        <SettingsPanel settings={settings} onChange={onSetting} />
      </div>
    </header>
  );
}
