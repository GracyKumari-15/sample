import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SubscriptionProvider } from "@/context/SubscriptionContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import Library from "./pages/Library";
import SpeakTheScript from "./pages/SpeakTheScript";
import KeywordScout from "./pages/KeywordScout";
import TextRecogniser from "./pages/TextRecogniser";
import Summarizer from "./pages/Summarizer";
import Translate from "./pages/Translate";
import SentenceRecognition from "./pages/SentenceRecognition";
import Subscription from "./pages/Subscription";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SubscriptionProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/library" element={<Library />} />
            <Route path="/speak-the-script" element={<SpeakTheScript />} />
            <Route path="/keyword-scout" element={<KeywordScout />} />
            <Route path="/text-recogniser" element={<TextRecogniser />} />
            <Route path="/summarizer" element={<Summarizer />} />
            <Route path="/translate" element={<Translate />} />
            <Route path="/sentence-recognition" element={<SentenceRecognition />} />
            <Route path="/subscription" element={<Subscription />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </SubscriptionProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
