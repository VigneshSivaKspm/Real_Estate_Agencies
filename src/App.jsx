import React, { useEffect, useMemo, useRef, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { BRAND_CONFIG } from './config/brand';
import { PROPERTIES } from './data/properties';
import { GALLERY_ITEMS } from './data/gallery';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';

import { UtilityBar } from './components/UtilityBar';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { PropertyDialog } from './components/PropertyDialog';
import { GalleryLightbox } from './components/GalleryLightbox';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';

import { Hero } from './sections/Hero';
import { PropertyDiscovery } from './sections/PropertyDiscovery';
import { Statistics } from './sections/Statistics';
import { FeaturedProperties } from './sections/FeaturedProperties';
import { PropertyCollections } from './sections/PropertyCollections';
import { About } from './sections/About';
import { Locations } from './sections/Locations';
import { Services } from './sections/Services';
import { SelectionStandards } from './sections/SelectionStandards';
import { PropertyJourney } from './sections/PropertyJourney';
import { ArchitecturalGallery } from './sections/ArchitecturalGallery';
import { LifestyleAmenities } from './sections/LifestyleAmenities';
import { InvestmentAdvisory } from './sections/InvestmentAdvisory';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Consultation } from './sections/Consultation';
import { Contact } from './sections/Contact';

