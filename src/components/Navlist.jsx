function Navlist() {
  const links = [
    "Home",
    "Company",
    "Marketplace",
    "Features",
    "Team",
    "Contact",
  ];
  return (
    <>
      <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
        {links.map((link) => {
          return (
            <>
              <li>
                <a
                  href="#"
                  className={
                    link === "Home"
                      ? "block py-2 pl-3 pr-4 text-white bg-purple-700 rounded lg:bg-transparent lg:text-purple-700 lg:p-0 dark:text-white"
                      : "block py-2 pl-3 pr-4 text-gray-700 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-purple-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700"
                  }
                  aria-current="page"
                >
                  {link}
                </a>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
}

export default Navlist;
