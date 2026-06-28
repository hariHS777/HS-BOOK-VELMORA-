"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface Author {
  id: number;
  name: string;
  years: string;
  century: string;
  bio: string;
  books: string[];
  image: string;
}

// Curated Author Data with historical portraits & atmospheric imagery
const authorsData: Author[] = [
  {
    id: 1,
    name: "Miguel de Cervantes",
    years: "1547 - 1616",
    century: "16th-17th",
    bio: "Spanish novelist, poet, and playwright, widely regarded as one of the world's preeminent novelists.",
    books: ["Don Quixote"],
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Leo Tolstoy",
    years: "1828 - 1910",
    century: "19th-20th",
    bio: "Russian writer who is regarded as one of the greatest authors of all time, known for epic realist fiction.",
    books: ["Anna Karenina", "War and Peace"],
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "F. Scott Fitzgerald",
    years: "1896 - 1940",
    century: "19th-20th",
    bio: "American novelist and essayist, whose works illustrate the flamboyance and excess of the Jazz Age.",
    books: ["The Great Gatsby"],
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Herman Melville",
    years: "1819 - 1891",
    century: "19th",
    bio: "American novelist, short story writer, and poet of the American Renaissance period.",
    books: ["Moby-Dick"],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Jane Austen",
    years: "1775 - 1817",
    century: "18th-19th",
    bio: "English novelist known primarily for her six major novels, which interpret and critique the British landed gentry.",
    books: ["Pride and Prejudice"],
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "George Orwell",
    years: "1903 - 1950",
    century: "20th",
    bio: "English novelist, essayist, journalist, and critic, famous for his lucid prose and opposition to totalitarianism.",
    books: ["1984", "Animal Farm"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 7,
    name: "J. R. R. Tolkien",
    years: "1892 - 1973",
    century: "19th-20th",
    bio: "English philologist, scholar, and author best known for his high fantasy legendary legendarium.",
    books: ["The Lord of the Rings", "The Hobbit"],
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 8,
    name: "J. K. Rowling",
    years: "1965 - Present",
    century: "20th-21st",
    bio: "British author and philanthropist, creator of the globally acclaimed wizarding world.",
    books: ["Harry Potter Series"],
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 9,
    name: "Homer",
    years: "Ancient Greek Poet",
    century: "Ancient",
    bio: "The legendary author of the foundational works of Western literature.",
    books: ["The Odyssey", "The Iliad"],
    image: "https://images.unsplash.com/photo-1546521343-4eb2c01aa44b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 10,
    name: "Kalki Krishnamurthy",
    years: "1899 - 1954",
    century: "19th-20th",
    bio: "Indian writer, journalist, and independence activist, celebrated for his monumental historical fiction.",
    books: ["Ponniyin Selvan", "Sivagamiyin Sapatham"],
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop"
  }
];

// Floating Golden Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 25 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-amber-400 to-yellow-600 opacity-30"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -70, 0],
            x: [0, Math.random() * 25 - 12.5, 0],
            opacity: [0.1, 0.7, 0.1],
          }}
          transition={{
            duration: Math.random() * 12 + 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Reusable Author Card Component
const AuthorCard = ({ author }: { author: Author }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative backdrop-blur-md bg-neutral-900/60 border border-neutral-800/80 rounded-2xl overflow-hidden p-5 flex flex-col justify-between hover:border-amber-500/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_40px_rgba(245,158,11,0.2)]"
    >
      <div>
        {/* Author Image Containers with Glow Frame */}
        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-6 border border-amber-500/20 group-hover:border-amber-400/60 transition-colors duration-500 shadow-inner bg-neutral-950 flex items-center justify-center">
          <motion.img
            src={author.image}
            alt={author.name}
            className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          {/* Subtle gold overlay vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end pointer-events-none">
            <span className="text-[10px] font-mono tracking-widest text-amber-400/90 bg-black/60 px-2 py-1 rounded backdrop-blur-sm border border-amber-500/20">
              {author.century}
            </span>
          </div>
        </div>

        {/* Author Metadata */}
        <h3 className="text-2xl font-serif text-neutral-100 tracking-wide mb-1 group-hover:text-amber-400 transition-colors duration-300">
          {author.name}
        </h3>
        <p className="text-xs font-mono tracking-widest text-amber-500/80 mb-4 uppercase font-semibold">
          {author.years}
        </p>
        <p className="text-sm text-neutral-300 leading-relaxed font-light mb-6">
          {author.bio}
        </p>
      </div>

      <div>
        {/* Famous Books Section */}
        <div className="border-t border-neutral-800/80 pt-4 mb-5">
          <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 block mb-1">
            Masterpieces
          </span>
          <p className="text-sm italic font-serif text-amber-100/90 line-clamp-1">
            {author.books.join(", ")}
          </p>
        </div>

        {/* Premium Button */}
        <button
          onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(author.name + " author biography works")}`, "_blank")}
          className="w-full relative py-3 rounded-xl bg-gradient-to-r from-amber-500/15 to-amber-600/10 border border-amber-500/40 text-amber-400 font-medium tracking-wide text-sm overflow-hidden transition-all duration-300 hover:text-black group-hover:border-amber-400 shadow-lg cursor-pointer"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 -z-10" />
          <span className="relative z-10 flex items-center justify-center gap-1.5 font-mono uppercase text-xs font-bold tracking-wider">
            <span>Explore Author</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </span>
        </button>
      </div>
    </motion.div>
  );
};

export default function AuthorGallery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCentury, setSelectedCentury] = useState("All");

  // Filter criteria lists
  const filterOptions = ["All", "Ancient", "16th-17th", "18th-19th", "19th", "20th", "21st"];

  // Search and Filter Logic
  const filteredAuthors = useMemo(() => {
    return authorsData.filter((author) => {
      const matchesSearch = author.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            author.books.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCentury = selectedCentury === "All" || author.century.includes(selectedCentury);

      return matchesSearch && matchesCentury;
    });
  }, [searchQuery, selectedCentury]);

  return (
    <div className="min-h-screen bg-[#050608] text-white relative font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200 py-16 px-4 sm:px-8 lg:px-16 overflow-x-hidden">
      
      {/* Cinematic Ambient lighting and Background particles */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-yellow-600/10 rounded-full blur-[160px] pointer-events-none" />
      <FloatingParticles />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Navigation Bar */}
        <div className="mb-12 flex justify-between items-center border-b border-neutral-800/80 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900/80 hover:bg-amber-500/20 border border-neutral-800 hover:border-amber-500/50 text-xs font-mono text-amber-400 transition-all uppercase tracking-widest shadow-md"
          >
            <span>← Return to Main Sanctuary</span>
          </Link>
          <div className="text-[10px] font-mono tracking-[0.3em] text-neutral-500 uppercase hidden sm:block">
            ARCHIVE PORTAL / AUTHORS
          </div>
        </div>

        {/* HERO SECTION */}
        <header className="text-center mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-mono tracking-[0.4em] text-amber-500 uppercase block mb-3 font-semibold">
              CELESTIAL LITERARY ARCHIVES
            </span>
            <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-neutral-100 via-amber-100 to-amber-500/80 mb-4">
              World’s Greatest Authors
            </h1>
            <p className="text-neutral-400 max-w-xl mx-auto font-light tracking-wide text-lg">
              Explore the timeless luminaries and visionaries behind humanity's immortal classics.
            </p>
            <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-amber-500/70 to-transparent mx-auto mt-6" />
          </motion.div>
        </header>

        {/* CONTROLS: SEARCH & FILTER BAR */}
        <section className="mb-14 flex flex-col md:flex-row gap-5 items-center justify-between backdrop-blur-xl bg-neutral-900/50 p-5 rounded-2xl border border-neutral-800/80 shadow-2xl">
          {/* Search Inputs */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search author or classic masterpiece..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950/90 border border-neutral-800 text-sm text-neutral-200 placeholder-neutral-500 px-5 py-3.5 rounded-xl focus:outline-none focus:border-amber-500 transition-colors shadow-inner"
            />
            <span className="absolute right-4 top-4 text-amber-500 text-xs">⚡</span>
          </div>

          {/* Century Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedCentury(opt)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase border transition-all duration-300 ${
                  selectedCentury === opt
                    ? "bg-gradient-to-r from-amber-500/20 to-yellow-600/20 border-amber-500 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.25)] scale-105"
                    : "bg-neutral-950/50 border-neutral-800/80 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                }`}
              >
                {opt === "All" || opt === "Ancient" ? opt : `${opt} Century`}
              </button>
            ))}
          </div>
        </section>

        {/* AUTHOR GRID SECTION */}
        <motion.main layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredAuthors.map((author) => (
              <AuthorCard key={author.id} author={author} />
            ))}
          </AnimatePresence>
        </motion.main>

        {/* EMPTY STATE */}
        {filteredAuthors.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 border border-dashed border-neutral-800/80 rounded-3xl bg-neutral-900/20"
          >
            <p className="text-neutral-500 font-serif text-xl italic mb-2">No luminaries found matching your cognitive criteria.</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCentury("All"); }}
              className="mt-4 px-6 py-2 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-400 font-mono text-xs uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all"
            >
              Reset Filters
            </button>
          </motion.div>
        )}

        {/* Footer info */}
        <footer className="mt-24 pt-8 border-t border-neutral-800/60 text-center text-xs font-mono text-neutral-500 uppercase tracking-widest">
          VELMORA LITERARY SANCTUARY • CELESTIAL AUTHOR INDEX • ALL RIGHTS RESERVED
        </footer>
      </div>
    </div>
  );
}
