import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { FreeTrialBanner } from './components/FreeTrialBanner';
import { GoalsSection } from './components/GoalsSection';
import { HeroSection } from './components/HeroSection';
import { MethodologySection } from './components/MethodologySection';
import { Navbar } from './components/Navbar';
import { OnlineClassesSection } from './components/OnlineClassesSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsAndPricingSection } from './components/TestimonialsAndPricingSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyAndTeacherSection } from './components/WhyAndTeacherSection';
import { CourseOption, HelpTypeOption } from './data/mathContent';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseOption | ''>('');
  const [selectedHelpType, setSelectedHelpType] = useState<HelpTypeOption | ''>('');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCourse = (course: CourseOption) => {
    setSelectedCourse(course);
    scrollToContact();
  };

  const handleSelectGoal = (helpType: HelpTypeOption) => {
    setSelectedHelpType(helpType);
    scrollToContact();
  };

  const handleRequestTrial = () => {
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onRequestTrial={handleRequestTrial} />

      <main className="flex-1">
        <HeroSection onReserveFreeClass={handleRequestTrial} />
        <ServicesSection onSelectCourse={handleSelectCourse} />
        <GoalsSection onSelectGoal={handleSelectGoal} />
        <MethodologySection />
        <WhyAndTeacherSection />
        <OnlineClassesSection />
        <FreeTrialBanner onReserveFreeClass={handleRequestTrial} />
        <TestimonialsAndPricingSection onRequestInfo={handleRequestTrial} />
        <ContactSection
          preselectedCourse={selectedCourse}
          preselectedHelpType={selectedHelpType}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
        />
        <FaqSection />
      </main>

      <FinalCtaAndFooter
        onRequestTrial={handleRequestTrial}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
      />

      <WhatsAppButton onFallbackContact={handleRequestTrial} />

      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}
