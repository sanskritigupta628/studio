import ThreeDButton from "@/components/ui/3d-button";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-12 font-headline">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold text-primary-foreground/90 md:text-7xl">
          Buttonizer
        </h1>
        <p className="mb-12 text-lg text-primary-foreground/70 md:text-xl">
          A world-class 3D button experience.
        </p>
      </div>
      <div className="animate-float">
        <ThreeDButton>
          Press Me
        </ThreeDButton>
      </div>
       <p className="mt-16 text-center text-primary-foreground/50">
          Hover and click the button to see the magic.
        </p>
    </main>
  );
}
