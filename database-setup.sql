-- 1. Tables
create table products (
  id bigint generated always as identity primary key,
  sku text not null unique check (trim(sku) <> ''),
  name text not null check (trim(name) <> ''),
  category text not null check (trim(category) <> ''),
  cost_price numeric(12,2) not null check (cost_price >= 0),
  selling_price numeric(12,2) not null check (selling_price >= 0),
  stock integer not null check (stock >= 0),
  reorder_level integer not null default 5 check (reorder_level >= 0)
);

create table sales (
  id bigint generated always as identity primary key,
  product_id bigint not null references products(id),
  quantity integer not null check (quantity > 0),
  unit_cost numeric(12,2) not null,
  unit_price numeric(12,2) not null,
  sold_at timestamptz not null default now()
);

create table expenses (
  id bigint generated always as identity primary key,
  description text not null check (trim(description) <> ''),
  amount numeric(12,2) not null check (amount > 0),
  spent_on date not null default current_date
);

-- 2. When a sale is recorded: check stock, reduce it, save the prices
create function record_sale() returns trigger
language plpgsql set search_path = public as $$
begin
  update products
     set stock = stock - new.quantity
   where id = new.product_id and stock >= new.quantity
   returning cost_price, selling_price into new.unit_cost, new.unit_price;

  if not found then
    raise exception 'Not enough stock for this sale';
  end if;
  return new;
end;
$$;

create trigger before_sale
before insert on sales
for each row execute function record_sale();

-- 3. Security: only logged-in staff can use the tables
alter table products enable row level security;
alter table sales enable row level security;
alter table expenses enable row level security;

grant select, insert, update, delete on products to authenticated;
grant select, insert on sales to authenticated;
grant select, insert on expenses to authenticated;

create policy "staff products" on products
  for all to authenticated using (true) with check (true);
create policy "staff sales" on sales
  for all to authenticated using (true) with check (true);
create policy "staff expenses" on expenses
  for all to authenticated using (true) with check (true);
