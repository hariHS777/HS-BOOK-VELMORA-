import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogOut, BookOpen, Award, Sparkles, Compass, BookmarkCheck, ChevronRight, Bookmark, Flame, Calendar, Bell } from 'lucide-react';
import { User, Book } from '../types';
import ThreeDTiltCard from './ThreeDTiltCard';

interface BookstoreDashboardProps {
  user: User;
  onLogout: () => void;
}

const FEATURED_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Shadow of the Wind',
    author: 'Carlos Ruiz Zafón',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200',
    rating: 4.9,
    progress: 72,
    category: 'Gothic Mystery'
  },
  {
    id: '2',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=200',
    rating: 4.7,
    progress: 100,
    category: 'Classics'
  },
  {
    id: '3',
    title: 'Norwegian Wood',
    author: 'Haruki Murakami',
    coverUrl: 'https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&q=80&w=200',
    rating: 4.6,
    progress: 18,
    category: 'Modern Fiction'
  },
  {
    id: '4',
    title: 'A Gentleman in Moscow',
    author: 'Amor Towles',
    coverUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=200',
    rating: 4.8,
    progress: 45,
    category: 'Historical Fiction'
  }
];

export default function BookstoreDashboard({ user, onLogout }: BookstoreDashboardProps) {
  const [activeTab, setActiveTab] = useState<'lounge' | 'library' | 'events'>('lounge');
  const [readingStack, setReadingStack] = useState<Book[]>(FEATURED_BOOKS);
  const [completedCount, setCompletedCount] = useState(
    FEATURED_BOOKS.filter(b => b.progress === 100).length
  );

  const updateProgress = (bookId: string, delta: number) => {
    setReadingStack(prev =>
      prev.map(book => {
        if (book.id === bookId && book.progress !== undefined) {
          const nextProg = Math.min(100, Math.max(0, book.progress + delta));
          return { ...book, progress: nextProg };
        }
        return book;
      })
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-transparent text-[#E0D8D0] font-sans pb-16"
    >
      {/* Top Branded Bar */}
      <header className="border-b border-[#1F1F1F] bg-[#121212]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-full bg-[#C5A059] flex items-center justify-center text-[#0A0A0A] font-serif font-bold text-sm shadow-sm">
              V
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-widest uppercase text-white block">Velmora</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold block -mt-1 font-mono">Curated Bookshelf</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-[#1A1A1A] px-3.5 py-1.5 rounded-full border border-[#2A2A2A]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8E8E8E] font-mono">Velmora Premium Club</span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onLogout}
              className="flex items-center text-xs font-bold uppercase tracking-wider text-stone-400 hover:text-white bg-[#1A1A1A] hover:bg-stone-900 px-4 py-2.5 rounded-lg border border-[#2A2A2A] hover:border-stone-700 transition-all duration-300 cursor-pointer"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </motion.button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 mt-8">
        {/* Welcome Section */}
        <div className="bg-[#121212] text-[#E0D8D0] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl border border-[#1F1F1F] mb-8">
          {/* Subtle background art elements */}
          <div className="absolute right-0 top-0 w-80 h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))_from-[#C5A059]_to-transparent] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-[#C5A059]/10 border border-[#C5A059]/25 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest mb-4">
                <Award className="h-3.5 w-3.5" />
                <span>Bibliophile Member</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                Welcome back to the sanctuary, {user.name || 'Dear Reader'}!
              </h1>
              <p className="text-[#8E8E8E] text-sm max-w-xl font-sans leading-relaxed">
                "A room without books is like a body without a soul." Your personalized bookcase is synced and waiting. Enjoy your quiet reading moments.
              </p>
            </div>

            {/* Simulated Membership Card */}
            <div className="bg-gradient-to-br from-[#1A1A1A] via-[#101010] to-[#1F1F1F] text-stone-200 p-5 rounded-xl border border-[#2A2A2A] w-full md:w-80 shadow-lg relative group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[9px] font-mono tracking-[0.2em] text-[#C5A059] block uppercase">Velmora ID Card</span>
                  <span className="text-xs font-bold font-sans text-[#E0D8D0]">{user.email}</span>
                </div>
                <Sparkles className="h-5 w-5 text-[#C5A059]" />
              </div>
              
              <div className="mb-4">
                <span className="text-[9px] text-[#8E8E8E] block uppercase tracking-wider">Accumulated Points</span>
                <span className="text-xl font-mono font-semibold tracking-tight text-[#E0D8D0]">4,820 Points</span>
              </div>

              {/* Barcode representation */}
              <div className="bg-white p-2 rounded flex flex-col items-center">
                <div className="h-7 w-full flex items-center justify-between overflow-hidden opacity-90 select-none">
                  {/* CSS Bars simulation */}
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-black h-full"
                      style={{
                        width: `${(i % 3 === 0 ? 3 : i % 2 === 0 ? 1 : 2) * 1.5}px`,
                        marginRight: '1px'
                      }}
                    />
                  ))}
                </div>
                <span className="text-[8px] font-mono font-bold tracking-widest text-black mt-1 uppercase">
                  *VLM-{user.name ? user.name.toUpperCase().slice(0, 3) : 'RDR'}-2026*
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#1F1F1F] mb-8 overflow-x-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('lounge')}
            className={`py-4 px-6 font-sans text-xs uppercase tracking-widest font-bold border-b-2 transition-all duration-250 cursor-pointer shrink-0 ${
              activeTab === 'lounge'
                ? 'border-[#C5A059] text-[#C5A059]'
                : 'border-transparent text-[#8E8E8E] hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              <Compass className="h-4 w-4" />
              Reading Lounge
            </span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('library')}
            className={`py-4 px-6 font-sans text-xs uppercase tracking-widest font-bold border-b-2 transition-all duration-250 cursor-pointer shrink-0 ${
              activeTab === 'library'
                ? 'border-[#C5A059] text-[#C5A059]'
                : 'border-transparent text-[#8E8E8E] hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              <BookmarkCheck className="h-4 w-4" />
              Curated Bookshelf
            </span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('events')}
            className={`py-4 px-6 font-sans text-xs uppercase tracking-widest font-bold border-b-2 transition-all duration-250 cursor-pointer shrink-0 ${
              activeTab === 'events'
                ? 'border-[#C5A059] text-[#C5A059]'
                : 'border-transparent text-[#8E8E8E] hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Literary Events
            </span>
          </motion.button>
        </div>

        {/* Tab Content */}
        {activeTab === 'lounge' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Active Reading Progress */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#121212] border border-[#1F1F1F] rounded-2xl p-6 shadow-md">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif font-bold text-xl text-white">Your Active Reading Stack</h3>
                  <span className="text-xs text-[#8E8E8E] font-mono">Click +/- to update page sync</span>
                </div>

                <div className="space-y-4">
                  {readingStack.map(book => (
                    <div key={book.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-[#0A0A0A] border border-[#1F1F1F] hover:border-[#C5A059]/30 transition-all duration-300 gap-4">
                      <div className="flex items-center space-x-4">
                        <ThreeDTiltCard maxTilt={25} scale={1.15} className="h-16 w-12 shrink-0 rounded overflow-hidden shadow-lg border border-[#2A2A2A]">
                          <img
                            src={book.coverUrl}
                            alt={book.title}
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </ThreeDTiltCard>
                        <div>
                          <span className="text-[9px] text-[#C5A059] font-bold uppercase tracking-widest block font-mono">
                            {book.category}
                          </span>
                          <h4 className="font-serif font-semibold text-white leading-tight">
                            {book.title}
                          </h4>
                          <span className="text-xs text-[#8E8E8E] block">
                            by {book.author}
                          </span>
                        </div>
                      </div>

                      {/* Reading Progress Controls */}
                      <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#1F1F1F]">
                        <div className="w-32 sm:w-28">
                          <div className="flex justify-between items-center text-xs mb-1">
                            <span className="text-[#8E8E8E] font-semibold">Progress</span>
                            <span className="font-bold text-white font-mono">{book.progress}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#C5A059] rounded-full transition-all duration-300"
                              style={{ width: `${book.progress}%` }}
                            />
                          </div>
                        </div>
                         <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={() => updateProgress(book.id, -10)}
                            disabled={book.progress === 0}
                            className="h-8 w-8 rounded-lg bg-[#121212] border border-[#2A2A2A] text-stone-200 hover:bg-[#1A1A1A] hover:border-[#C5A059]/40 active:bg-stone-900 flex items-center justify-center font-bold text-sm transition-all cursor-pointer disabled:opacity-30"
                          >
                            -
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={() => updateProgress(book.id, 10)}
                            disabled={book.progress === 100}
                            className="h-8 w-8 rounded-lg bg-[#121212] border border-[#2A2A2A] text-stone-200 hover:bg-[#1A1A1A] hover:border-[#C5A059]/40 active:bg-stone-900 flex items-center justify-center font-bold text-sm transition-all cursor-pointer disabled:opacity-30"
                          >
                            +
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inspiration Quote */}
              <div className="bg-[#1A1612] border border-[#C5A059]/15 rounded-2xl p-6 italic font-serif text-[#C5A059] text-center relative">
                <span className="text-4xl text-[#C5A059]/30 font-serif absolute left-4 top-2 select-none">“</span>
                <p className="px-6 relative z-10 leading-relaxed text-sm">
                  "The reading of all good books is like a conversation with the finest minds of past centuries."
                </p>
                <span className="block text-xs font-semibold uppercase tracking-widest text-[#8E8E8E] not-italic font-sans mt-3">
                  — René Descartes
                </span>
              </div>
            </div>

            {/* Right Column: Member Perks & Curations */}
            <div className="space-y-6">
              {/* Daily Streak Card */}
              <ThreeDTiltCard maxTilt={8} scale={1.02} className="w-full rounded-2xl shadow-md">
                <div className="bg-[#121212] border border-[#1F1F1F] rounded-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-[#1A1612] border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059]">
                      <Flame className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-[#8E8E8E] font-bold uppercase block tracking-widest font-mono">
                        Your Reading Streak
                      </span>
                      <h4 className="font-serif font-bold text-white text-lg">
                        5 Days Active
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs text-[#8E8E8E] font-sans leading-relaxed mb-4">
                    Keep it up! Reach a 7-day reading streak to unlock a complimentary specialty blend espresso coupon valid at our Bookstore Espresso Counter.
                  </p>
                  <div className="flex justify-between gap-1.5">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono border ${
                          i < 5
                            ? 'bg-[#C5A059] border-[#C5A059] text-[#0A0A0A]'
                            : 'bg-[#0A0A0A] border-[#2A2A2A] text-stone-600'
                        }`}>
                          {day}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ThreeDTiltCard>

              {/* Bookstore Notices */}
              <div className="bg-[#121212] border border-[#1F1F1F] rounded-2xl p-6 shadow-md">
                <h3 className="font-serif font-bold text-white mb-4 flex items-center gap-2">
                  <Bell className="h-5 w-5 text-[#C5A059]" />
                  Store Bulletins
                </h3>
                <div className="space-y-4">
                  <div className="border-l-2 border-[#C5A059] pl-3 py-0.5">
                    <span className="text-[9px] text-[#C5A059] font-bold uppercase tracking-widest font-mono block">
                      Club Feature
                    </span>
                    <h5 className="font-semibold text-sm text-white">
                      Author Meet & Greet
                    </h5>
                    <p className="text-xs text-[#8E8E8E] leading-normal">
                      Join us this Saturday for a live conversation and signing session with Amor Towles in our main courtyard.
                    </p>
                  </div>

                  <div className="border-l-2 border-[#2A2A2A] pl-3 py-0.5">
                    <span className="text-[9px] text-[#8E8E8E] font-bold uppercase tracking-widest font-mono block">
                      Lounge Update
                    </span>
                    <h5 className="font-semibold text-sm text-white">
                      Curated Spring Catalogs
                    </h5>
                    <p className="text-xs text-[#8E8E8E] leading-normal">
                      Explore our Spring highlights stack at 15% discount for premium members.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'library' && (
          <div className="bg-[#121212] border border-[#1F1F1F] rounded-2xl p-8 text-center max-w-2xl mx-auto shadow-md">
            <Bookmark className="h-12 w-12 text-stone-700 mx-auto mb-4" />
            <h3 className="font-serif font-bold text-2xl text-white mb-2">My Curated Bookcases</h3>
            <p className="text-[#8E8E8E] text-sm font-sans mb-6 leading-relaxed">
              Create custom collections to categorize your physical and digital libraries. Track books borrowed, lent, or wish-listed with elegant notes.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div className="p-4 border border-[#2A2A2A] bg-[#0A0A0A] rounded-xl hover:border-[#C5A059]/35 transition-all duration-200">
                <span className="text-[#C5A059] font-mono text-[9px] font-bold block uppercase tracking-wider">
                  Stack 01
                </span>
                <h5 className="font-serif font-semibold text-white">Nightstand Favorites</h5>
                <span className="text-xs text-[#8E8E8E] block mt-1">12 Books · 3 In Progress</span>
              </div>
              <div className="p-4 border border-[#2A2A2A] bg-[#0A0A0A] rounded-xl hover:border-[#C5A059]/35 transition-all duration-200">
                <span className="text-[#C5A059] font-mono text-[9px] font-bold block uppercase tracking-wider">
                  Stack 02
                </span>
                <h5 className="font-serif font-semibold text-white">Summer Reading Challenge</h5>
                <span className="text-xs text-[#8E8E8E] block mt-1">8 Books · 0 In Progress</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="bg-[#121212] border border-[#1F1F1F] rounded-2xl p-8 shadow-md">
            <h3 className="font-serif font-bold text-2xl text-white mb-6 text-center">Upcoming Literary Events</h3>
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  date: 'JUL 12',
                  time: '6:30 PM',
                  title: 'An Evening with Amor Towles',
                  desc: 'Deep dive discussion on historical settings, modern storytelling, and audience Q&A followed by signature tea.',
                  spots: '24 seats left'
                },
                {
                  date: 'JUL 20',
                  time: '7:00 PM',
                  title: 'Classic Literature Socratic Circle',
                  desc: 'A relaxed structured debate focused on Fitzgerald\'s representation of modern luxury in the roaring twenties.',
                  spots: '10 seats left'
                },
                {
                  date: 'AUG 05',
                  time: '4:00 PM',
                  title: 'Vintage Bookbinding Masterclass',
                  desc: 'Hands-on historical binding restoration techniques with our head conservator, Master Thomas Blake.',
                  spots: 'Fully Booked'
                }
              ].map((ev, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-start border border-[#2A2A2A] bg-[#0A0A0A] rounded-xl p-5 hover:bg-[#121212] transition-all gap-4">
                  <div className="bg-[#1A1612] border border-[#C5A059]/20 text-[#C5A059] p-3 rounded-lg text-center shrink-0 w-20 sm:w-24">
                    <span className="block text-sm font-bold tracking-tight font-mono">{ev.date}</span>
                    <span className="block text-[10px] font-semibold text-[#8E8E8E] font-mono uppercase mt-0.5">{ev.time}</span>
                  </div>
                  <div className="grow">
                    <h4 className="font-serif font-bold text-white text-base">{ev.title}</h4>
                    <p className="text-xs text-[#8E8E8E] mt-1 font-sans leading-relaxed">{ev.desc}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className={`inline-block text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                        ev.spots === 'Fully Booked'
                          ? 'bg-red-950/40 text-red-400'
                          : 'bg-emerald-950/40 text-emerald-450'
                      }`}>
                        {ev.spots}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-stone-600 shrink-0 self-center hidden sm:block" />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </motion.div>
  );
}
