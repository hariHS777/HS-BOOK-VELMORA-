export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverColor: string;
  textColor: string;
  embossColor: string;
  description: string;
  year: string;
  chapters: {
    title: string;
    content: string;
  }[];
}

export const booksData: Book[] = [
  {
    id: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "Sci-Fi",
    coverColor: "from-[#11241D] to-[#040C08]",
    textColor: "text-[#E6FFE6]",
    embossColor: "#A6FFB3",
    description: "A brilliant scientist creates a sapient creature in an unorthodox scientific experiment, leading to tragic consequences.",
    year: "1818",
    chapters: [
      {
        title: "Chapter 1",
        content: "I am by birth a Genevese, and my family is one of the most distinguished of that republic. My ancestors had been for many years counsellors and syndics, and my father had filled several public situations with honour and reputation."
      },
      {
        title: "Chapter 2",
        content: "We were brought up together; there was not quite a year difference in our ages. I need not say that we were strangers to any species of disunion or dispute."
      }
    ]
  },
  {
    id: "neuromancer",
    title: "Neuromancer",
    author: "William Gibson",
    genre: "Sci-Fi",
    coverColor: "from-[#004b50] to-[#050608]",
    textColor: "text-[#00f0ff]",
    embossColor: "#00f0ff",
    description: "The sky above the port was the color of television, tuned to a dead channel. A cyberpunk masterpiece of AI and cyberspace.",
    year: "1984",
    chapters: [
      {
        title: "Chapter 1: Chiba City Blues",
        content: "The sky above the port was the color of television, tuned to a dead channel. 'It's not like I'm using,' Case heard someone say, as he shouldered his way through the crowd around the door of the Chat."
      }
    ]
  },
  {
    id: "hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    coverColor: "from-[#503b10] to-[#1a1204]",
    textColor: "text-[#F8E7C5]",
    embossColor: "#D8B36A",
    description: "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, but a hobbit-hole, and that means comfort.",
    year: "1937",
    chapters: [
      {
        title: "Chapter 1: An Unexpected Party",
        content: "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat."
      }
    ]
  },
  {
    id: "name-of-the-wind",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genre: "Fantasy",
    coverColor: "from-[#7c2d12] to-[#270a04]",
    textColor: "text-[#ffedd5]",
    embossColor: "#fb923c",
    description: "The riveting first-person narrative of a young man who grows to be the most notorious magician his world has ever seen.",
    year: "2007",
    chapters: [
      {
        title: "Chapter 1: A Place for Demons",
        content: "It was night again. The Waystone Inn lay in silence, and it was a silence of three parts. The most obvious part was a hollow, echoing quiet, made by things that were lacking."
      }
    ]
  },
  {
    id: "baskervilles",
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    genre: "Mystery",
    coverColor: "from-[#3b0764] to-[#130124]",
    textColor: "text-[#e9d5ff]",
    embossColor: "#a855f7",
    description: "Sherlock Holmes and Dr. Watson investigate the legend of a supernatural hound stalking the Baskerville family on the dartmoor moors.",
    year: "1902",
    chapters: [
      {
        title: "Chapter 1: Mr. Sherlock Holmes",
        content: "Mr. Sherlock Holmes, who was usually very late in the mornings, save upon those not infrequent occasions when he was up all night, was seated at the breakfast table. I stood upon the hearth-rug and picked up the stick which our visitor had left behind him the night before."
      }
    ]
  },
  {
    id: "dorian-gray",
    title: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    genre: "Mystery",
    coverColor: "from-[#2C1D40] to-[#0E061A]",
    textColor: "text-[#F3E5FF]",
    embossColor: "#DDA0DD",
    description: "A philosophical mystery originating the archetype of a portrait that ages and decays in place of its subject.",
    year: "1890",
    chapters: [
      {
        title: "Chapter 1",
        content: "The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac."
      }
    ]
  },
  {
    id: "pride-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    coverColor: "from-[#500724] to-[#1f020d]",
    textColor: "text-[#fce7f3]",
    embossColor: "#ec4899",
    description: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    year: "1813",
    chapters: [
      {
        title: "Chapter 1",
        content: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families."
      }
    ]
  },
  {
    id: "gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Romance",
    coverColor: "from-[#112233] to-[#050C15]",
    textColor: "text-[#E6F2FF]",
    embossColor: "#80B3FF",
    description: "The story of the mysteriously wealthy Jay Gatsby and his passionate love for the beautiful Daisy Buchanan.",
    year: "1925",
    chapters: [
      {
        title: "Chapter 1",
        content: "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since."
      }
    ]
  },
  {
    id: "sapiens",
    title: "Sapiens: A Brief History",
    author: "Yuval Noah Harari",
    genre: "History",
    coverColor: "from-[#451a03] to-[#1c0801]",
    textColor: "text-[#fef08a]",
    embossColor: "#eab308",
    description: "Explores how Homo sapiens conquered Earth thanks to our unique ability to believe in shared collective myths.",
    year: "2011",
    chapters: [
      {
        title: "Chapter 1: An Animal of No Significance",
        content: "About 13.5 billion years ago, matter, energy, time and space came into being in what is known as the Big Bang. The story of these fundamental features of our universe is called physics."
      }
    ]
  },
  {
    id: "meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    genre: "History",
    coverColor: "from-[#362f1c] to-[#120f08]",
    textColor: "text-[#F8E7C5]",
    embossColor: "#D8B36A",
    description: "Personal writings of the Roman Emperor Marcus Aurelius on Stoic philosophy and spiritual reflections.",
    year: "180 AD",
    chapters: [
      {
        title: "Book One",
        content: "From my grandfather Verus I learned good morals and the government of my temper. From the reputation and remembrance of my father, modesty and a manly character."
      }
    ]
  },
  {
    id: "clean-code",
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Technology",
    coverColor: "from-[#1e3a8a] to-[#0a1536]",
    textColor: "text-[#dbeafe]",
    embossColor: "#3b82f6",
    description: "A handbook of agile software craftsmanship outlining principles, patterns, and practices for writing clean code.",
    year: "2008",
    chapters: [
      {
        title: "Chapter 1: Clean Code",
        content: "You are reading this book for two reasons. First, you are a programmer. Second, you want to be a better programmer. Good. We need better programmers."
      }
    ]
  },
  {
    id: "innovators",
    title: "The Innovators",
    author: "Walter Isaacson",
    genre: "Technology",
    coverColor: "from-[#0f172a] to-[#020617]",
    textColor: "text-[#e2e8f0]",
    embossColor: "#38bdf8",
    description: "How a group of hackers, geniuses, and geeks created the digital revolution and the modern computing era.",
    year: "2014",
    chapters: [
      {
        title: "Chapter 1: Ada Lovelace",
        content: "Lord Byron's daughter Ada Lovelace combined a poetic sensibility with mathematical genius to conceptualize the very first computer algorithm."
      }
    ]
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Peter Thiel",
    genre: "Business",
    coverColor: "from-[#064e3b] to-[#021f17]",
    textColor: "text-[#d1fae5]",
    embossColor: "#10b981",
    description: "Notes on startups, or how to build the future. Every moment in business happens only once.",
    year: "2014",
    chapters: [
      {
        title: "Chapter 1: The Challenge of the Future",
        content: "Whenever I interview someone for a job, I like to ask this question: 'What important truth do very few people agree with you on?'"
      }
    ]
  },
  {
    id: "principles",
    title: "Principles: Life and Work",
    author: "Ray Dalio",
    genre: "Business",
    coverColor: "from-[#14532d] to-[#051f0f]",
    textColor: "text-[#ecfdf5]",
    embossColor: "#34d399",
    description: "Ray Dalio shares the unconventional principles that helped him create Bridgewater Associates, one of the world's premier hedge funds.",
    year: "2017",
    chapters: [
      {
        title: "Part I: My Adventures",
        content: "Time is like a river that carries us forward into encounters with reality that require us to make decisions. We can't stop our movement down this river."
      }
    ]
  },
  {
    id: "life-3-0",
    title: "Life 3.0: Being Human in AI Age",
    author: "Max Tegmark",
    genre: "AI",
    coverColor: "from-[#1d4ed8] to-[#0b1b54]",
    textColor: "text-[#eff6ff]",
    embossColor: "#60a5fa",
    description: "How will artificial intelligence affect crime, war, justice, jobs, society and our very sense of being human?",
    year: "2017",
    chapters: [
      {
        title: "Chapter 1: Welcome to the Most Important Conversation",
        content: "Let's begin with a tale of the Omega Team, who created an artificial superintelligence capable of reshaping the economic and political fabric of Earth."
      }
    ]
  },
  {
    id: "i-robot",
    title: "I, Robot",
    author: "Isaac Asimov",
    genre: "AI",
    coverColor: "from-[#1e40af] to-[#0f172a]",
    textColor: "text-[#bfdbfe]",
    embossColor: "#3b82f6",
    description: "The seminal collection of stories establishing the Three Laws of Robotics and the moral evolution of artificial intellect.",
    year: "1950",
    chapters: [
      {
        title: "Introduction: The Three Laws of Robotics",
        content: "1. A robot may not injure a human being or, through inaction, allow a human being to come to harm. 2. A robot must obey orders given it by human beings..."
      }
    ]
  }
];
