# ShopHub - Full-Stack E-Commerce Platform

A modern, responsive e-commerce web application built with Next.js, Express, and MongoDB.

## Features

✅ **User Authentication** - Secure sign up/login with JWT
✅ **Product Catalog** - Browse products with search and filters
✅ **Shopping Cart** - Add/remove items, manage quantities
✅ **Payment Processing** - Secure checkout with Stripe
✅ **Order Management** - Track orders and history
✅ **Admin Dashboard** - Manage products, users, and orders
✅ **Responsive Design** - Mobile-first design for all devices

## Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR
- **TypeScript** - Type safety
- **Tailwind CSS** - Responsive styling
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Stripe** - Payment processing

## Project Structure

```
ShopHub/
├── frontend/          # Next.js frontend application
├── backend/           # Express.js backend API
├── docker-compose.yml # Docker configuration
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- Stripe Account
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/michae7390-bit/ShopHub.git
cd ShopHub
```

2. Install frontend dependencies
```bash
cd frontend
npm install
```

3. Install backend dependencies
```bash
cd ../backend
npm install
```

4. Set up environment variables
```bash
# Backend .env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
JWT_EXPIRE=7d
```

5. Run the application
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Shopping Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove from cart

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details

### Admin
- `GET /api/admin/dashboard` - Admin dashboard stats
- `GET /api/admin/users` - Manage users
- `GET /api/admin/orders` - View all orders

## Environment Variables

Create `.env.local` files in both frontend and backend directories:

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shophub
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLIC_KEY=pk_test_your_key
NODE_ENV=development
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_your_key
```

## Development

### Backend Development
```bash
cd backend
npm run dev    # Run with nodemon
npm test       # Run tests
npm run lint   # Run ESLint
```

### Frontend Development
```bash
cd frontend
npm run dev    # Start dev server
npm run build  # Build for production
npm run lint   # Run ESLint
```

## Deployment

### Deploy to Vercel (Frontend)
```bash
vercel deploy
```

### Deploy to Heroku/Railway (Backend)
```bash
git push heroku main
```

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## License

MIT License - feel free to use this project for learning and commercial purposes.

## Support

For support, email support@shophub.dev or open an issue on GitHub.
