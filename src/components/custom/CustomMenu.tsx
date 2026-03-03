import { Link, useLocation } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import { cn } from "@/lib/utils";

import logo from "../../assets/logo_digimon.png";

// import logo from "../assets/logo_digimon.png";

export const CustomMenu = () => {
  const { pathname } = useLocation();

  console.log(pathname);

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      <img src={logo} />
      <NavigationMenu className="py-5">
        <NavigationMenuList>
          {/* Home */}
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={cn(isActive("/") && "bg-slate-200 ", "p-2 rounded-md")}
            >
              <Link to="/">Inicio</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          {/* Search */}
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={cn(
                isActive("/search") && "bg-slate-200 ",
                "p-2 rounded-md",
              )}
            >
              <Link to="/search">Buscar digimon</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
};
