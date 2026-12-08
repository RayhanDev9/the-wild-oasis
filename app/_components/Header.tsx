import Navigation from "@/app/_components/Navigation";
import Logo from "@/app/_components/Logo";
import { Suspense } from "react";

function Header() {
  return (
    <header className="border-b border-primary-900 px-8 py-5 z-10">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Logo />
        <Suspense fallback={null}>
          <Navigation />
        </Suspense>
      </div>
    </header>
  );
}

export default Header;
