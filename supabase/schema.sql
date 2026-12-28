-- Run this file in the Supabase SQL Editor. It contains catalog, orders,
-- row-level security, and an idempotent server-priced guest/user order RPC.

create table if not exists public.products (
  id text primary key,
  name text not null,
  kind text not null check (kind in ('book', 'product')),
  price numeric(10, 2) not null check (price >= 0),
  image text not null,
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  active boolean not null default true
);

alter table public.products
  add column if not exists colors text[] not null default '{}';

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text not null,
  governorate text not null,
  address text not null,
  subtotal numeric(10, 2) not null default 0 check (subtotal >= 0),
  delivery numeric(10, 2) not null default 2.50 check (delivery >= 0),
  total numeric(10, 2) not null default 0 check (total >= 0),
  status text not null default 'received' check (status in ('received', 'processing', 'shipped', 'cancelled')),
  payment_method text not null default 'visa_simulation'
    check (payment_method in ('visa_simulation', 'cash_on_delivery')),
  payment_status text not null default 'not_charged' check (payment_status = 'not_charged'),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id),
  product_name text not null,
  option text not null default '',
  quantity integer not null check (quantity between 1 and 50),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  line_total numeric(10, 2) not null check (line_total >= 0),
  unique (order_id, product_id, option)
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Anyone can read active products" on public.products;
create policy "Anyone can read active products"
  on public.products for select to anon, authenticated using (active);

drop policy if exists "Users can read their own orders" on public.orders;
create policy "Users can read their own orders"
  on public.orders for select to authenticated using (auth.uid() = user_id);

drop policy if exists "Users can read items from their own orders" on public.order_items;
create policy "Users can read items from their own orders"
  on public.order_items for select to authenticated
  using (exists (
    select 1 from public.orders
    where orders.id = order_items.order_id and orders.user_id = auth.uid()
  ));

revoke all on public.products, public.orders, public.order_items from anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.orders, public.order_items to authenticated;

drop function if exists public.create_order(jsonb, jsonb, uuid, text);

