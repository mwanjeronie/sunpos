import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
        <p className="font-display text-6xl font-bold tracking-tight">404</p>
        <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-muted-foreground">
          That link doesn&apos;t exist. Head back to pay or create a payment request.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-xl">
            <Link to="/">Go to Pay</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link to="/receive">Receive</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