const SECTION_IDS = ['home', 'properties', 'locations', 'services', 'about', 'contact'];

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const activeSection = useActiveSection(SECTION_IDS);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef(null);

  // Static Property Showcase Filtering State
  const [activeTab, setActiveTab] = useState('All Properties');
  const [discoveryCategory, setDiscoveryCategory] = useState('All Properties');
  const [discoveryLocation, setDiscoveryLocation] = useState('All Locations');
  const [discoveryBudget, setDiscoveryBudget] = useState('any');
  const [appliedFilters, setAppliedFilters] = useState({
    category: 'All Properties',
    location: 'All Locations',
    budgetId: 'any',
    investmentOnly: false,
  });

  // Dialog & Lightbox State
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      offset: 60,
      once: true,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, [prefersReducedMotion]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleDiscoverySubmit = () => {
    const categoryToTabMap = {
      'All Properties': 'All Properties',
      'Luxury Villas': 'Villas',
      'Premium Apartments': 'Apartments',
      'Residential Plots': 'Plots',
      'Commercial Spaces': 'Commercial',
      Farmhouses: 'Farmhouses',
      'Investment Properties': 'All Properties',
    };

    setActiveTab(categoryToTabMap[discoveryCategory] || 'All Properties');
    setAppliedFilters({
      category: discoveryCategory,
      location: discoveryLocation,
      budgetId: discoveryBudget,
      investmentOnly: discoveryCategory === 'Investment Properties',
    });
    scrollToSection('properties');
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setAppliedFilters((prev) => ({
      ...prev,
      category: 'All Properties',
      investmentOnly: false,
    }));
  };

  const handleSelectCollection = (collection) => {
    setActiveTab(collection.filterTab);
    setDiscoveryCategory(collection.discoveryCategory);
    setAppliedFilters({
      category: collection.discoveryCategory,
      location: 'All Locations',
      budgetId: 'any',
      investmentOnly: collection.discoveryCategory === 'Investment Properties',
    });
    scrollToSection('properties');
  };

  const handleSelectLocation = (city) => {
    setDiscoveryLocation(city);
    setActiveTab('All Properties');
    setAppliedFilters({
      category: 'All Properties',
      location: city,
      budgetId: 'any',
      investmentOnly: false,
    });
    scrollToSection('properties');
  };

  const handleExploreInvestment = () => {
    setActiveTab('All Properties');
    setDiscoveryCategory('Investment Properties');
    setDiscoveryLocation('All Locations');
    setDiscoveryBudget('any');
    setAppliedFilters({
      category: 'Investment Properties',
      location: 'All Locations',
      budgetId: 'any',
      investmentOnly: true,
    });
    scrollToSection('properties');
  };

  const handleResetFilters = () => {
    setActiveTab('All Properties');
    setDiscoveryCategory('All Properties');
    setDiscoveryLocation('All Locations');
    setDiscoveryBudget('any');
    setAppliedFilters({
      category: 'All Properties',
      location: 'All Locations',
      budgetId: 'any',
      investmentOnly: false,
    });
  };

  const handleFooterCollectionClick = (filterTab) => {
    setActiveTab(filterTab);
    setAppliedFilters({
      category: 'All Properties',
      location: 'All Locations',
      budgetId: 'any',
      investmentOnly: false,
    });
  };

  const filteredProperties = useMemo(() => {
    const selectedBudgetObj = BRAND_CONFIG.budgetRanges.find(
      (b) => b.id === appliedFilters.budgetId
    );

    return PROPERTIES.filter((prop) => {
      if (activeTab !== 'All Properties' && prop.tabCategory !== activeTab) {
        return false;
      }
      if (appliedFilters.investmentOnly && !prop.isInvestmentEligible) {
        return false;
      }
      if (
        appliedFilters.location !== 'All Locations' &&
        prop.city !== appliedFilters.location &&
        !prop.location.toLowerCase().includes(appliedFilters.location.toLowerCase())
      ) {
        return false;
      }
      if (selectedBudgetObj && selectedBudgetObj.id !== 'any') {
        if (
          prop.priceNumeric < selectedBudgetObj.min ||
          prop.priceNumeric > selectedBudgetObj.max
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeTab, appliedFilters]);

  const activeFiltersSummary = useMemo(() => {
    const parts = [];
    if (activeTab !== 'All Properties') parts.push(activeTab);
    if (appliedFilters.investmentOnly) parts.push('Investment Showcase');
    if (appliedFilters.location !== 'All Locations') parts.push(appliedFilters.location);
    if (appliedFilters.budgetId !== 'any') {
      const b = BRAND_CONFIG.budgetRanges.find((item) => item.id === appliedFilters.budgetId);
      if (b) parts.push(b.label);
    }
    return parts.length > 0 ? `Active filter: ${parts.join(' · ')}` : '';
  }, [activeTab, appliedFilters]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#20282F]">
      <a href="#main-content" className="skip-link">
        Skip to Main Content
      </a>

      <UtilityBar />

      <Header
        activeSection={activeSection}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        menuButtonRef={mobileMenuButtonRef}
      />

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
        returnFocusRef={mobileMenuButtonRef}
      />

      <main id="main-content" className="flex-1">
        <Hero />

        <PropertyDiscovery
          selectedCategory={discoveryCategory}
          onCategoryChange={setDiscoveryCategory}
          selectedLocation={discoveryLocation}
          onLocationChange={setDiscoveryLocation}
          selectedBudget={discoveryBudget}
          onBudgetChange={setDiscoveryBudget}
          onDiscover={handleDiscoverySubmit}
          onReset={handleResetFilters}
        />

        <Statistics />

        <FeaturedProperties
          properties={filteredProperties}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          activeFiltersSummary={activeFiltersSummary}
          onResetFilters={handleResetFilters}
          onExploreProperty={(prop) => setSelectedProperty(prop)}
        />

        <PropertyCollections onSelectCollection={handleSelectCollection} />

        <About />

        <Locations onSelectLocation={handleSelectLocation} />

        <Services />

        <SelectionStandards />

        <PropertyJourney />

        <ArchitecturalGallery onOpenLightbox={(idx) => setLightboxIndex(idx)} />

        <LifestyleAmenities />

        <InvestmentAdvisory onExploreInvestment={handleExploreInvestment} />

        <Testimonials />

        <FAQ />

        <Consultation />

        <Contact />
      </main>

      <Footer onSelectCollection={handleFooterCollectionClick} />

      <ScrollToTop />

      <PropertyDialog
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onPreviewVisit={() => {
          setSelectedProperty(null);
          setTimeout(() => scrollToSection('consultation'), 100);
        }}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
