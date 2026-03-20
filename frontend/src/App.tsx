import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatedRoutes } from "@/components/AnimatedRoutes";
import { PageTransition } from "@/components/PageTransition";
import { TabBar } from "@/components/layout/TabBar";
import { MiniPlayer } from "@/components/layout/MiniPlayer";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import MyMusic from "./pages/MyMusic";
import Player from "./pages/Player";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <div className="relative max-w-[430px] mx-auto min-h-screen" style={{ background: "#FAFBFD" }}>
            <MiniPlayer />
            <AnimatedRoutes>
              <Route path="/" data-genie-title="Home" data-genie-key="Home" element={<PageTransition transition="slide-up"><Home /></PageTransition>} />
              <Route path="/discover" data-genie-title="Discover" data-genie-key="Discover" element={<PageTransition transition="slide-up"><Discover /></PageTransition>} />
              <Route path="/my" data-genie-title="My Music" data-genie-key="MyMusic" element={<PageTransition transition="slide-up"><MyMusic /></PageTransition>} />
              <Route path="/player" data-genie-title="Player" data-genie-key="Player" element={<PageTransition transition="scale"><Player /></PageTransition>} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" data-genie-key="NotFound" data-genie-title="Not Found" element={<PageTransition transition="fade"><NotFound /></PageTransition>} />
            </AnimatedRoutes>
            <TabBar />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App
