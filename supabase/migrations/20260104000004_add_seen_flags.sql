-- Add seen flag to bookings and enquiries for admin tracking
alter table public.bookings add column if not exists seen boolean not null default false;
alter table public.enquiries add column if not exists seen boolean not null default false;
