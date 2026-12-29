const sampleListings = [
    {
        title: "Luxury Beach Villa",
        description: "Beautiful luxury villa with a stunning sea view.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2"
        },
        price: 1200,
        location: "Goa",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Mountain View Cottage",
        description: "Peaceful cottage surrounded by beautiful mountains.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 1800,
        location: "Manali",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Modern City Apartment",
        description: "Modern apartment with stylish interiors.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
        },
        price: 2500,
        location: "Mumbai",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Cozy Wooden Cabin",
        description: "A cozy wooden cabin perfect for a relaxing holiday.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 1500,
        location: "Shimla",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Luxury Swimming Pool Villa",
        description: "Enjoy a private swimming pool and luxury facilities.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
        },
        price: 5000,
        location: "Udaipur",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Beachside Wooden House",
        description: "Beautiful beachside house with tropical surroundings.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b"
        },
        price: 2200,
        location: "Gokarna",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Luxury Penthouse",
        description: "Premium penthouse with breathtaking city views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
        },
        price: 4500,
        location: "Delhi",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Forest Retreat Cottage",
        description: "Relax in a peaceful cottage surrounded by greenery.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1448375240586-882707db888b"
        },
        price: 1700,
        location: "Coorg",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Lake View Resort",
        description: "Beautiful resort with a relaxing lake view.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
        },
        price: 3500,
        location: "Nainital",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Desert Luxury Camp",
        description: "Experience traditional desert living with modern comfort.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35"
        },
        price: 2800,
        location: "Jaisalmer",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Elegant Family House",
        description: "Spacious family house with beautiful interiors.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde"
        },
        price: 3000,
        location: "Bangalore",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Tropical Holiday Home",
        description: "Beautiful tropical home surrounded by palm trees.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2"
        },
        price: 3200,
        location: "Kerala",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Romantic Hilltop Stay",
        description: "A romantic stay with beautiful valley views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739"
        },
        price: 2600,
        location: "Mussoorie",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Modern Luxury House",
        description: "Beautiful modern house with premium interiors.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
        },
        price: 4000,
        location: "Pune",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Waterfall Nature Retreat",
        description: "A peaceful nature retreat surrounded by greenery and waterfalls.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9"
        },
        price: 2000,
        location: "Meghalaya",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Royal Heritage Haveli",
        description: "Experience royal Rajasthani hospitality in a beautiful heritage haveli.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
        },
        price: 3500,
        location: "Jaipur",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Snow Valley Resort",
        description: "Enjoy a comfortable stay surrounded by snow-covered mountains.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739"
        },
        price: 4200,
        location: "Gulmarg",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Seaside Luxury Apartment",
        description: "Modern apartment offering beautiful ocean views and peaceful surroundings.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2"
        },
        price: 2800,
        location: "Alibaug",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Green Valley Homestay",
        description: "A peaceful homestay surrounded by lush green hills and tea gardens.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1448375240586-882707db888b"
        },
        price: 1600,
        location: "Munnar",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Luxury Glass House",
        description: "Stay in a beautiful glass house with amazing views of nature.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
        },
        price: 5500,
        location: "Lonavala",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Riverside Wooden Cottage",
        description: "Relax in a charming cottage beside a beautiful flowing river.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 1900,
        location: "Rishikesh",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Urban Luxury Studio",
        description: "A stylish studio apartment perfect for business and leisure travellers.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
        },
        price: 2300,
        location: "Hyderabad",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Private Pool Paradise",
        description: "Enjoy a private pool, beautiful gardens and luxury interiors.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
        },
        price: 6500,
        location: "Pondicherry",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Himalayan Mountain Lodge",
        description: "A cozy mountain lodge with breathtaking Himalayan views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
        },
        price: 3200,
        location: "Dharamshala",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Traditional Kerala Villa",
        description: "Experience traditional Kerala architecture and peaceful backwaters.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2"
        },
        price: 3800,
        location: "Kumarakom",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Desert Sunset Retreat",
        description: "Enjoy magical desert sunsets and a unique luxury desert experience.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35"
        },
        price: 2900,
        location: "Pushkar",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Modern Garden Villa",
        description: "A spacious modern villa with a beautiful private garden.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde"
        },
        price: 4100,
        location: "Chandigarh",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Coastal Sunset Cottage",
        description: "A charming cottage near the beach with stunning sunset views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b"
        },
        price: 2100,
        location: "Varkala",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Luxury Lakefront Villa",
        description: "Premium villa with a beautiful lake view and elegant interiors.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
        },
        price: 5800,
        location: "Udaipur",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    },
    {
        title: "Rainforest Treehouse",
        description: "An unforgettable treehouse stay surrounded by tropical rainforest.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1448375240586-882707db888b"
        },
        price: 2700,
        location: "Wayanad",
        country: "India",
        owner: "6b2baa1137ff7549ccc05867"
    }
];

module.exports = { data: sampleListings };
