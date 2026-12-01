import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Updates from "./pages/Updates.tsx";
import UpdatePost from "./pages/UpdatePost.tsx";
import NotFound from "./pages/NotFound.tsx";
import SkyBackdrop from "./components/sky/SkyBackdrop";
import ScrollToTop from "./components/ScrollToTop";

const Write = lazy(() => import("./pages/Write.tsx"));
const Chats = lazy(() => import("./pages/Chats.tsx"));
const Members = lazy(() => import("./pages/Members.tsx"));
const HQ = lazy(() => import("./pages/HQ.tsx"));
const Ranks = lazy(() => import("./pages/Ranks.tsx"));
const Finance = lazy(() => import("./pages/Finance.tsx"));
const MemberPage = lazy(() => import("./pages/MemberPage.tsx"));
const Backup = lazy(() => import("./pages/Backup.tsx"));
const PhoneNumbers = lazy(() => import("./pages/PhoneNumbers.tsx"));
const TestPage = lazy(() => import("./pages/TestPage.tsx"));
const Census = lazy(() => import("./pages/Census.tsx"));
const ElectionMattersHub = lazy(() => import("./pages/ElectionMatters.tsx").then((m) => ({ default: m.ElectionMattersHub })));
const KycHub = lazy(() => import("./pages/KnowYourCandidates.tsx").then((m) => ({ default: m.KycHub })));
const KycRace = lazy(() => import("./pages/KnowYourCandidates.tsx").then((m) => ({ default: m.KycRace })));
const KycGovHub = lazy(() => import("./pages/KnowYourCandidates.tsx").then((m) => ({ default: m.KycGovHub })));
const KycGovState = lazy(() => import("./pages/KnowYourCandidates.tsx").then((m) => ({ default: m.KycGovState })));
const KycSenHub = lazy(() => import("./pages/KnowYourCandidates.tsx").then((m) => ({ default: m.KycSenHub })));
const KycRepHub = lazy(() => import("./pages/KycReps.tsx").then((m) => ({ default: m.KycRepHub })));
const KycRepState = lazy(() => import("./pages/KycReps.tsx").then((m) => ({ default: m.KycRepState })));
const KycAsmHub = lazy(() => import("./pages/KycReps.tsx").then((m) => ({ default: m.KycAsmHub })));
const KycAsmState = lazy(() => import("./pages/KycReps.tsx").then((m) => ({ default: m.KycAsmState })));
const PartiesHub = lazy(() => import("./pages/Parties.tsx").then((m) => ({ default: m.PartiesHub })));
const PartyPage = lazy(() => import("./pages/Parties.tsx").then((m) => ({ default: m.PartyPage })));
const KycSenState = lazy(() => import("./pages/KycReps.tsx").then((m) => ({ default: m.KycSenState })));
const KycCandidate = lazy(() => import("./pages/KnowYourCandidates.tsx").then((m) => ({ default: m.KycCandidate })));
const EpisodePage = lazy(() => import("./pages/ElectionMatters.tsx").then((m) => ({ default: m.EpisodePage })));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SkyBackdrop />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading…</div>}>
          <Routes>
            <Route path="/test" element={<TestPage />} />
            <Route path="/" element={<Index />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/updates/:slug" element={<UpdatePost />} />
            <Route path="/write" element={<Write />} />
            <Route path="/chats" element={<Chats />} />
            <Route path="/members" element={<Members />} />
            <Route path="/hq" element={<HQ />} />
            <Route path="/ranks" element={<Ranks />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/backup" element={<Backup />} />
            <Route path="/phonenumbers" element={<PhoneNumbers />} />
            <Route path="/census" element={<Census />} />
            <Route path="/election-matters" element={<ElectionMattersHub />} />
            <Route path="/election-matters/:episode" element={<EpisodePage />} />
            <Route path="/parties" element={<PartiesHub />} />
            <Route path="/parties/:slug" element={<PartyPage />} />
            <Route path="/kyc" element={<KycHub />} />
            <Route path="/kyc/governor" element={<KycGovHub />} />
            <Route path="/kyc/governor/:slug" element={<KycGovState />} />
            <Route path="/kyc/senate" element={<KycSenHub />} />
            <Route path="/kyc/senate/:slug" element={<KycSenState />} />
            <Route path="/kyc/reps" element={<KycRepHub />} />
            <Route path="/kyc/reps/:slug" element={<KycRepState />} />
            <Route path="/kyc/assembly" element={<KycAsmHub />} />
            <Route path="/kyc/assembly/:slug" element={<KycAsmState />} />
            <Route path="/kyc/:race" element={<KycRace />} />
            <Route path="/kyc/:race/:slug" element={<KycCandidate />} />
            <Route path="/knowyourcandidates" element={<KycHub />} />
            <Route path="/knowyourcandidates/governor" element={<KycGovHub />} />
            <Route path="/knowyourcandidates/governor/:slug" element={<KycGovState />} />
            <Route path="/knowyourcandidates/senate" element={<KycSenHub />} />
            <Route path="/knowyourcandidates/senate/:slug" element={<KycSenState />} />
            <Route path="/knowyourcandidates/reps" element={<KycRepHub />} />
            <Route path="/knowyourcandidates/reps/:slug" element={<KycRepState />} />
            <Route path="/knowyourcandidates/assembly" element={<KycAsmHub />} />
            <Route path="/knowyourcandidates/assembly/:slug" element={<KycAsmState />} />
            <Route path="/knowyourcandidates/:race" element={<KycRace />} />
            <Route path="/knowyourcandidates/:race/:slug" element={<KycCandidate />} />
            <Route path="/:phone" element={<MemberPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
