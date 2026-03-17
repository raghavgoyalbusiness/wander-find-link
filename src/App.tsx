import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { SuggestCommunityModal } from "@/components/SuggestCommunityModal";
import DiscoverPage from "./pages/DiscoverPage";
import PeoplePage from "./pages/PeoplePage";
import MapPage from "./pages/MapPage";
import CommunityDetailPage from "./pages/CommunityDetailPage";
import AuthPage from "./pages/AuthPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <PageTransition>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/people" element={<PeoplePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/community/:id" element={<CommunityDetailPage />} />
        <Route path="/signin" element={<AuthPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Navbar />
          <main>
            <AnimatedRoutes />
          </main>
          <SuggestCommunityModal />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
