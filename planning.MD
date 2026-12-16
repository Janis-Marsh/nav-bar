1. Navbar Props

- brand – String, required. Displays the website name.
- items – Array, required. Contains navigation links and submenu items.
- theme – String, optional, defaults to "light". Controls the navbar's appearance (light or dark).

2. Component Tree

Navbar > NavItem > SubMenu

3. Where Should the Dropdown State Live?

The Navbar component should own the dropdown state because it renders all the NavItem components. This allows it to track which submenu is open and ensures only one submenu can be open at a time.