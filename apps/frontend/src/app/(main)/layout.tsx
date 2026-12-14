import { Footer } from "@/components/shared/common/footer";
import { Navbar } from "@/components/shared/common/navbar";

import type { MainLayoutProps } from "@/types/layout.type";

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
