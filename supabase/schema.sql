-- Supabase schema for Shopify + n8n demo

-- Webhook events log
create table if not exists webhook_events (
  id uuid default gen_random_uuid() primary key,
  event_type text not null,
  source text not null check (source in ('shopify', 'n8n')),
  payload jsonb default '{}',
  status text not null default 'received' check (status in ('received', 'processed', 'failed')),
  created_at timestamptz default now()
);

-- Synced products (populated by n8n workflow)
create table if not exists products (
  id text primary key,
  title text not null,
  description text,
  price numeric(10,2),
  currency text default 'USD',
  image_url text,
  status text default 'active',
  inventory_quantity integer default 0,
  vendor text,
  synced_at timestamptz default now(),
  created_at timestamptz default now()
);

-- Synced orders (populated by n8n workflow)
create table if not exists orders (
  id text primary key,
  order_number text,
  customer_name text,
  customer_email text,
  total_price numeric(10,2),
  currency text default 'USD',
  financial_status text,
  fulfillment_status text,
  
  items_count integer default 0,
  synced_at timestamptz default now(),
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table webhook_events enable row level security;
alter table products enable row level security;
alter table orders enable row level security;

-- Allow anonymous reads (for the dashboard)
create policy "Allow anonymous read webhook_events" on webhook_events for select using (true);
create policy "Allow anonymous insert webhook_events" on webhook_events for insert with check (true);
create policy "Allow anonymous read products" on products for select using (true);
create policy "Allow anonymous insert products" on products for insert with check (true);
create policy "Allow anonymous update products" on products for update using (true);
create policy "Allow anonymous read orders" on orders for select using (true);
create policy "Allow anonymous insert orders" on orders for insert with check (true);
create policy "Allow anonymous update orders" on orders for update using (true);
