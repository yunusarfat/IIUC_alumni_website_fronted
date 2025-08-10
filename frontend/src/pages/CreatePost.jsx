import { useState } from 'react';

const PostsPage = () => {
  // Mock user data (replace with actual user context later)
  const [currentUser] = useState({
    id: 1,
    name: 'John Doe',
    avatar: 'JD' // User initials
  });

  // State for posts
  const [posts, setPosts] = useState([
    {
      id: 1,
      content: 'Just attended the alumni meetup! Had a great time connecting with old friends.',
      author: 'Sarah Smith',
      avatar: 'SS',
      timestamp: '2 hours ago',
      likes: 12,
      comments: 4
    },
    {
      id: 2,
      content: 'Any Computer Science graduates interested in a mentorship program we\'re starting?',
      author: 'Alex Johnson',
      avatar: 'AJ',
      timestamp: '1 day ago',
      likes: 8,
      comments: 5
    }
  ]);

  // State for new post
  const [newPost, setNewPost] = useState('');

  // Handle post submission
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      content: newPost,
      author: currentUser.name,
      avatar: currentUser.avatar,
      timestamp: 'Just now',
      likes: 0,
      comments: 0
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Alumni Posts</h1>
        <p className="text-gray-600">Connect with your fellow graduates</p>
      </div>

      {/* Create Post Card */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <form onSubmit={handlePostSubmit}>
          <div className="flex items-start space-x-4">
            {/* User Avatar */}
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
              {currentUser.avatar}
            </div>
            
            {/* Post Input */}
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder={`What's on your mind, ${currentUser.name.split(' ')[0]}?`}
                rows={3}
              />
              
              {/* Post Button */}
              <div className="flex justify-end mt-3">
                <button
                  type="submit"
                  disabled={!newPost.trim()}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    newPost.trim() 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  } transition-colors`}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No posts yet. Be the first to share!
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
              {/* Post Header */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {post.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{post.author}</h3>
                  <p className="text-xs text-gray-500">{post.timestamp}</p>
                </div>
              </div>
              
              {/* Post Content */}
              <p className="text-gray-700 mb-4 whitespace-pre-line">{post.content}</p>
              
              {/* Post Actions */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>{post.likes} Likes</span>
                </button>
                
                <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>{post.comments} Comments</span>
                </button>
                
                <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span>Share</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PostsPage;