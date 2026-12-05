import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

function NotFound() {
  return (
    <main
      role="main"
      className="relative w-full min-h-screen flex justify-center items-center px-5"
    >
      <ModeToggle />
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="bg-yellowish text-foreground dark:text-background rounded-full px-5 py-1 font-bold">
          404
        </span>
        <h1 className="font-serif text-5xl font-bold md:text-7xl">
          Page not found
        </h1>
        <p className="text-xl text-muted-foreground">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <div className="relative isolate mt-6">
          <Button
            asChild
            size="lg"
            className="font-bold hover:bg-bluish text-xl text-foreground border-0 dark:text-background cursor-pointer bg-bluish dark:border-0 active:translate-1 z-10"
          >
            <a href="/">Back to home</a>
          </Button>
          <div className=" bg-foreground absolute inset-0 rounded-full -z-10 h-10 translate-1" />
        </div>
      </div>
    </main>
  );
}

export default NotFound;
