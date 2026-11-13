import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Booking from "@/pages/Booking";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/booking" component={Booking} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route component={NotFound} />
    </Switch>
  );
}

function RouteSEO() {
  const [location] = useLocation();

  if (location.startsWith("/blog")) {
    return null;
  }

  const pageMetadata: Record<string, { title: string; description: string }> = {
    "/": {
      title: "Toronto Hair Salon for All Hair Textures | Urban Hair",
      description: "Urban Hair Cabbagetown is a Toronto hair salon for all textures, offering personalised cuts, styling, colour, balayage, and nourishing treatments.",
    },
    "/services": {
      title: "Hair Salon Services in Cabbagetown Toronto | Urban Hair",
      description: "Explore haircuts, styling, vegan colour, balayage, treatments, extensions, and curly hair services at Urban Hair Cabbagetown.",
    },
    "/about": {
      title: "About Our Cabbagetown Toronto Hair Salon | Urban Hair",
      description: "Learn about Urban Hair Cabbagetown, a private Toronto salon offering personalised care for every hair texture.",
    },
    "/contact": {
      title: "Contact Urban Hair Cabbagetown | Toronto Hair Salon",
      description: "Contact Urban Hair Cabbagetown to ask a question, plan your visit, or find the salon's hours and location.",
    },
    "/booking": {
      title: "Book a Hair Appointment in Toronto | Urban Hair Cabbagetown",
      description: "Book a personalised hair appointment at Urban Hair Cabbagetown for cuts, styling, colour, treatments, and more.",
    },
  };

  const metadata = pageMetadata[location] ?? {
    title: "Urban Hair Cabbagetown | Toronto Hair Salon",
    description: "Urban Hair Cabbagetown is a Toronto hair salon for all textures.",
  };

  return <SEO title={metadata.title} description={metadata.description} path={location} />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <RouteSEO />
          <div className="min-h-[100dvh] flex flex-col w-full bg-background text-foreground">
            <Nav />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
