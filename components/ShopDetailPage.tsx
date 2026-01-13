
import React, { useState } from 'react';
import type { ShopPost, User, Review } from '../types';
import { 
    BackIcon, StarIcon, formatNumber, TagIcon, RulerIcon, PaletteIcon, 
    LocationPinIcon, HandshakeIcon, IncludedIcon, MessageSellerIcon 
} from '../constants';

interface ShopDetailPageProps {
  post: ShopPost;
  onBack: () => void;
  loggedInUser: User;
  onToggleObserve: (user: User) => void;
  onMessageSeller: (user: User, post: ShopPost) => void;
  onAddReview: (postId: number, review: { rating: number, comment: string }) => void;
}

const RatingStars: React.FC<{ rating: number, className?: string, onSelect?: (rating: number) => void }> = ({ rating, className, onSelect }) => (
    <div className={`flex items-center ${className}`}>
      {[...Array(5)].map((_, i) => (
        <button 
            key={i} 
            type="button"
            disabled={!onSelect}
            onClick={() => onSelect?.(i + 1)}
            className={`${onSelect ? 'hover:scale-110 active:scale-95 transition-transform' : ''}`}
        >
            <StarIcon className="w-4 h-4" filled={i < Math.round(rating)} />
        </button>
      ))}
    </div>
);


