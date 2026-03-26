/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Story from './components/Story';
import Quiz from './components/Quiz';
import Social from './components/Social';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dp-black selection:bg-dp-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Story />
        <Quiz />
        <Social />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
