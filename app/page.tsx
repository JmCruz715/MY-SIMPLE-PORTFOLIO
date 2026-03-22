import { ThemeToggle } from "@/components/theme-toggle";
import { MenuButton } from "@/components/menu-button";
import { ProfileSection } from "@/components/profile-section";
import { StatsSection } from "@/components/stats-section";
import { TimeBatterySection } from "@/components/time-battery-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen flex justify-center items-center p-5 pt-[60px]">
      <ThemeToggle />
      <MenuButton />

      <div className="max-w-[480px] w-full animate-container">
        <ProfileSection />
        <StatsSection />
        <TimeBatterySection />
        <Footer />
      </div>
    </main>
  );
}
