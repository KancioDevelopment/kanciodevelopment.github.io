import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import './BlogPost.css'
import GoogleAdSense from './GoogleAdSense'
import { useAds } from '../hooks/useAds'
import { BlogService, BlogPost as BlogPostType } from '../services/blogService'
import { PostData } from './Blogs'

const isValidCoverImage = (src?: string): boolean => {
  if (!src) return false
  const lower = src.toLowerCase()
  if (lower.endsWith('favicon.ico') || lower.includes('default-blog.jpg')) return false
  return true
}

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPostType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [relatedPosts, setRelatedPosts] = useState<PostData[]>([])
  const [copied, setCopied] = useState<boolean>(false)
  const { userConsent } = useAds()

  useEffect(() => {
    const loadPost = async () => {
      if (!slug) return

      try {
        setLoading(true)
        const filePost = await BlogService.getPublishedPostBySlug(slug)

        if (filePost) {
          setPost(filePost)
          const allPosts = await BlogService.getPublishedPosts()
          const related = allPosts
            .filter((p) => p.id !== filePost.id)
            .sort((a, b) => {
              const sameA = a.category === filePost.category ? 1 : 0
              const sameB = b.category === filePost.category ? 1 : 0
              return sameB - sameA
            })
            .slice(0, 3)
          setRelatedPosts(related)
        } else {
          setPost(null)
        }
      } catch (error) {
        console.error('Error loading post:', error)
        setPost(null)
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [slug])

  useEffect(() => {
    if (!post) return

    document.title = `${post.title} — Kancio`

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', post.excerpt)
    }

    const updateOrCreateMeta = (attr: 'property' | 'name', key: string, content: string) => {
      let meta = document.querySelector(`meta[${attr}="${key}"]`)
      if (meta) {
        meta.setAttribute('content', content)
      } else {
        meta = document.createElement('meta')
        meta.setAttribute(attr, key)
        meta.setAttribute('content', content)
        document.head.appendChild(meta)
      }
    }

    updateOrCreateMeta('property', 'og:title', post.title)
    updateOrCreateMeta('property', 'og:description', post.excerpt)
    updateOrCreateMeta('property', 'og:image', post.image)
    updateOrCreateMeta('property', 'og:url', window.location.href)
    updateOrCreateMeta('property', 'og:type', 'article')
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image')
    updateOrCreateMeta('name', 'twitter:title', post.title)
    updateOrCreateMeta('name', 'twitter:description', post.excerpt)
    updateOrCreateMeta('name', 'twitter:image', post.image)

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: post.image,
      author: { '@type': 'Organization', name: post.author },
      publisher: {
        '@type': 'Organization',
        name: 'Kancio Development',
        logo: { '@type': 'ImageObject', url: 'https://kancio.com/favicon.ico' },
      },
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: { '@type': 'WebPage', '@id': window.location.href },
    }

    document.querySelector('#json-ld-blog-post')?.remove()
    const script = document.createElement('script')
    script.id = 'json-ld-blog-post'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(script)

    return () => {
      document.title = 'Kancio — Perangkat Lunak dari Persoalan Bisnis Sehari-hari'
      document.querySelector('#json-ld-blog-post')?.remove()
    }
  }, [post])

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch {
      return dateString
    }
  }

  const handleShare = (platform: 'whatsapp' | 'linkedin' | 'twitter') => {
    const url = encodeURIComponent(window.location.href)
    const title = encodeURIComponent(post?.title || '')
    const targets: Record<typeof platform, string> = {
      whatsapp: `https://wa.me/?text=${title}%20${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
    }
    window.open(targets[platform], '_blank', 'noopener,noreferrer,width=640,height=480')
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard permission errors
    }
  }

  if (loading) {
    return (
      <main className="article-page">
        <div className="container">
          <div className="article-state">
            <p>Memuat catatan…</p>
          </div>
        </div>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="article-page">
        <div className="container">
          <div className="article-state">
            <h1>Catatan tidak ditemukan</h1>
            <p>Artikel yang Anda cari mungkin telah dipindahkan atau alamatnya tidak sesuai.</p>
            <Link to="/blogs" className="btn btn--primary">
              Kembali ke daftar catatan
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="article-page">
      <div className="container">
        <div className="article-topbar">
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blogs">Catatan</Link>
            <span aria-hidden="true">/</span>
            <span className="article-breadcrumb__current" aria-current="page">
              {post.category}
            </span>
          </nav>

          <Link to="/blogs" className="article-back-link">
            ← Semua catatan
          </Link>
        </div>

        <article className="article-shell">
          <header className="article-header">
            <div className="article-meta">
              <span className="article-meta__kicker">{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.readTime && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </>
              )}
            </div>

            <h1 className="article-title">{post.title}</h1>

            {post.excerpt && <p className="article-lead">{post.excerpt}</p>}

            <div className="article-byline">
              <span>Oleh <strong>{post.author}</strong></span>
            </div>

            {isValidCoverImage(post.image) && (
              <figure className="article-cover">
                <img
                  src={post.image}
                  alt={post.title}
                  fetchPriority="high"
                />
              </figure>
            )}
          </header>

          <div className="article-body">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          {userConsent && (
            <div className="article-ad-slot">
              <GoogleAdSense
                userConsent={userConsent}
                unitType="in-article"
                style={{ margin: '24px 0' }}
                className="post-content-ad"
                variant="minimal"
                adLabel="Iklan"
              />
            </div>
          )}

          <footer className="article-footer">
            {post.tags && post.tags.length > 0 && (
              <div className="article-tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="article-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="article-share">
              <span className="article-share__label">Bagikan catatan ini:</span>
              <div className="article-share__actions">
                <button type="button" onClick={() => handleShare('whatsapp')} className="article-share-btn">
                  WhatsApp
                </button>
                <button type="button" onClick={() => handleShare('linkedin')} className="article-share-btn">
                  LinkedIn
                </button>
                <button type="button" onClick={() => handleShare('twitter')} className="article-share-btn">
                  X / Twitter
                </button>
                <button type="button" onClick={handleCopyLink} className="article-share-btn">
                  {copied ? 'Tautan disalin' : 'Salin tautan'}
                </button>
              </div>
            </div>
          </footer>
        </article>

        {relatedPosts.length > 0 && (
          <section className="article-related">
            <div className="article-related__header">
              <h2>Catatan Lainnya</h2>
              <Link to="/blogs">Lihat semua →</Link>
            </div>
            <div className="article-related__grid">
              {relatedPosts.map((item) => (
                <Link key={item.id} to={`/blog/${item.id}`} className="article-related-card">
                  <span className="article-related-card__kicker">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <span className="article-related-card__date">{formatDate(item.date)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default BlogPost
