const SubMenu = ({ items = [] }) => {
  return (
    <ul className="submenu">
      {items.map((child) => (
        <li key={child.id}>
          <a href={child.href}>{child.label}</a>
        </li>
      ))}
    </ul>
  );
};

export default SubMenu;