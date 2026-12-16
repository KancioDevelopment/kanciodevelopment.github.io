import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import ScrollToTop from './components/ScrollToTop'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductsSection from './components/ProductsSection'
import About from './components/About'
import CaseStudiesSection from './components/CaseStudiesSection'
import Services from './components/Services'
import CompanySection from './components/CompanySection'
import ContactSection from './components/ContactSection'
import Blogs from './components/Blogs'
import BlogPost from './components/BlogPost'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsOfService from './components/TermsOfService'
import SyaratLayanan from './components/SyaratLayanan'
import KebijakanPrivasi from './components/KebijakanPrivasi'
import AdManager from './components/AdManager'
import FloatingConcierge from './components/FloatingConcierge'

// Product Pages
import QuranMindPage from './pages/QuranMindPage'
import ApotekAppBpjsGuidePage from './pages/docs/apotekapp/ApotekAppBpjsGuidePage'
import ApotekAppPresensiGuidePage from './pages/docs/apotekapp/ApotekAppPresensiGuidePage'

import CatetUangPage from './pages/CatetUangPage'
import CustomAppsPage from './pages/CustomAppsPage'
import AIIntegrationPage from './pages/AIIntegrationPage'

// Service Pages
import ServicesPage from './pages/ServicesPage'
import CustomSolutionPage from './pages/services/CustomSolutionPage'
import AIServicePage from './pages/services/AIServicePage'
import ConsultingPage from './pages/services/ConsultingPage'

// Admin / Editor
import AdminPage from './pages/AdminPage'
import NewsEditorPage from './pages/NewsEditorPage'

// Support Page
import SupportPage from './pages/SupportPage'

import './App.css'
import { useSEO } from './hooks/useSEO'

const HomePage: React.FC = () => {
  useSEO({
    title: 'Kancio — Perangkat Lunak dari Persoalan Bisnis Sehari-hari',
    description:
      'Kancio adalah perusahaan perangkat lunak independen di Indonesia yang mengembangkan ApotekApp untuk pengelolaan apotek dan PulsaApp untuk transaksi produk digital, serta layanan rekayasa perangkat lunak kustom.',
    keywords:
      'kancio, perangkat lunak bisnis, apotekapp, aplikasi apotek, pengelolaan stok obat, fefo, pulsaapp, ppob, pengembangan perangkat lunak kustom',
    canonicalUrl: 'https://kancio.com/',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://kancio.com/#organization',
          name: 'Kancio Development',
          url: 'https://kancio.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://kancio.com/favicon.ico',
          },
          sameAs: [
            'https://github.com/KancioDevelopment',
            'https://ppob.kancio.com',
            'https://apotek.kancio.com',
          ],
        },
        {
          '@type': 'WebSite',
          '@id': 'https://kancio.com/#website',
          url: 'https://kancio.com',
          name: 'Kancio',
          description: 'Perangkat lunak dari persoalan bisnis sehari-hari.',
          publisher: {
            '@id': 'https://kancio.com/#organization',
          },
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: 'https://kancio.com/blogs?q={search_term_string}',
            },
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    },
  })

  return (
    <main>
      <Hero />
      <ProductsSection />
      <About />
      <CaseStudiesSection />
      <Services />
      <CompanySection />
      <ContactSection />
    </main>
  )
}

const ExternalRedirect: React.FC<{ to: string; label: string }> = ({ to, label }) => {
  React.useEffect(() => {
    window.location.replace(to)
  }, [to])

  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 640, padding: '4rem 0' }}>
        <p style={{ marginBottom: '1rem' }}>
          Mengalihkan ke halaman resmi <strong>{label}</strong>…
        </p>
        <a href={to} className="btn btn--primary">
          Buka {label} ↗
        </a>
      </div>
    </main>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <div className="App">
            <AdManager />
            <Header />
            <Routes>
              {/* Home */}
              <Route path="/" element={<HomePage />} />

              {/* Blog / Catatan */}
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blog/:slug" element={<BlogPost />} />

              {/* Product Pages */}
              <Route path="/products/pulsaapp" element={<ExternalRedirect to="https://ppob.kancio.com/" label="PulsaApp" />} />
              <Route path="/products/quranmind" element={<QuranMindPage />} />
              <Route path="/products/apotekapp" element={<ExternalRedirect to="https://apotek.kancio.com/" label="ApotekApp" />} />
              <Route path="/products/apotekapp/bpjs-guide" element={<ApotekAppBpjsGuidePage />} />
              <Route path="/products/apotekapp/presensi-guide" element={<ApotekAppPresensiGuidePage />} />

              <Route path="/products/catetUang" element={<CatetUangPage />} />
              <Route path="/products/custom-apps" element={<CustomAppsPage />} />
              <Route path="/products/ai-integration" element={<AIIntegrationPage />} />

              {/* Service Pages */}
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/custom-solution" element={<CustomSolutionPage />} />
              <Route path="/services/ai-integration" element={<AIServicePage />} />
              <Route path="/services/consulting" element={<ConsultingPage />} />

              {/* Admin */}
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/news-editor" element={<NewsEditorPage />} />

              {/* Support */}
              <Route path="/support" element={<SupportPage />} />

              {/* Legal */}
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/syarat-layanan" element={<SyaratLayanan />} />
              <Route path="/kebijakan-privasi" element={<KebijakanPrivasi />} />
            </Routes>
            <Footer />
            <FloatingConcierge />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
