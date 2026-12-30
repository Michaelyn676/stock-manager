-- Give every record an owner
alter table products add column user_id uuid references auth.users(id) on delete cascade;
alter table sales    add column user_id uuid references auth.users(id) on delete cascade;
alter table expenses add column user_id uuid references auth.users(id) on delete cascade;

-- Existing records go to the first account created (yours)
update products set user_id = (select id from auth.users order by created_at limit 1);
update sales    set user_id = (select id from auth.users order by created_at limit 1);
update expenses set user_id = (select id from auth.users order by created_at limit 1);

-- New records belong to whoever is logged in
alter table products alter column user_id set default auth.uid(), alter column user_id set not null;
alter table sales    alter column user_id set default auth.uid(), alter column user_id set not null;
alter table expenses alter column user_id set default auth.uid(), alter column user_id set not null;

-- SKUs only need to be unique within one account
alter table products drop constraint products_sku_key;
alter table products add unique (user_id, sku);

-- Each account can only see and change its own records
drop policy "staff products" on products;
drop policy "staff sales" on sales;
drop policy "staff expenses" on expenses;
create policy "own products" on products for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own sales" on sales for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own expenses" on expenses for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
