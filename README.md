# Hamper By Janvii

A separate, mobile-first gift-hamper storefront starter for @hamper_by_janvii.

## Included
- Pink + lavender responsive storefront
- Welcome banner, collections, promotional section, story and FAQs
- 12 editable sample products and placeholder illustrations
- Search, category filters, sorting, cart and wishlist (browser localStorage)
- Privacy and terms starter pages
- Initial Supabase schema foundation in supabase/schema.sql
- No Firebase

## Important
This is Phase 1 only. Checkout, live authentication, secure admin, payment-proof upload, UPI verification, delivery updates, notifications, invoices, loyalty/referrals and analytics are not production-enabled yet. The checkout button is intentionally disabled as a real payment flow.

All catalogue items, prices and illustrations are samples. Replace them before launch.

## Run
Open index.html directly or deploy this folder to a static host.

## Supabase
Create a NEW Supabase project exclusively for Hamper By Janvii. Do not reuse RealmTheResin's project. The SQL file is a foundation, not production-ready security. Before accepting orders, implement server-side validation/RPC or Edge Functions for prices, stock, coupons, delivery fees and order totals. Keep service-role keys off the frontend. Configure an admin allowlist securely.

## Free-tier note
A ₹0 setup may be possible within free quotas, but SMS OTP, transactional email, custom domains, storage/bandwidth and automation can incur costs.
