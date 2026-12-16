import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import './Blogs.css'
import GoogleAdSense from './GoogleAdSense'
import { useAds } from '../hooks/useAds'
import { useSEO } from '../hooks/useSEO'
import { BlogService } from '../services/blogService'

export interface PostData {
  id: string
  slug?: string
  title: string
  date: string
  excerpt: string
  image: string
  category: string
  readTime: string
  author: string
  tags: string[]
}

const isValidCoverImage = (src?: string): boolean => {
  if (!src) return false
  const lower = src.toLowerCase()
  if (lower.endsWith('favicon.ico') || lower.includes('default-blog.jpg')) return false
  return true
}

const Blogs: React.FC = () => {
  const [posts, setPosts] = useState<PostData[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const postsPerPage = 6

  const { userConsent } = useAds()

  useSEO({
    title: 'Catatan & Artikel — Kancio',
    description:
      'Catatan produk, panduan operasional apotek, transaksi digital, dan tulisan seputar rekayasa perangkat lunak dari tim Kancio.',
    keywords: 'catatan kancio, artikel operasional apotek, fefo, ppob, rekayasa perangkat lunak',
    canonicalUrl: 'https://kancio.com/blogs',
  })

  const createSlug = useCallback((post: PostData): string => {
    return (post.slug || post.id)
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }, [])

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true)
        const publishedPosts = await BlogService.getPublishedPosts()
        setPosts(publishedPosts)
      } catch (error) {
        console.error('Error loading posts:', error)
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch {
      return dateString
    }
  }

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))
    return ['all', ...unique]
  }, [posts])

  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => {
        const matchesCategory =
          selectedCategory === 'all' ||
          post.category?.toLowerCase() === selectedCategory.toLowerCase()
        const q = searchQuery.toLowerCase().trim()
        const matchesSearch =
          !q ||
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.tags?.some((t) => t.toLowerCase().includes(q)) ||
          post.author.toLowerCase().includes(q)
        return matchesCategory && matchesSearch
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [posts, selectedCategory, searchQuery])

  const featuredPost = useMemo(() => {
    if (searchQuery || selectedCategory !== 'all' || filteredPosts.length === 0) return null
    return filteredPosts[0]
  }, [filteredPosts, searchQuery, selectedCategory])

  const gridSourcePosts = useMemo(() => {
    if (featuredPost) return filteredPosts.slice(1)
    return filteredPosts
  }, [filteredPosts, featuredPost])

  const { totalPages, currentPosts } = useMemo(() => {
    const total = Math.ceil(gridSourcePosts.length / postsPerPage) || 1
    const startIndex = (currentPage - 1) * postsPerPage
    const current = gridSourcePosts.slice(startIndex, startIndex + postsPerPage)
    return { totalPages: total, currentPosts: current }
  }, [gridSourcePosts, currentPage, postsPerPage])

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page)
    document.querySelector('.blogs-list-section')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <main className="blogs-page">
      {/* Header & Pencarian */}
      <section className="blogs-hero">
        <div className="container">
          <nav className="blogs-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span>Catatan</span>
          </nav>

          <div className="blogs-hero__inner">
            <span className="section-kicker">Catatan &amp; Artikel · Kancio</span>
            <h1 className="blogs-hero__title">Catatan produk, rekayasa, dan operasional.</h1>
            <p className="blogs-hero__desc">
              Tulisan seputar pengalaman membangun perangkat lunak dari persoalan lapangan, pengelolaan stok obat di apotek, transaksi produk digital, dan praktik kerja tim Kancio.
            </p>

            <div className="blogs-controls">
              <div className="blogs-search">
                <svg
                  className="blogs-search__icon"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="search"
                  className="blogs-search__input"
                  placeholder="Cari judul, topik, atau kata kunci..."
                  aria-label="Cari catatan atau artikel"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setCurrentPage(1)
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="blogs-search__clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="blogs-tabs" role="tablist" aria-label="Filter kategori catatan">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    className={`blogs-tab ${selectedCategory === cat ? 'blogs-tab--active' : ''}`}
                    onClick={() => {
                      setSelectedCategory(cat)
                      setCurrentPage(1)
                    }}
                  >
                    {cat === 'all' ? 'Semua Topik' : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artikel Pilihan */}
      {featuredPost && !loading && (
        <section className="blogs-featured">
          <div className="container">
            <Link to={`/blog/${createSlug(featuredPost)}`} className="featured-editorial-card">
              <div className="featured-editorial-card__media">
                {isValidCoverImage(featuredPost.image) ? (
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fetchPriority="high"
                  />
                ) : (
                  <div className="blogs-cover-placeholder" aria-hidden="true">
                    <span>{featuredPost.category || 'Catatan Kancio'}</span>
                  </div>
                )}
              </div>

              <div className="featured-editorial-card__body">
                <div className="blogs-meta">
                  <span className="blogs-meta__kicker">Catatan Terbaru · {featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatDate(featuredPost.date)}</span>
                  {featuredPost.readTime && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{featuredPost.readTime}</span>
                    </>
                  )}
                </div>

                <h2 className="featured-editorial-card__title">{featuredPost.title}</h2>
                <p className="featured-editorial-card__excerpt">{featuredPost.excerpt}</p>

                <div className="featured-editorial-card__footer">
                  <span className="blogs-author">Oleh {featuredPost.author}</span>
                  <span className="blogs-read-link">Baca selengkapnya →</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Daftar Artikel */}
      <section className="blogs-list-section">
        <div className="container">
          <div className="blogs-list-header">
            <h2>{searchQuery ? `Hasil pencarian untuk "${searchQuery}"` : 'Publikasi Lainnya'}</h2>
            <span className="blogs-count">{filteredPosts.length} catatan</span>
          </div>

          {loading ? (
            <div className="blogs-state">
              <p>Memuat catatan…</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="blogs-state">
              <h3>Tidak ada catatan yang cocok</h3>
              <p>Coba kata kunci lain atau tampilkan semua topik.</p>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
              >
                Tampilkan semua catatan
              </button>
            </div>
          ) : (
            <>
              <div className="blogs-grid">
                {currentPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${createSlug(post)}`}
                    className="blog-editorial-card"
                  >
                    <div className="blog-editorial-card__media">
                      {isValidCoverImage(post.image) ? (
                        <img src={post.image} alt={post.title} loading="lazy" />
                      ) : (
                        <div className="blogs-cover-placeholder" aria-hidden="true">
                          <span>{post.category || 'Kancio'}</span>
                        </div>
                      )}
                    </div>

                    <div className="blog-editorial-card__body">
                      <div className="blogs-meta">
                        <span className="blogs-meta__kicker">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDate(post.date)}</span>
                      </div>

                      <h3 className="blog-editorial-card__title">{post.title}</h3>
                      <p className="blog-editorial-card__excerpt">{post.excerpt}</p>

                      {post.tags && post.tags.length > 0 && (
                        <div className="blogs-tags">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="blogs-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="blog-editorial-card__footer">
                        <span className="blogs-author">{post.author}</span>
                        <span className="blogs-read-link">Baca →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {userConsent && (
                <div className="blogs-ad-slot">
                  <GoogleAdSense
                    userConsent={userConsent}
                    unitType="display"
                    className="blog-grid-ad"
                    variant="minimal"
                    adLabel="Iklan"
                  />
                </div>
              )}

              {totalPages > 1 && (
                <nav className="blogs-pagination" aria-label="Navigasi halaman catatan">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="btn btn--secondary btn--sm"
                  >
                    ← Sebelumnya
                  </button>

                  <div className="blogs-pagination__numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-current={currentPage === pageNum ? 'page' : undefined}
                        className={`blogs-page-num ${currentPage === pageNum ? 'blogs-page-num--active' : ''}`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="btn btn--secondary btn--sm"
                  >
                    Selanjutnya →
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default Blogs
