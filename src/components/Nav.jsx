import Button from "./Button";
import Logo from "./Logo";
import Navlist from "./Navlist";

function Nav() {
  return (
    <>
      <nav className="bg-white border-gray-200 py-2.5 dark:bg-gray-900">
        <div className="flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto">
          <Logo />
          <Button props="Download" />
          <div
            className="items-center justify-between hidden w-full lg:flex lg:w-auto lg:order-1"
            id="mobile-menu-2"
          >
            <Navlist />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Nav;
