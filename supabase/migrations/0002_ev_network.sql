-- Charge Ethiopia EV network foundation
-- Apply after the existing Harambe Property migration only in a dedicated project/schema.
-- Demo station seed data is intentionally not inserted as verified real-world infrastructure.
create extension if not exists pgcrypto;

create table if not exists public.ev_stations (
 id uuid primary key default gen_random_uuid(),
 operator_id uuid references auth.users(id) on delete set null,
 name text not null,
 city text not null,
 address text not null,
 latitude double precision,
 longitude double precision,
 timezone text not null default 'Africa/Addis_Ababa',
 is_published boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint ev_station_lat check (latitude is null or latitude between -90 and 90),
 constraint ev_station_lon check (longitude is null or longitude between -180 and 180)
);
create table if not exists public.ev_chargers (
 id uuid primary key default gen_random_uuid(),
 station_id uuid not null references public.ev_stations(id) on delete cascade,
 bay_code text not null,
 connector_type text not null default 'Type 2',
 max_power_kw numeric(7,2) not null check(max_power_kw > 0),
 charging_mode text not null check(charging_mode in ('fast','slow','both')),
 operational_state text not null default 'available' check(operational_state in ('available','occupied','offline','maintenance')),
 telemetry_seen_at timestamptz,
 unique(station_id,bay_code)
);
create table if not exists public.ev_tariffs (
 id uuid primary key default gen_random_uuid(),
 station_id uuid not null references public.ev_stations(id) on delete cascade,
 price_per_kwh numeric(10,2) not null check(price_per_kwh >= 0),
 currency text not null default 'ETB' check(currency='ETB'),
 valid_from timestamptz not null default now(),
 valid_until timestamptz,
 created_at timestamptz not null default now(),
 check(valid_until is null or valid_until > valid_from)
);
create table if not exists public.ev_reservations (
 id uuid primary key default gen_random_uuid(),
 customer_id uuid not null references auth.users(id) on delete cascade,
 charger_id uuid not null references public.ev_chargers(id),
 vehicle_make_model text not null,
 battery_percent integer not null check(battery_percent between 0 and 99),
 target_percent integer not null default 100 check(target_percent between 1 and 100),
 charging_mode text not null check(charging_mode in ('fast','slow')),
 starts_at timestamptz not null,
 expires_at timestamptz not null,
 status text not null default 'pending' check(status in ('pending','confirmed','arrived','charging','completed','cancelled','expired')),
 estimated_kwh numeric(9,2) not null check(estimated_kwh >= 0),
 estimated_cost_etb numeric(10,2) not null check(estimated_cost_etb >= 0),
 created_at timestamptz not null default now(),
 check(expires_at > starts_at),
 check(target_percent > battery_percent)
);
create index if not exists ev_reservations_charger_time on public.ev_reservations(charger_id,starts_at,expires_at) where status in ('pending','confirmed','arrived','charging');
create table if not exists public.ev_sessions (
 id uuid primary key default gen_random_uuid(),
 reservation_id uuid references public.ev_reservations(id),
 customer_id uuid not null references auth.users(id),
 charger_id uuid not null references public.ev_chargers(id),
 started_at timestamptz not null default now(),
 ended_at timestamptz,
 start_percent integer check(start_percent between 0 and 100),
 end_percent integer check(end_percent between 0 and 100),
 energy_kwh numeric(10,3) not null default 0 check(energy_kwh >= 0),
 total_cost_etb numeric(10,2) not null default 0 check(total_cost_etb >= 0),
 status text not null default 'active' check(status in ('active','completed','interrupted'))
);
create table if not exists public.ev_payment_attempts (
 id uuid primary key default gen_random_uuid(),
 reservation_id uuid not null references public.ev_reservations(id) on delete cascade,
 customer_id uuid not null references auth.users(id),
 provider text not null default 'telebirr',
 merchant_reference text not null unique,
 provider_reference text,
 amount_etb numeric(10,2) not null check(amount_etb > 0),
 status text not null default 'initiated' check(status in ('initiated','pending','paid','failed','refunded','cancelled')),
 checkout_url text,
 provider_payload jsonb,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.ev_telemetry_events (
 id bigint generated always as identity primary key,
 charger_id uuid not null references public.ev_chargers(id) on delete cascade,
 event_type text not null,
 payload jsonb not null default '{}'::jsonb,
 received_at timestamptz not null default now()
);
create index if not exists ev_telemetry_charger_received on public.ev_telemetry_events(charger_id,received_at desc);

alter table public.ev_stations enable row level security;
alter table public.ev_chargers enable row level security;
alter table public.ev_tariffs enable row level security;
alter table public.ev_reservations enable row level security;
alter table public.ev_sessions enable row level security;
alter table public.ev_payment_attempts enable row level security;
alter table public.ev_telemetry_events enable row level security;

drop policy if exists "Published EV stations are public" on public.ev_stations;
create policy "Published EV stations are public" on public.ev_stations for select using(is_published=true);
drop policy if exists "Published EV chargers are public" on public.ev_chargers;
create policy "Published EV chargers are public" on public.ev_chargers for select using(exists(select 1 from public.ev_stations s where s.id=station_id and s.is_published=true));
drop policy if exists "Published EV tariffs are public" on public.ev_tariffs;
create policy "Published EV tariffs are public" on public.ev_tariffs for select using(exists(select 1 from public.ev_stations s where s.id=station_id and s.is_published=true));
drop policy if exists "Customers read own EV reservations" on public.ev_reservations;
create policy "Customers read own EV reservations" on public.ev_reservations for select to authenticated using(customer_id=auth.uid());
drop policy if exists "Customers create own EV reservations" on public.ev_reservations;
create policy "Customers create own EV reservations" on public.ev_reservations for insert to authenticated with check(customer_id=auth.uid());
drop policy if exists "Customers read own EV sessions" on public.ev_sessions;
create policy "Customers read own EV sessions" on public.ev_sessions for select to authenticated using(customer_id=auth.uid());
drop policy if exists "Customers read own EV payment attempts" on public.ev_payment_attempts;
create policy "Customers read own EV payment attempts" on public.ev_payment_attempts for select to authenticated using(customer_id=auth.uid());

-- All operator writes, reservation conflict checks, telemetry ingestion and payment state
-- transitions must go through trusted Edge Functions using service-role credentials.
-- Never expose the service-role key in the browser. Do not accept a client-supplied
-- "paid" status or provider callback without signature verification.
