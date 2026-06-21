'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface Article {
  slug: string
  title: string
  description: string
  category: string
  readTime: string
  author: string
  date: string
}

const featuredArticle = {
  slug: 'roi-math',
  title: "The ROI Math Behind AI Systems — When It Works, When It Doesn't, and Why Most Projects Plateau",
  description: "When AI projects pay off, when they don't, and why most plateau before the returns compound.",
  category: "Strategy",
  readTime: "9 min",
  author: "Devin Kearns",
  date: "Apr 8, 2026",
}

const articlesList: Article[] = [
  {
    slug: 'million-dollar-mistake',
    title: 'The Million-Dollar Mistake We Made With a $35 Billion Company',
    description: 'Six mistakes we made on a $35B enterprise engagement — and the lessons that now shape every partnership we run.',
    category: 'Practice',
    readTime: '10 min',
    author: 'Devin Kearns',
    date: 'May 8, 2026',
  },
  {
    slug: 'how-we-build',
    title: 'How We Build AI Systems, Start to Finish',
    description: 'The process we use to ship production AI systems, refined across 60+ deployments in 18 months.',
    category: 'Practice',
    readTime: '11 min',
    author: 'Devin Kearns',
    date: 'May 1, 2026',
  },
  {
    slug: 'ai-layoff-wave',
    title: 'The AI Layoff Wave Is Real. Here\'s What Happens Next.',
    description: 'Q1 2026 brought 80,000 tech layoffs — about half attributed to AI. Here\'s what comes next.',
    category: 'Industry',
    readTime: '8 min',
    author: 'Devin Kearns',
    date: 'Apr 22, 2026',
  },
  {
    slug: 'data-readiness',
    title: 'Your Data Doesn\'t Need to Be Clean. Here\'s What Actually Matters.',
    description: 'Stop waiting for clean data. Here\'s the bar your data actually needs to clear before deploying AI.',
    category: 'Practice',
    readTime: '8 min',
    author: 'Devin Kearns',
    date: 'Apr 15, 2026',
  },
  {
    slug: 'ecommerce-case-study',
    title: 'How We Turned a Customer Support Cost Center Into a Revenue Engine — $200K/Month in Recovered Revenue',
    description: 'How we rebuilt a DTC operator\'s customer support flow into a $200K/month revenue engine.',
    category: 'Case study',
    readTime: '14 min',
    author: 'Devin Kearns',
    date: 'Apr 1, 2026',
  },
  {
    slug: 'ai-native-first-principles',
    title: 'What It Actually Means to Be AI Native — A First Principles Approach',
    description: 'Becoming AI native isn\'t about buying tools. It\'s about rebuilding how your business works from first principles.',
    category: 'Strategy',
    readTime: '8 min',
    author: 'Devin Kearns',
    date: 'Mar 25, 2026',
  },
  {
    slug: 'what-actually-matters',
    title: 'What Actually Matters in AI Right Now — And What Doesn\'t',
    description: 'The signal-to-noise problem in AI today — and the few things mid-market operators should actually care about.',
    category: 'Strategy',
    readTime: '7 min',
    author: 'Devin Kearns',
    date: 'Mar 18, 2026',
  },
  {
    slug: 'ai-native-vision',
    title: 'What an AI Native Company Actually Looks Like',
    description: '75% of SMBs use AI. Only 15% have embedded it into operations. That gap is the whole story of this era.',
    category: 'Strategy',
    readTime: '10 min',
    author: 'Devin Kearns',
    date: 'Mar 11, 2026',
  },
  {
    slug: 'why-mid-market-companies-are-in-the-best-position-to-win-in-the-ai-era',
    title: 'Why Mid-Market Companies Are in the Best Position to Win in the AI Era',
    description: 'Why the \'AI is hard\' narrative is wrong for $5M-$250M companies — and why you\'re best positioned to win.',
    category: 'Strategy',
    readTime: '12 min',
    author: 'Devin Kearns',
    date: 'Mar 4, 2026',
  },
]

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Filter logic
  const filteredArticles = selectedCategory === 'All' 
    ? articlesList 
    : articlesList.filter(art => art.category === selectedCategory)

  // Counts
  const getCountForCat = (cat: string) => {
    if (cat === 'All') return articlesList.length
    return articlesList.filter(art => art.category === cat).length
  }

  const categories = ['All', 'Practice', 'Industry', 'Case study', 'Strategy']

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* ── 1. Hero Section ── */}
      <section className="art-hero" data-astro-cid-h5q2y2v6>
        <div className="art-hero-dots" aria-hidden="true" data-astro-cid-h5q2y2v6></div>
        <div className="wide art-hero-inner" data-astro-cid-h5q2y2v6>
          <h1 className="art-hero-title" data-astro-cid-h5q2y2v6>
            Notes from <br /> <span>the bench.</span>
          </h1>
          <div className="art-hero-grid" data-astro-cid-h5q2y2v6>
            <p className="art-hero-sub" data-astro-cid-h5q2y2v6>
              Field notes, frameworks, and unscripted thinking from our engineers, architects, and operators. Long enough to be useful. Short enough to read in one sitting.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. Featured Article ── */}
      <section className="art-featured-section" data-astro-cid-h5q2y2v6>
        <div className="wide" data-astro-cid-h5q2y2v6>
          <Link href={`/articles/${featuredArticle.slug}`} className="art-featured" data-astro-cid-h5q2y2v6>
            <div className="art-featured-disc" aria-hidden="true" data-astro-cid-h5q2y2v6></div>
            <div className="art-featured-dots" aria-hidden="true" data-astro-cid-h5q2y2v6></div>
            <div className="art-featured-grid" data-astro-cid-h5q2y2v6>
              <div data-astro-cid-h5q2y2v6>
                <div className="art-featured-meta" data-astro-cid-h5q2y2v6>
                  <span className="art-featured-pill" data-astro-cid-h5q2y2v6>Featured</span>
                  <span className="art-featured-cat" data-astro-cid-h5q2y2v6>{featuredArticle.category} · {featuredArticle.readTime} read</span>
                </div>
                <h2 className="art-featured-title" data-astro-cid-h5q2y2v6>{featuredArticle.title}</h2>
                <p className="art-featured-desc" data-astro-cid-h5q2y2v6>{featuredArticle.description}</p>
              </div>
              <div className="art-featured-side" data-astro-cid-h5q2y2v6>
                <div className="art-featured-byline" data-astro-cid-h5q2y2v6>{featuredArticle.author} · {featuredArticle.date}</div>
                <span className="btn btn-on-dark btn-lg" data-astro-cid-h5q2y2v6>
                  Read the article
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-astro-cid-h5q2y2v6>
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-h5q2y2v6></path>
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── 3. Filters ── */}
      <section className="art-filter-section" data-astro-cid-h5q2y2v6>
        <div className="wide" data-astro-cid-h5q2y2v6>
          <div className="art-filter-head" data-astro-cid-h5q2y2v6>
            <span className="art-filter-label" data-astro-cid-h5q2y2v6>{selectedCategory === 'All' ? 'All articles' : selectedCategory}</span>
            <span className="art-filter-count" id="art-count" data-astro-cid-h5q2y2v6>
              {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>
          <div className="art-chips" data-astro-cid-h5q2y2v6>
            {categories.map(cat => (
              <button
                key={cat}
                className={`art-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                data-astro-cid-h5q2y2v6>
                {cat}
                <span className="art-chip-count" data-astro-cid-h5q2y2v6>{getCountForCat(cat)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Grid Section ── */}
      <section className="art-grid-section" data-astro-cid-h5q2y2v6>
        <div className="wide" data-astro-cid-h5q2y2v6>
          <div className="art-grid" id="art-grid" data-astro-cid-h5q2y2v6>
            {filteredArticles.map((art, idx) => (
              <Link
                key={art.slug}
                href={`/articles/${art.slug}`}
                className="art-card"
                data-cat={art.category}
                data-index={idx}
                data-hidden="false"
                data-astro-cid-mlrcthyr>
                <div className="art-card-top" data-astro-cid-mlrcthyr>
                  <span className="art-card-cat" data-astro-cid-mlrcthyr>{art.category}</span>
                  <span className="art-card-read" data-astro-cid-mlrcthyr>{art.readTime}</span>
                </div>
                <div className="art-card-mid" data-astro-cid-mlrcthyr>
                  <h3 data-astro-cid-mlrcthyr>{art.title}</h3>
                  <p data-astro-cid-mlrcthyr>{art.description}</p>
                </div>
                <div className="art-card-foot" data-astro-cid-mlrcthyr>
                  <span className="art-card-byline" data-astro-cid-mlrcthyr>{art.author} · {art.date}</span>
                  <span className="art-card-read-cta" data-astro-cid-mlrcthyr>
                    Read
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" data-astro-cid-mlrcthyr>
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-mlrcthyr></path>
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Newsletter Section ── */}
      <section className="art-news" data-astro-cid-h5q2y2v6>
        <div className="wide" data-astro-cid-h5q2y2v6>
          <div className="art-news-card" data-astro-cid-h5q2y2v6>
            <div className="art-news-disc" aria-hidden="true" data-astro-cid-h5q2y2v6></div>
            <div className="art-news-dots" aria-hidden="true" data-astro-cid-h5q2y2v6></div>
            <div className="art-news-top" data-astro-cid-h5q2y2v6>
              <h2 data-astro-cid-h5q2y2v6>Want this in<br /><span data-astro-cid-h5q2y2v6>your inbox?</span></h2>
            </div>
            <div className="art-news-bottom" data-astro-cid-h5q2y2v6>
              <p data-astro-cid-h5q2y2v6>We send a short field-note when we publish — usually every 2–3 weeks. No funnel, no drip campaign. Just the work.</p>
              <div className="art-news-actions" data-astro-cid-h5q2y2v6>
                <Link href="/contact" className="btn btn-on-dark btn-lg" data-astro-cid-h5q2y2v6>
                  Subscribe
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-astro-cid-h5q2y2v6>
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-h5q2y2v6></path>
                  </svg>
                </Link>
                <a href="mailto:support@peys.me" className="btn btn-secondary-on-dark btn-lg" data-astro-cid-h5q2y2v6>support@peys.me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
