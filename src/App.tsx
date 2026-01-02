import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import UrbanTreePlantation from "./pages/services/UrbanTreePlantation";
import AnimalWelfare from "./pages/services/AnimalWelfare";
import WaterBodyCleanup from "./pages/services/WaterBodyCleanup";
import PlasticRecycling from "./pages/services/PlasticRecycling";
import MangrovePlantation from "./pages/services/MangrovePlantation";
import BeachCleanup from "./pages/services/BeachCleanup";
import PlasticReduction from "./pages/services/PlasticReduction";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services/urban-tree-plantation" element={<UrbanTreePlantation />} />
            <Route path="/services/animal-welfare" element={<AnimalWelfare />} />
            <Route path="/services/water-body-cleanup" element={<WaterBodyCleanup />} />
            <Route path="/services/plastic-recycling" element={<PlasticRecycling />} />
            <Route path="/services/mangrove-plantation" element={<MangrovePlantation />} />
            <Route path="/services/beach-cleanup" element={<BeachCleanup />} />
            <Route path="/services/plastic-reduction" element={<PlasticReduction />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
