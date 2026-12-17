'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import DynamicHero from '@/components/DynamicHero';
import PricingSection from '@/components/sections/PricingSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import CTASection from '@/components/sections/CTASection';
import AppnomicsCloud from '@/components/sections/AppnomicsCloud';
import FAQSection from '@/components/sections/FAQSection';
import Footer from '@/components/sections/Footer';
import Navbar from '@/components/Navbar';
import AppnomicsPlatfom from '@/components/sections/AppnomicsPlatfom';
import WhoThisIsFor from '@/components/sections/WhoIsThisFor';
import HeroPrompt from '@/components/HeroPrompt';
import type { TabId } from '@/components/HeroPrompt';



export default function HomePage() {
  const [idea, setIdea] = useState('');
  const [heroTab, setHeroTab] = useState<TabId>('builder');
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    if (!idea.trim()) return;
    console.log('Idea saved:', idea);
    router.push('/auth');
  };

  // const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
  //   if (e.key === 'Enter' && !e.shiftKey) {
  //     e.preventDefault();
  //     handleEnter();
  //   }
  // };

  return (
  <>
    <Navbar />
    <main className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      {/* <DynamicHero /> */}
      
      <div className="w-full bg-brand-tint">
        <HeroPrompt selectedTab={heroTab} onTabChange={setHeroTab} />
      </div>
      <div className="flex-grow flex flex-col justify-center px-6 pt-6 pb-0 md:pt-8 w-full">  
        {/* 
          FIX 3: Ensure each internal section component uses 'w-full max-w-section mx-auto'
          inside their own files, or wrap them like this if you can't edit them:
        */}
        {/* Wider than the other sections, so it sits outside their wrapper. */}
        <PricingSection />
        <div className="w-full max-w-site mx-auto">
          <WhoThisIsFor />   
          <AppnomicsCloud />  
          <AppnomicsPlatfom />
          <PortfolioSection />
          <FAQSection />
          <CTASection />
        </div>
      </div>
    </main>
    <Footer />
  </>
);

}