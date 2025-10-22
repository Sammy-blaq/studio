import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo className="opacity-80"/>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Pixel Perfect Prints. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
