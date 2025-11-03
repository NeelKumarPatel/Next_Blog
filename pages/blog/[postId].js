import { useEffect, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { getAllPosts, getPostById, getCommentsByPostId } from '@/data/blogData'

// Dynamically load Edit component using next/dynamic()
const EditComponent = dynamic(() => import('@/components/EditComponent'), {
    loading: () => <div className="loading">Loading editor...</div>,
    ssr: false
})

export async function getStaticPaths() {
    const posts = getAllPosts()
    const paths = posts.map((post) => ({
        params: { postId: post.id }
    }))

    return {
        paths,
        fallback: false
    }
}

export async function getStaticProps({ params }) {
    const post = getPostById(params.postId)
    const allPosts = getAllPosts()
    const staticComments = getCommentsByPostId(params.postId)

    const relatedPosts = allPosts
        .filter(p => p.id !== params.postId)
        .slice(0, 4)

    if (!post) {
        return {
            notFound: true
        }
    }

    return {
        props: {
            post,
            relatedPosts,
            staticComments
        }
    }
}

export default function BlogPost({ post, relatedPosts, staticComments }) {
    const [comments, setComments] = useState(staticComments)
    const [showEdit, setShowEdit] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        comment: '',
        rating: 0
    })
    const [submitting, setSubmitting] = useState(false)

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleRatingClick = (rating) => {
        setFormData(prev => ({ ...prev, rating }))
    }

    const handleSubmitComment = async (e) => {
        e.preventDefault()
        if (!formData.name || !formData.email || !formData.comment || formData.rating === 0) {
            alert('Please fill all fields and provide a rating')
            return
        }

        setSubmitting(true)

        // Simulate API call with setTimeout
        setTimeout(() => {
            const newComment = {
                id: Date.now().toString(),
                name: formData.name,
                email: formData.email,
                comment: formData.comment,
                rating: formData.rating,
                timestamp: new Date().toISOString(),
                post_id: post.id
            }

            setComments(prev => [...prev, newComment])
            setFormData({ name: '', email: '', comment: '', rating: 0 })
            setSubmitting(false)
            alert('Comment added successfully! (Demo mode - data not persisted)')
        }, 500)
    }

    return (
        <div className="blog-post-page">
            <nav className="breadcrumb" data-testid="breadcrumb">
                <Link href="/">HOME</Link> / <Link href="/">ARTICLES</Link> /
            </nav>

            <div className='article-body'>
                <h1 className="article-title" data-testid="article-title">{post.title}</h1>

                <img
                    src={post.heroImage}
                    alt={post.title}
                    className="article-hero-image"
                    data-testid="hero-image"
                />
            </div>
            <div className="content-wrapper">
                <article className="article-section">

                    <div className="article-meta">
                        <div className='article-meta-group'>
                            <img
                                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
                                alt={post.author}
                                className="author-avatar"
                            />
                            <span className="author-name" data-testid="author-name">{post.author}</span>
                        </div>
                        <span className="article-date" data-testid="article-date">{post.date}</span>
                    </div>

                    <div className="article-body" data-testid="article-body">
                        {post.body.split('\n\n').map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}
                    </div>

                    {/* Edit Button - Dynamically loads EditComponent */}
                    <div style={{ marginTop: '40px' }}>
                        <button
                            className="edit-button"
                            onClick={() => setShowEdit(!showEdit)}
                            data-testid="edit-button"
                        >
                            {showEdit ? 'Hide Editor' : 'Edit Post'}
                        </button>
                    </div>

                    {/* Dynamically loaded Edit Component */}
                    {showEdit && (
                        <EditComponent post={post} onClose={() => setShowEdit(false)} />
                    )}

                    {/* Author Bio */}
                    <div className="author-bio">
                        <img
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
                            alt={post.author}
                            className="author-bio-image"
                        />
                        <div className="author-bio-content">
                            <h3>About {post.author}</h3>
                            <p>
                                A passionate writer and expert in {post.category.toLowerCase()} with years of experience
                                sharing insights and knowledge with readers worldwide. Dedicated to creating valuable
                                content that inspires and educates.
                            </p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="post-navigation">
                        <button className="nav-button" data-testid="prev-button">
                            <span>←</span> Previous
                        </button>
                        <button className="nav-button" data-testid="next-button">
                            Next <span>→</span>
                        </button>
                    </div>

                    {/* Comments Section */}
                    <section className="comments-section">
                        <h2>Comments ({comments.length})</h2>
                        {comments.length === 0 ? (
                            <p style={{ color: '#999', fontSize: '15px' }}>No comments yet. Be the first to comment!</p>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment.id} className="comment" data-testid={`comment-${comment.id}`}>
                                    <div className="comment-avatar">
                                        {comment.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="comment-content">
                                        <h4>{comment.name}</h4>
                                        <p className="comment-date">
                                            {new Date(comment.timestamp).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                        <p className="comment-text">{comment.comment}</p>
                                        <div className="comment-rating">
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className="star">
                                                    {i < comment.rating ? '★' : '☆'}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </section>

                    {/* Add Comment Form */}
                    <section className="add-comment-section">
                        <h2>Add A Comment</h2>
                        <form className="comment-form" onSubmit={handleSubmitComment} data-testid="comment-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Your name"
                                        data-testid="name-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Your email"
                                        data-testid="email-input"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="comment">Comment</label>
                                <textarea
                                    id="comment"
                                    name="comment"
                                    value={formData.comment}
                                    onChange={handleInputChange}
                                    placeholder="Share your thoughts..."
                                    data-testid="comment-input"
                                />
                            </div>
                            <div className="rating-group">
                                <label>Rate The Usefulness</label>
                                <div className="rating-stars" data-testid="rating-stars">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className={`rating-star ${star <= formData.rating ? 'active' : ''}`}
                                            onClick={() => handleRatingClick(star)}
                                            data-testid={`rating-star-${star}`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="submit-button"
                                disabled={submitting}
                                data-testid="submit-comment-button"
                            >
                                {submitting ? 'Sending...' : 'Send'}
                            </button>
                        </form>
                    </section>
                </article>

                {/* Sidebar */}
                <aside className="sidebar">
                    <div className="explore-section">
                        <h3>Explore more</h3>
                        {relatedPosts.slice(0, 3).map((relatedPost) => (
                            <Link
                                key={relatedPost.id}
                                href={`/blog/${relatedPost.id}`}
                                className="explore-item"
                                data-testid={`explore-item-${relatedPost.id}`}
                            >
                                <img
                                    src={relatedPost.heroImage}
                                    alt={relatedPost.title}
                                    className="explore-item-image"
                                />
                                <div className="explore-item-content">
                                    <p className="explore-item-meta">
                                        {relatedPost.category} • {relatedPost.date.split(' ')[0]} {relatedPost.date.split(' ')[1]} {relatedPost.date.split(' ')[2]}
                                    </p>
                                    <h4 className="explore-item-title">
                                        {relatedPost.title.substring(0, 60)}...
                                    </h4>
                                </div>
                            </Link>
                        ))}
                    </div>
                </aside>
            </div>

            {/* Related Articles */}
            <section className="related-articles">
                <h2>Related articles</h2>
                <div className="related-grid">
                    {relatedPosts.map((relatedPost) => (
                        <Link
                            key={relatedPost.id}
                            href={`/blog/${relatedPost.id}`}
                            className="related-card"
                            data-testid={`related-card-${relatedPost.id}`}
                        >
                            <img
                                src={relatedPost.heroImage}
                                alt={relatedPost.title}
                                className="related-card-image"
                            />
                            <h3 className="related-card-title">{relatedPost.title}</h3>
                            <p className="related-card-excerpt">
                                {relatedPost.body.substring(0, 100)}...
                            </p>
                            <p className="related-card-author">
                                By {relatedPost.author}
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}