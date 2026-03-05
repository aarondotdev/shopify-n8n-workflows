-- Enable Supabase Realtime for dashboard tables
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor)

alter publication supabase_realtime add table orders;
alter publication supabase_realtime add table products;
alter publication supabase_realtime add table webhook_events;
