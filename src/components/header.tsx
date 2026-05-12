import { HomeIcon, Pizza, UtensilsCrossedIcon } from "lucide-react";
import { Separator } from "./ui/separator";
import { Link } from "react-router-dom";
import { NavLink } from "./nav-link";
import { ModeToggle } from "./theme/theme-toggle";
import { AccountMenu } from "./account-menu";

export interface HeaderProps {}

export function Header(props: HeaderProps) {
  return (
    <div className="border-b">
      <div className="flex h-16 items-center gap-6 px-6">
        <Pizza className="h-6 w-6" />

        <Separator orientation="vertical" className="h-6" />

        <nav className="flex items-center space-x-4 lg:space-x-6">
          <NavLink to={'/'} >
            <HomeIcon className="h-4 w-4" />
            Início
          </NavLink>
          <NavLink to={'/orders'} >
            <UtensilsCrossedIcon className="h-4 w-4" />
            Pedidos  
          </NavLink>
        </nav>

        <div className={"w1-auto flex items-center gap-2"}>
          <ModeToggle />
          <AccountMenu />
        </div>
      </div>
    </div>
  )
}