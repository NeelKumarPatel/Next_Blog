// Static blog posts data
export const BLOG_POSTS = [
    {
      id: "ultimate-guide-full-body-workouts",
      title: "The Ultimate Guide to Full-Body Workouts",
      date: "23 JANUARY 2025",
      author: "ALEX CARTER",
      category: "Fitness",
      heroImage: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80",
      body: "Full-body workouts are an efficient and effective way to build strength, improve cardiovascular health, and burn calories. Whether you're a beginner or an experienced athlete, incorporating full-body exercises into your routine can help you achieve your fitness goals faster.\n\nIn this comprehensive guide, we'll explore the benefits of full-body workouts, the best exercises to include, and how to structure your training for maximum results. From compound movements like squats and deadlifts to dynamic exercises like burpees and mountain climbers, you'll learn everything you need to know to get started.\n\nOne of the biggest advantages of full-body workouts is their time efficiency. Instead of isolating specific muscle groups on different days, you can train your entire body in a single session. This approach is perfect for busy individuals who want to maximize their gym time while still seeing significant improvements in strength and physique.\n\nWhen designing a full-body workout routine, it's important to include exercises that target all major muscle groups. Start with compound movements that work multiple joints and muscles simultaneously, such as squats, deadlifts, bench presses, and rows. These exercises form the foundation of any effective training program and provide the most bang for your buck.\n\nAfter completing your compound lifts, you can add isolation exercises to target specific areas that need extra attention. For example, bicep curls, tricep extensions, and calf raises can help you build balanced muscle development and address any weaknesses in your physique."
    },
    {
      id: "exploring-hidden-gems",
      title: "Exploring Hidden Gems: Off the Beaten Path",
      date: "15 FEBRUARY 2025",
      author: "SARAH JOHNSON",
      category: "Travel",
      heroImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80",
      body: "Travel is not just about visiting popular tourist destinations; it's about discovering places that few people know about. Hidden gems around the world offer unique experiences, authentic culture, and breathtaking beauty without the crowds.\n\nFrom secluded beaches in Southeast Asia to charming villages in Europe, these off-the-beaten-path locations provide a refreshing alternative to mainstream tourism. In this article, we'll take you on a journey to some of the world's best-kept secrets and show you how to find your own hidden treasures.\n\nThe joy of discovering a hidden gem is unmatched. These places offer authentic experiences that haven't been commercialized or overcrowded by mass tourism. You'll have the opportunity to connect with local communities, experience genuine hospitality, and create memories that truly last a lifetime.\n\nWhen searching for hidden gems, consider exploring beyond the typical tourist guides. Talk to locals, venture into lesser-known neighborhoods, and don't be afraid to take the road less traveled. Sometimes the most memorable experiences come from the places we stumble upon by chance."
    },
    {
      id: "art-of-minimalist-cooking",
      title: "The Art of Minimalist Cooking",
      date: "8 MARCH 2025",
      author: "DAVID CHEN",
      category: "Culinary",
      heroImage: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&q=80",
      body: "Minimalist cooking is all about simplicity, quality ingredients, and letting natural flavors shine. You don't need fancy equipment or complicated recipes to create delicious meals that nourish your body and soul.\n\nThis culinary philosophy emphasizes using fewer ingredients while maximizing taste and nutritional value. By focusing on fresh, seasonal produce and mastering basic cooking techniques, you can prepare restaurant-quality dishes in your own kitchen with minimal effort.\n\nThe beauty of minimalist cooking lies in its approach to food. Instead of masking flavors with heavy sauces and complex preparations, you learn to appreciate the inherent qualities of each ingredient. A perfectly ripe tomato, high-quality olive oil, and a pinch of sea salt can create a dish that's both simple and sublime.\n\nStart your minimalist cooking journey by investing in a few essential tools and ingredients. A sharp knife, a good cutting board, and a reliable pan are often all you need. Focus on buying the best quality ingredients you can afford, especially when it comes to staples like olive oil, salt, and fresh produce."
    }
  ]
  
  // Mock comments data
  export const MOCK_COMMENTS = [
    {
      id: "1",
      name: "Emily Rodriguez",
      email: "emily@example.com",
      comment: "This is an excellent guide! I've been following these tips for a month now and already seeing great results. The emphasis on compound movements really makes sense.",
      rating: 5,
      timestamp: "2025-01-25T10:30:00Z",
      post_id: "ultimate-guide-full-body-workouts"
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael@example.com",
      comment: "Great article! I especially appreciate the section on time efficiency. As a busy professional, full-body workouts are perfect for my schedule.",
      rating: 5,
      timestamp: "2025-01-26T14:15:00Z",
      post_id: "ultimate-guide-full-body-workouts"
    },
    {
      id: "3",
      name: "Lisa Thompson",
      email: "lisa@example.com",
      comment: "I've been to many tourist spots, but the hidden gems you mentioned are truly special. The secluded beach in Thailand was magical!",
      rating: 5,
      timestamp: "2025-02-17T09:20:00Z",
      post_id: "exploring-hidden-gems"
    },
    {
      id: "4",
      name: "James Wilson",
      email: "james@example.com",
      comment: "Minimalist cooking has changed my life. I used to overcomplicate everything, but now I can create amazing meals with just 4-5 ingredients.",
      rating: 5,
      timestamp: "2025-03-10T16:45:00Z",
      post_id: "art-of-minimalist-cooking"
    }
  ]
  
  export function getPostById(id) {
    return BLOG_POSTS.find(post => post.id === id)
  }
  
  export function getCommentsByPostId(postId) {
    return MOCK_COMMENTS.filter(comment => comment.post_id === postId)
  }
  
  export function getAllPosts() {
    return BLOG_POSTS
  }