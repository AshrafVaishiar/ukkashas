const menus = [
  "Home",
  "Collections",
  "Perfumes",
  "Contact",
];

export function HeaderNavigation() {
  return (
    <nav>
      <ul className="flex gap-16 uppercase tracking-[0.25em]">
        {menus.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="transition hover:text-[#C8A96A]"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}