create or replace function public.create_order(
  p_customer jsonb,
  p_items jsonb,
  p_request_id uuid,
  p_payment_method text
)
returns table (
  order_id uuid,
  order_number text,
  subtotal numeric,
  delivery numeric,
  total numeric,
  items jsonb,
  customer jsonb,
  created_at timestamptz,
  payment_method text
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order_id uuid;
  v_order_number text;
  v_subtotal numeric(10, 2) := 0;
  v_delivery numeric(10, 2) := 2.50;
  v_total numeric(10, 2);
  v_item jsonb;
  v_product public.products%rowtype;
  v_product_id text;
  v_option text;
  v_quantity integer;
  v_name text;
  v_email text;
  v_phone text;
  v_governorate text;
  v_address text;
begin
  if p_request_id is null then
    raise exception 'Request ID is required';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_request_id::text, 0));

  select o.id, o.order_number, o.subtotal, o.delivery, o.total,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', oi.product_id,
        'name', oi.product_name,
        'option', oi.option,
        'quantity', oi.quantity,
        'price', oi.unit_price,
        'line_total', oi.line_total
      ) order by oi.id)
      from public.order_items oi where oi.order_id = o.id
    ), '[]'::jsonb),
    jsonb_build_object(
      'full_name', o.full_name,
      'email', o.email,
      'phone', o.phone,
      'governorate', o.governorate,
      'address', o.address
    ),
    o.created_at,
    o.payment_method
    into order_id, order_number, subtotal, delivery, total, items, customer, created_at, payment_method
  from public.orders o
  where o.request_id = p_request_id;
  if found then
    return next;
    return;
  end if;

  if jsonb_typeof(p_customer) is distinct from 'object' or jsonb_typeof(p_items) is distinct from 'array'
    or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 100 then
    raise exception 'Invalid order details';
  end if;
  if p_payment_method is null or p_payment_method not in ('visa_simulation', 'cash_on_delivery') then
    raise exception 'Invalid payment method';
  end if;
  v_name := btrim(p_customer->>'full_name');
  v_email := lower(btrim(p_customer->>'email'));
  v_phone := btrim(p_customer->>'phone');
  v_governorate := btrim(p_customer->>'governorate');
  v_address := btrim(p_customer->>'address');
  if v_name is null or length(v_name) not between 3 and 120
    or v_email is null or length(v_email) > 254 or v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    or v_phone is null or v_phone !~ '^[+0-9 ()-]{8,20}$'
    or v_governorate is null or v_governorate not in ('عمان', 'إربد', 'الزرقاء', 'البلقاء', 'المفرق', 'جرش', 'عجلون', 'مادبا', 'الكرك', 'الطفيلة', 'معان', 'العقبة')
    or v_address is null or length(v_address) not between 8 and 500 then
    raise exception 'Invalid customer information';
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_items) as entries(value)
    group by value->>'id', coalesce(value->>'option', '')
    having count(*) > 1
  ) then
    raise exception 'Duplicate product option';
  end if;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_product_id := v_item->>'id';
    v_option := coalesce(v_item->>'option', '');
    if coalesce(v_item->>'quantity', '') !~ '^[0-9]{1,2}$' then
      raise exception 'Invalid quantity';
    end if;
    v_quantity := (v_item->>'quantity')::integer;
    if v_quantity not between 1 and 50 then
      raise exception 'Invalid quantity';
    end if;
    select * into v_product from public.products
    where id = v_product_id and active = true;
    if not found then
      raise exception 'Product is unavailable';
    end if;
    if v_product.kind = 'product'
      and not (v_option = any(v_product.sizes) or v_option = any(v_product.colors)) then
      raise exception 'A valid product option is required';
    end if;
    if v_product.kind = 'book' and v_option <> '' then
      raise exception 'Invalid book option';
    end if;
    if exists (
      select 1 from public.order_items oi
      join public.orders o on o.id = oi.order_id
      where o.request_id = p_request_id
        and oi.product_id = v_product_id and oi.option = v_option
    ) then
      raise exception 'Duplicate product option';
    end if;
    v_subtotal := v_subtotal + v_product.price * v_quantity;
  end loop;

  v_delivery := 2.50;
  v_total := v_subtotal + v_delivery;
  v_order_number := 'MS-' || to_char(now() at time zone 'utc', 'YYYYMMDD') || '-' ||
    upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into public.orders (
    request_id, order_number, user_id, full_name, email, phone,
    governorate, address, subtotal, delivery, total, payment_method
  ) values (
    p_request_id, v_order_number, auth.uid(), v_name, v_email, v_phone,
    v_governorate, v_address, v_subtotal, v_delivery, v_total, p_payment_method
  ) returning id into v_order_id;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_product_id := v_item->>'id';
    v_option := coalesce(v_item->>'option', '');
    v_quantity := (v_item->>'quantity')::integer;
    select * into v_product from public.products where id = v_product_id and active = true;
    insert into public.order_items (
      order_id, product_id, product_name, option, quantity, unit_price, line_total
    ) values (
      v_order_id, v_product.id, v_product.name, v_option,
      v_quantity, v_product.price, v_product.price * v_quantity
    );
  end loop;

  return query select o.id, o.order_number, o.subtotal, o.delivery, o.total,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', oi.product_id,
        'name', oi.product_name,
        'option', oi.option,
        'quantity', oi.quantity,
        'price', oi.unit_price,
        'line_total', oi.line_total
      ) order by oi.id)
      from public.order_items oi where oi.order_id = o.id
    ), '[]'::jsonb),
    jsonb_build_object(
      'full_name', o.full_name,
      'email', o.email,
      'phone', o.phone,
      'governorate', o.governorate,
      'address', o.address
    ),
    o.created_at,
    o.payment_method
    from public.orders o where o.id = v_order_id;
end;
$$;

revoke all on function public.create_order(jsonb, jsonb, uuid, text) from public;
grant execute on function public.create_order(jsonb, jsonb, uuid, text) to anon, authenticated;

