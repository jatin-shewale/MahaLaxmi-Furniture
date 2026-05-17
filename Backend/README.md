# MahaLaxmi Furniture Backend

## Setup

1. Copy `.env.example` to `.env`
2. Fill MongoDB, JWT, Cloudinary, Razorpay, and SMTP credentials
3. Install dependencies:
   `npm install`
4. Seed the first admin:
   `npm run seed:admin`
5. Start the server:
   `npm run dev`

## API Areas

- `POST /api/auth/register`
- `POST /api/auth/verify-otp`
- `POST /api/auth/resend-otp`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/orders`
- `GET /api/orders/my`
- `GET /api/orders/:id`
- `POST /api/payment/create-order`
- `POST /api/payment/verify`
- `GET /api/admin/orders`
- `PUT /api/admin/orders/:id/status`
- `GET /api/admin/dashboard`

## Notes

- Product image uploads use Cloudinary.
- OTP, login alerts, and order lifecycle emails use real SMTP via Nodemailer.
- Razorpay payment verification uses HMAC SHA256 signature validation.
