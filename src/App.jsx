import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/layout/Layout'
import ErrorBoundary from './components/ui/ErrorBoundary'

const Home = lazy(() => import('./pages/Home'))
const KisanAI = lazy(() => import('./pages/KisanAI'))
const DiseaseAnalyzer = lazy(() => import('./pages/DiseaseAnalyzer'))
const Schemes = lazy(() => import('./pages/Schemes'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const KnowledgeCenter = lazy(() => import('./pages/KnowledgeCenter'))

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <div className="w-8 h-8 rounded-full border-2 border-primary-500/30 border-t-primary-500 animate-spin" />
      <p className="text-sm text-gray-500">Loading...</p>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-gray-950" />}>
        <Routes>
          <Route path="/" element={<Layout><Suspense fallback={<PageLoader />}><Home /></Suspense></Layout>} />
          <Route path="/kisan-ai" element={<Layout><Suspense fallback={<PageLoader />}><KisanAI /></Suspense></Layout>} />
          <Route path="/disease-analyzer" element={<Layout><Suspense fallback={<PageLoader />}><DiseaseAnalyzer /></Suspense></Layout>} />
          <Route path="/schemes" element={<Layout><Suspense fallback={<PageLoader />}><Schemes /></Suspense></Layout>} />
          <Route path="/dashboard" element={<Layout><Suspense fallback={<PageLoader />}><Dashboard /></Suspense></Layout>} />
          <Route path="/knowledge" element={<Layout><Suspense fallback={<PageLoader />}><KnowledgeCenter /></Suspense></Layout>} />
          <Route path="/copilot" element={<Layout><Suspense fallback={<PageLoader />}><KisanAI /></Suspense></Layout>} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
