import localFont from "next/font/local";
import LottieHero from "@/components/LottieHero";

const comradeBold = localFont({
  src: "../fonts/Comrade-Bold Regular.ttf",
});

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col bg-(--color-background)">
      <div className="absolute top-8 left-1/2 w-full -translate-x-1/2 px-6 text-center">
        <span
          className={`${comradeBold.className} text-5xl text-(--color-blue) sm:text-7xl md:text-8xl`}
        >
          {/* STUDENT STEP 4: Change this title to your name or project name. */}
          Lottie Workshop
        </span>
      </div>

      <div className="flex flex-col items-center justify-center flex-1 min-h-screen px-6 text-center gap-6">
        {/* The Lottie animation is rendered here. Edit components/LottieHero.tsx to change it. */}
        <LottieHero />
        <div className="flex flex-col items-center gap-2">
          <p
            className="text-base text-(--color-muted) sm:text-lg"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {/* STUDENT STEP 5: Change this caption to describe your animation. */}
            Drop in your animation - this is your canvas.
          </p>
        </div>
      </div>
    </main>
  );
}
