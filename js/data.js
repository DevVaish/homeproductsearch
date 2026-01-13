// PRODUCT DATA

const products = [
    {
        id: 1,
        name: 'Modern Lamp',
        price: 45.99,
        category: 'Other',
        rating: 4.8,
        reviews: 124,
        image: 'https://i.ibb.co/8LzXgTbF/other-1.png',
        description: 'Sleek LED desk lamp with adjustable brightness'
    },
    {
        id: 2,
        name: 'Table Show ',
        price: 29.99,
        category: 'Other',
        rating: 4.6,
        reviews: 89,
        image: 'https://i.ibb.co/DDbFgMt2/other-2.png',
        description: 'Comfortable cushion perfect for your sofa'
    },
    {
        id: 3,
        name: 'Plant Vase',
        price: 34.99,
        category: 'Other',
        rating: 4.9,
        reviews: 156,
        image: 'https://i.ibb.co/WW7CbCjV/other-3.png',
        description: 'Premium bamboo cutting board for food prep'
    },
    {
        id: 4,
        name: 'Plant Pot',
        price: 39.99,
        category: 'Other',
        rating: 4.7,
        reviews: 112,
        image: 'https://i.ibb.co/Jjy0HKvL/other-4.png',
        description: 'Set of 3 ceramic plant pots'
    },
    {
        id: 5,
        name: 'Pot',
        price: 52.99,
        category: 'Other',
        rating: 4.5,
        reviews: 78,
        image: 'https://i.ibb.co/46MW6Cf/other-5.png',
        description: 'Minimalist wall clock with silent mechanism'
    },
    {
        id: 6,
        name: 'Big Sofa',
        price: 64.99,
        category: 'Sofa',
        rating: 4.8,
        reviews: 143,
        image: 'https://i.ibb.co/7x82pFFX/sofa-1.png',
        description: 'LED illuminated bathroom mirror'
    },
    {
        id: 7,
        name: 'Sofa',
        price: 25.99,
        category: 'Sofa',
        rating: 4.4,
        reviews: 91,
        image: 'https://i.ibb.co/SXhfqpP7/sofa-2.png',
        description: 'Woven fabric storage basket with handles'
    },
    {
        id: 8,
        name: 'Sofa set',
        price: 18.99,
        category: 'Sofa',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/KjzQB03g/sofa-3.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 9,
        name: 'Sofa set',
        price: 18.99,
        category: 'Sofa',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/JjLqgHtQ/sofa-4.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 10,
        name: 'Sofa set',
        price: 18.99,
        category: 'Sofa',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/CkJPfRn/sofa-5.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 11,
        name: 'Round Table',
        price: 18.99,
        category: 'Table',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/V0DY2hvq/table-1.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 12,
        name: 'Round Table',
        price: 18.99,
        category: 'Table',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/xS3Z8vqx/table-2.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 13,
        name: 'Round Table',
        price: 18.99,
        category: 'Table',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/QFF6kh5R/table-3.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 14,
        name: 'Round Table',
        price: 18.99,
        category: 'Table',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/ynhfjHLW/table-4.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 15,
        name: 'Round Table',
        price: 18.99,
        category: 'Table',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/bjRkJ4Q8/table-5.png',
        description: 'Non-slip entrance door mat'
    },
    {
        id: 16,
        name: 'Round Table',
        price: 18.99,
        category: 'Table',
        rating: 4.6,
        reviews: 65,
        image: 'https://i.ibb.co/pBjsgXv2/table-6.png',
        description: 'Non-slip entrance door mat'
    }

];



// REVIEWS DATA
const reviews = [
    {
        name: 'Sarah Johnson',
        rating: 5,
        text: 'Absolutely love my new home products! Quality is exceptional and delivery was super fast.',
        title: 'Best shopping experience'
    },
    {
        name: 'Michael Chen',
        rating: 5,
        text: 'Great prices and amazing customer service. Will definitely shop here again!',
        title: 'Highly recommended'
    },
    {
        name: 'Emma Williams',
        rating: 4,
        text: 'Love the variety of products. Just wish there were more color options for some items.',
        title: 'Great selection'
    },
    {
        name: 'James Brown',
        rating: 5,
        text: 'The quality of these home products exceeded my expectations. Worth every penny!',
        title: 'Excellent quality'
    },
    {
        name: 'Lisa Anderson',
        rating: 5,
        text: 'Customer service team was incredibly helpful when I had questions about my order.',
        title: 'Outstanding support'
    },
    {
        name: 'David Martinez',
        rating: 4,
        text: 'Good products at reasonable prices. Fast shipping was a nice touch.',
        title: 'Very satisfied'
    }
];

// UTILITY FUNCTION TO GENERATE STAR RATING
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '⭐';
    }
    if (hasHalfStar) {
        stars += '✨';
    }
    return stars;
}