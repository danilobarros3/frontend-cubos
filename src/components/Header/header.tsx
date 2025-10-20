import { Separator } from "@/components/ui/separator";
import HeaderCubosLogo from "@/assets/header-cubos.png";
import HeaderCubosLogoMobile from "@/assets/header-cubos-mobile.png";
export function Header() {
  return (
    <>
      <header className="relative z-10 flex items-center justify-between px-6 py-4 ">
        <div className="flex items-center gap-2">
          <div>
            <img
              src={HeaderCubosLogo}
              alt="logo Cubos"
              className="hidden md:block"
            />
            <img
              src={HeaderCubosLogoMobile}
              alt="logo Cubos"
              className="block md:hidden"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-purple-dark-900 text-white rounded hover:bg-purple-dark-800 transition-colors cursor-pointer">
            Logout
          </button>
        </div>
      </header>
      <Separator />
    </>
  );
}
