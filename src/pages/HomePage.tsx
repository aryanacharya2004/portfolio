import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '@/sections/Hero/HeroSection';
import { AboutSection } from '@/sections/About/AboutSection';
import { ExperienceSection } from '@/sections/Experience/ExperienceSection';
import { SkillsSection } from '@/sections/Skills/SkillsSection';
import { ProjectsSection } from '@/sections/Projects/ProjectsSection';
import { ArchitectureSection } from '@/sections/Architecture/ArchitectureSection';
import { TestingSection } from '@/sections/Testing/TestingSection';
import { EducationSection } from '@/sections/Education/EducationSection';
import { ResumeSection } from '@/sections/Resume/ResumeSection';
import { ContactSection } from '@/sections/Contact/ContactSection';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export const HomePage: React.FC = () => {
  const location = useLocation();

  useDocumentMeta({
    title: 'Aryan Acharya — Software Developer, Full-Stack & SDET',
    description:
      'Portfolio of Aryan Acharya — Software Developer, Full-Stack Web Developer, and SDET building healthcare, educational, and web platforms with PHP, CodeIgniter, JavaScript, TypeScript, MySQL, and test automation.',
    canonical: 'https://aryanacharya.netlify.app/',
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <ArchitectureSection />
      <TestingSection />
      <EducationSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
};
