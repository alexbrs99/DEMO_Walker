import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/home/Hero';
import { Benefits } from '../components/home/Benefits';
import { Programs } from '../components/home/Programs';
import { ProgramComparison } from '../components/home/ProgramComparison';
import { ProgramPreview } from '../components/home/ProgramPreview';
import { About } from '../components/home/About';
import { Philosophy } from '../components/home/Philosophy';
import { TransformationShowcase } from '../components/home/TransformationShowcase';
import { Guarantee } from '../components/home/Guarantee';
import { FAQ } from '../components/home/FAQ';
import { FinalCTA } from '../components/home/FinalCTA';
import { useDocumentTitle } from '../utils/useDocumentTitle';

export function Home() {
  useDocumentTitle(
    'WALKER PERFORMANCE — Build a Body That Performs',
    'Structured digital training systems by James Walker (fictional demonstration prototype). Explore FOUNDATION, BUILD, and PERFORM.'
  );

  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Programs />
        <ProgramComparison />
        <ProgramPreview />
        <About />
        <Philosophy />
        <TransformationShowcase />
        <Guarantee />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