const ShopDetailPage: React.FC<ShopDetailPageProps> = ({ post, onBack, loggedInUser, onToggleObserve, onMessageSeller, onAddReview }) => {
    const [selectedImage, setSelectedImage] = useState(post.imageUrls[0]);
    const [userRating, setUserRating] = useState(0);
    const [userComment, setUserComment] = useState('');
    
    const isObservingSeller = loggedInUser.observing.includes(post.seller.username);

    const averageRating = post.reviews && post.reviews.length > 0 
        ? post.reviews.reduce((acc, review) => acc + review.rating, 0) / post.reviews.length 
        : 0;

    const handleReviewSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (userRating === 0) {
            alert('Please select a rating star.');
            return;
        }
        if (!userComment.trim()) {
            alert('Please write a comment.');
            return;
        }

        onAddReview(post.id, { rating: userRating, comment: userComment.trim() });
        setUserRating(0);
        setUserComment('');
    };

  return (
    <div className="w-full h-full bg-gray-100 text-black flex flex-col">
      {/* Header */}
      <header className="p-4 flex items-center shrink-0 border-b bg-white sticky top-0 z-20">
        <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-gray-200">
          <BackIcon className="w-6 h-6 text-black" />
        </button>
        <h1 className="text-lg font-bold truncate">{post.title}</h1>
      </header>
      
      {/* Main Content */}
      <main className="flex-grow overflow-y-auto pb-4">
        {/* Image Gallery */}
        <div className="bg-white">
            <div className="aspect-square">
                <img src={selectedImage} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-2 flex gap-2 overflow-x-auto">
                {post.imageUrls.map((url, index) => (
                    <button key={index} onClick={() => setSelectedImage(url)} className={`w-16 h-16 rounded-md overflow-hidden shrink-0 border-2 ${selectedImage === url ? 'border-green-500' : 'border-transparent'}`}>
                        <img src={url} alt={`thumbnail ${index+1}`} className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>
        </div>

        {/* Product Info */}
        <div className="p-4 bg-white mt-2">
            <div className="flex justify-between items-start">
                <p className="text-2xl font-bold">৳{formatNumber(parseInt(post.price))}</p>
                <span className="text-sm font-semibold bg-gray-200 text-gray-600 px-2 py-1 rounded">{post.condition}</span>
            </div>
            <h1 className="text-xl font-semibold mt-1">{post.title}</h1>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                    <StarIcon className="w-4 h-4" filled={averageRating > 0} />
                    <span className="font-bold text-black">{averageRating.toFixed(1)}</span>
                </div>
                <span>({post.reviews?.length || 0} reviews)</span>
                <span>•</span>
                <span>{post.views || 0} views</span>
            </div>
        </div>

        {/* Specifications */}
        <div className="p-4 bg-white mt-2">
            <h2 className="font-bold mb-3 border-b pb-1">Specifications</h2>
            <div className="grid grid-cols-2 gap-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                    <TagIcon className="w-5 h-5" />
                    <span>Category:</span>
                    <span className="font-semibold text-black">{post.category}</span>
                </div>
                 <div className="flex items-center gap-2 text-gray-600">
                    <PaletteIcon className="w-5 h-5" />
                    <span>Color:</span>
                    <span className="font-semibold text-black">{post.color}</span>
                </div>
                 <div className="flex items-center gap-2 text-gray-600">
                    <RulerIcon className="w-5 h-5" />
                    <span>Size:</span>
                    <span className="font-semibold text-black">{post.size}</span>
                </div>
            </div>
        </div>
        
        {/* Description */}
        <div className="p-4 bg-white mt-2">
            <h2 className="font-bold mb-2">Description</h2>
            <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{post.description}</p>
        </div>

        {/* Delivery Details */}
        <div className="p-4 bg-white mt-2">
            <h2 className="font-bold mb-3 border-b pb-1">Delivery Details</h2>
            <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                    <LocationPinIcon className="w-5 h-5" />
                    <span>{post.location}</span>
                </div>
                 <div className="flex items-center gap-2 text-gray-600">
                    <HandshakeIcon className="w-5 h-5" />
                    <span>{post.deliveryOption}</span>
                </div>
                 <div className="flex items-center gap-2 text-gray-600">
                    <IncludedIcon className="w-5 h-5" />
                    <span>Delivery: {post.deliveryCharge === 'Included' ? 'Included In Price' : 'Separate Charge'}</span>
                </div>
            </div>
        </div>
        
        {/* Seller Info */}
        <div className="p-4 bg-white mt-2 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <img src={post.seller.avatar} alt={post.seller.name} className="w-12 h-12 rounded-full ring-2 ring-gray-100" />
                <div>
                    <p className="font-bold">{post.seller.name}</p>
                    <p className="text-sm text-gray-500">{post.seller.username}</p>
                </div>
            </div>
            {loggedInUser.username !== post.seller.username && (
                <button 
                    onClick={() => onToggleObserve(post.seller)}
                    className={`font-semibold py-2 px-5 rounded-lg transition-colors text-sm ${isObservingSeller ? 'bg-gray-200 text-black' : 'border border-black text-black hover:bg-black hover:text-white'}`}
                >
                    {isObservingSeller ? 'Observing' : 'Observe'}
                </button>
            )}
        </div>
         <div className="p-4 bg-white border-t">
             <button onClick={() => onMessageSeller(post.seller, post)} className="w-full flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <MessageSellerIcon className="w-5 h-5" />
                Message Seller
            </button>
        </div>
        
        {/* Ratings & Reviews */}
        <div className="p-4 bg-white mt-2">
            <h2 className="font-bold mb-4">Ratings & Reviews</h2>
            
            {/* Review Form */}
            <form onSubmit={handleReviewSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6">
                <p className="font-semibold text-sm mb-3 text-center">Rate this product</p>
                <div className="flex justify-center mb-4">
                    <RatingStars 
                        rating={userRating} 
                        className="text-gray-300 gap-2" 
                        onSelect={(r) => setUserRating(r)}
                    />
                </div>
                <textarea 
                    value={userComment}
                    onChange={(e) => setUserComment(e.target.value)}
                    placeholder="Write your review here... anyone can see and comment!"
                    className="w-full p-3 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-green-500 bg-white min-h-[80px]"
                />
                <button 
                    type="submit"
                    className="w-full mt-3 bg-green-500 text-white font-bold py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                    Submit Review
                </button>
            </form>
            
            <div className="space-y-4">
                {post.reviews?.slice().reverse().map(review => (
                    <div key={review.id} className="flex items-start gap-3 border-t pt-4 animate-fade-in">
                        <img src={review.user.avatar} alt={review.user.name} className="w-10 h-10 rounded-full border border-gray-100" />
                        <div className="flex-grow">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-sm">{review.user.name}</p>
                                    <RatingStars rating={review.rating} className="gap-0.5" />
                                </div>
                                <p className="text-[10px] text-gray-400 font-medium uppercase">{review.timestamp}</p>
                            </div>
                            <p className="text-sm mt-1.5 text-gray-700 leading-relaxed">{review.comment}</p>
                            <div className="flex items-center gap-4 mt-2">
                                <button className="text-[11px] font-bold text-gray-500 hover:text-black">Like</button>
                                <button className="text-[11px] font-bold text-gray-500 hover:text-black">Reply</button>
                            </div>
                        </div>
                    </div>
                ))}
                {(!post.reviews || post.reviews.length === 0) && (
                    <div className="text-center py-10">
                        <p className="text-sm text-gray-400 italic">No reviews yet. Be the first to share your thoughts!</p>
                    </div>
                )}
            </div>
        </div>
      </main>
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.4s ease-out; }
      `}</style>
    </div>
  );
};

export default ShopDetailPage;