insert into public.products (id, name, kind, price, image, sizes, colors) values
  ('book-01', 'اجتذاب العملاء', 'book', 7, 'images/book-01.jpg', '{}', '{}'),
  ('book-02', 'التسويق 5.0: التكنولوجيا من أجل الإنسانية', 'book', 8, 'images/book-02.jpg', '{}', '{}'),
  ('book-03', 'البقرة الأرجوانية', 'book', 7, 'images/book-03.jpg', '{}', '{}'),
  ('book-04', 'كيف تبيع أي شيء لأي إنسان', 'book', 6, 'images/book-04.jpg', '{}', '{}'),
  ('book-05', 'كوتلر يتحدث عن التسويق', 'book', 8, 'images/book-05.jpg', '{}', '{}'),
  ('book-06', 'التسويق 4.0: الانتقال من التسويق التقليدي إلى التسويق الرقمي', 'book', 5, 'images/book-06.jpg', '{}', '{}'),
  ('book-07', 'التسويق داخل الصندوق', 'book', 4, 'images/book-07.jpg', '{}', '{}'),
  ('book-08', 'استراتيجية المحيط الأزرق', 'book', 6, 'images/book-08.jpg', '{}', '{}'),
  ('book-09', 'اقفز', 'book', 7, 'images/book-09.jpg', '{}', '{}'),
  ('book-10', 'هذا هو التسويق', 'book', 5, 'images/book-10.jpg', '{}', '{}'),
  ('book-11', 'النموذج الرباعي للتدفقات النقدية', 'book', 4, 'images/book-11.jpg', '{}', '{}'),
  ('book-12', 'الفرصة الثانية', 'book', 3, 'images/book-12.jpg', '{}', '{}'),
  ('book-13', 'لماذا يزداد الأثرياء ثراءً؟', 'book', 6, 'images/book-13.jpg', '{}', '{}'),
  ('book-14', 'الأعمال في القرن الحادي والعشرين', 'book', 4, 'images/book-14.jpg', '{}', '{}'),
  ('book-15', 'التسويق الابتكاري بالتمحور', 'book', 5, 'images/book-15.jpg', '{}', '{}'),
  ('book-16', 'إدارة المبيعات', 'book', 4, 'images/book-16.jpg', '{}', '{}'),
  ('book-17', 'سيكولوجية البيع', 'book', 4, 'images/book-17.jpg', '{}', '{}'),
  ('book-18', 'دروس دراكر في التسويق', 'book', 7, 'images/book-18.jpg', '{}', '{}'),
  ('book-19', 'التأثير: علم نفس الإقناع', 'book', 6, 'images/book-19.jpg', '{}', '{}'),
  ('book-20', 'الأب الغني والأب الفقير', 'book', 5, 'images/book-20.jpg', '{}', '{}'),
  ('book-21', 'كل المسوقين يسردون قصصًا', 'book', 6, 'images/book-21.jpg', '{}', '{}'),
  ('book-22', 'خطة تسويق في صفحة واحدة', 'book', 3, 'images/book-22.jpg', '{}', '{}'),
  ('book-23', '55 فكرة تسويقية', 'book', 3, 'images/book-23.jpg', '{}', '{}'),
  ('book-24', 'استراتيجية التعلّق', 'book', 4, 'images/book-24.jpg', '{}', '{}'),
  ('book-25', 'ماجستير إدارة الأعمال في يوم واحد', 'book', 4, 'images/book-25.jpg', '{}', '{}'),
  ('book-26', 'من حقك أن تصبح ثريًا', 'book', 3, 'images/book-26.jpg', '{}', '{}'),
  ('book-27', 'الأخطاء', 'book', 5, 'images/book-27.jpg', '{}', '{}'),
  ('hoodie-1', 'هودي الإبداع موجود', 'product', 30, 'images/hoodie-1.png', array['S','M','L','XL'], '{}'),
  ('hoodie-2', 'هودي وين الميزانية', 'product', 30, 'images/hoodie-2.png', array['S','M','L','XL'], '{}'),
  ('hoodie-3', 'هودي Can We Make It Viral', 'product', 30, 'images/hoodie-3.png', array['S','M','L','XL'], '{}'),
  ('hoodie-4', 'هودي بدنا نتائج', 'product', 30, 'images/hoodie-4.png', array['S','M','L','XL'], '{}'),
  ('hoodie-5', 'هودي All Marketing', 'product', 30, 'images/hoodie-5.png', array['S','M','L','XL'], '{}'),
  ('hoodie-6', 'هودي أنا مش ساحر', 'product', 30, 'images/hoodie-6.png', array['S','M','L','XL'], '{}'),
  ('cup-01', 'كوب Marketer’s Store', 'product', 6, 'images/cup-yellow.png', '{}', array['yellow','white','navy'])
on conflict (id) do update set
  name = excluded.name,
  kind = excluded.kind,
  price = excluded.price,
  image = excluded.image,
  sizes = excluded.sizes,
  colors = excluded.colors,
  active = true;
