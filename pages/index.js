import Link from 'next/link'
import { getAllPosts } from '@/data/blogData'

export async function getStaticProps() {
  const posts = getAllPosts()
  
  return {
    props: {
      posts
    }
  }
}

export default function Home({ posts }) {
  return (
    <div className="blog-post-page">
      <nav className="breadcrumb" data-testid="breadcrumb">
        <Link href="/">HOME</Link> / ARTICLES /
      </nav>

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '48px', marginBottom: '20px' }}>
          Blog Posts
        </h1>
        <p style={{ fontSize: '18px', color: '#666' }}>Explore our collection of articles</p>
      </div>

      <div className="related-grid">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className="related-card"
            data-testid={`post-card-${post.id}`}
          >
            <img
              src={post.heroImage}
              alt={post.title}
              className="related-card-image"
            />
            <h3 className="related-card-title">{post.title}</h3>
            <p className="related-card-excerpt">
              {post.body.substring(0, 120)}...
            </p>
            <p className="related-card-author">
              By {post.author} • {post.date}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}