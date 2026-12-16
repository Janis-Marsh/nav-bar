import SubMenu from "./SubMenu";

const NavItem = ({ item, isOpen = false, onToggle = () => {} }) => {
  const { id, label, href, children } = item;
  const hasChildren = Array.isArray(children) && children.length > 0;

  if (!hasChildren) {
    return (
      <li className="nav-item">
        <a className="nav-link" href={href}>
          {label}
        </a>
      </li>
    );
  }

  return (
    <li className="nav-item">
      <button
        type="button"
        className="nav-button"
        aria-expanded={isOpen}
        onClick={() => onToggle(id)}
      >
        {label}
      </button>
      {isOpen && <SubMenu items={children} />}
    </li>
  );
};

export default NavItem;