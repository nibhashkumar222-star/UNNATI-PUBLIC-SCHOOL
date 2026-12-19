/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutVisionSection } from './components/AboutVisionSection';
import { LeadershipSection } from './components/LeadershipSection';
import { AcademicsSection } from './components/AcademicsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { GallerySection } from './components/GallerySection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedClass, setSelectedClass] = useState<string>('Play Group');
  const [enquiryInterest, setEnquiryInterest] = useState<
    'Admission' | 'Phone Callback' | 'Hostel & Transport'
  >('Admission');
  const [formTrigger, setFormTrigger] = useState<number>(0);

  const handleSelectClassForEnquiry = (classLabel: string) => {
    setSelectedClass(classLabel);
    setEnquiryInterest('Admission');
    setFormTrigger((prev) => prev + 1);
  };

  const handleRequestCallback = () => {
    setEnquiryInterest('Phone Callback');
    setFormTrigger((prev) => prev + 1);
    document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutVisionSection />
        <LeadershipSection />
        <AcademicsSection onSelectClassForEnquiry={handleSelectClassForEnquiry} />
        <FacilitiesSection />
        <GallerySection />
        <AdmissionsSection
          preselectedClass={selectedClass}
          preselectedInterest={enquiryInterest}
          resetTrigger={formTrigger}
        />
        <ContactSection onRequestCallback={handleRequestCallback} />
      </main>
      <Footer />
    </div>
  );
}
