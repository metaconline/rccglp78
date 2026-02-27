import { useEffect } from "react";
import { Link } from "react-router-dom";
import { GlobalData } from "../../../../../data";
import useGlobalStore from "../../../../../stores/globalStore";
import IconButton from "../../../../elements/buttons/IconButton";
import { useResponsiveScreen, useClickOutside } from "../../../../../hooks";

const Nav = () => {
  const { openPublicNav, togglePublicNav } = useGlobalStore();
  const { isSmallerDevices } = useResponsiveScreen();

  useEffect(() => {
    document.documentElement.style.overflow = openPublicNav ? "hidden" : "auto";
  }, [openPublicNav]);

  const navRef = useClickOutside(() => {
    if (openPublicNav) togglePublicNav(false);
  });

  return (
    <nav
      ref={navRef as React.RefObject<HTMLElement>}
      className={
        isSmallerDevices
          ? `fixed top-0 right-0 w-full max-w-sm h-dvh py-20 bg-nav-bg z-50 transition-transform duration-500 ease-in-out ${
              openPublicNav ? "translate-x-0" : "translate-x-full"
            }`
          : "flex items-center"
      }
    >
      {isSmallerDevices && (
        <IconButton
          onClick={togglePublicNav}
          iconName="close"
          className="[&_i]:text-white! absolute top-6 right-4"
        />
      )}

      <ul className="flex flex-col md:flex-row gap-2 w-full md:w-fit h-full p-6 md:p-3 mt-10 md:mt-0">
        {GlobalData.publicNav.map(({ destination, label }, i) => (
          <Link
            key={i}
            to={destination}
            className="p-3 md:py-0 md:px-2 md:w-fit hover:[&_li]:border-white hover:[&_li]:text-white transition-all"
          >
            <li
              onClick={() => togglePublicNav(false)}
              className="w-full md:w-max h-fit font-medium text-gray-300 md:text-sm border-b-2 border-transparent transition-all"
            >
              {label.toUpperCase()}
            </li>
          </Link>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
