-- HARAMBEE PROPERTY: secure operational foundation
-- Apply in Supabase SQL Editor or with Supabase CLI after institutional review.
create extension if not exists pgcrypto;
do $$ begin create type public.app_role as enum ('super_admin','property_director','property_officer','finance_officer','maintenance_officer','sales_officer','auditor','customer','tenant','buyer'); exception when duplicate_object then null; end $$;
do $$ begin create type public.property_status as enum ('draft','verification_pending','approved','available','reserved','occupied','sale_pending','sold','under_maintenance','temporarily_unavailable','retired'); exception when duplicate_object then null; end $$;
do $$ begin create type public.listing_purpose as enum ('rent','sale','both'); exception when duplicate_object then null; end $$;
do $$ begin create type public.lease_status as enum ('draft','awaiting_review','approved','awaiting_signature','active','renewal_review','expiring','termination_requested','closed','cancelled'); exception when duplicate_object then null; end $$;
do $$ begin create type public.payment_status as enum ('upcoming','due','partially_paid','paid','overdue','under_verification','disputed','waived','reversed','refunded'); exception when duplicate_object then null; end $$;
do $$ begin create type public.work_order_status as enum ('new','triaged','assigned','in_progress','on_hold','completed','verified','cancelled'); exception when duplicate_object then null; end $$;

create table if not exists public.campuses (
 id uuid primary key default gen_random_uuid(), code text not null unique, name text not null,
 region text, city text, is_active boolean not null default true,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade, display_name text,
 role public.app_role not null default 'customer', campus_ids uuid[] not null default '{}',
 is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,display_name,role)
 values(new.id,coalesce(new.raw_user_meta_data->>'full_name',split_part(new.email,'@',1)),'customer')
 on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create or replace function public.current_app_role() returns public.app_role language sql stable security definer set search_path=public as $$
 select role from public.profiles where id=auth.uid() and is_active=true limit 1 $$;
create or replace function public.has_any_role(allowed public.app_role[]) returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and is_active=true and role=any(allowed)) $$;
create or replace function public.can_access_campus(target uuid) returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_active=true and (p.role in ('super_admin','property_director','auditor') or target=any(p.campus_ids))) $$;
create or replace function public.is_staff() returns boolean language sql stable security definer set search_path=public as $$
 select public.has_any_role(array['super_admin','property_director','property_officer','finance_officer','maintenance_officer','sales_officer','auditor']::public.app_role[]) $$;

create table if not exists public.properties (
 id uuid primary key default gen_random_uuid(), campus_id uuid not null references public.campuses(id),
 asset_code text not null unique, title text not null, property_type text not null,
 purpose public.listing_purpose not null default 'rent', status public.property_status not null default 'draft',
 public_description text, region text, city text, public_location text, private_address text,
 floor_area_sqm numeric(12,2), bedrooms integer, bathrooms integer, rent_amount numeric(14,2), sale_amount numeric(14,2),
 currency char(3) not null default 'ETB', is_published boolean not null default false,
 approved_by uuid references public.profiles(id), approved_at timestamptz, created_by uuid references public.profiles(id),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check(floor_area_sqm is null or floor_area_sqm>=0), check(rent_amount is null or rent_amount>=0), check(sale_amount is null or sale_amount>=0)
);
create table if not exists public.inquiries (
 id uuid primary key default gen_random_uuid(), reference_code text not null unique default ('HPI-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),
 user_id uuid references public.profiles(id), name text not null, email text not null, phone text,
 inquiry_type text not null check(inquiry_type in ('property','rental','sale','ev_charging','car_wash','general')),
 property_id uuid references public.properties(id), message text not null, consent_at timestamptz not null,
 status text not null default 'new' check(status in ('new','assigned','in_progress','responded','closed','spam')),
 assigned_to uuid references public.profiles(id), campus_id uuid references public.campuses(id),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.rental_applications (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id),
 applicant_id uuid not null references public.profiles(id), message text, requested_start_date date,
 status text not null default 'submitted' check(status in ('submitted','under_review','approved','rejected','withdrawn')),
 reviewer_id uuid references public.profiles(id), review_note text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.leases (
 id uuid primary key default gen_random_uuid(), agreement_code text not null unique, property_id uuid not null references public.properties(id),
 tenant_id uuid references public.profiles(id), tenant_name text not null,
 status public.lease_status not null default 'draft', start_date date not null, end_date date not null,
 rent_amount numeric(14,2) not null check(rent_amount>=0), currency char(3) not null default 'ETB',
 billing_frequency text not null default 'monthly' check(billing_frequency in ('monthly','quarterly','annually')),
 due_day smallint check(due_day between 1 and 28), deposit_amount numeric(14,2) not null default 0 check(deposit_amount>=0),
 approved_by uuid references public.profiles(id), signed_at timestamptz, document_path text, created_by uuid references public.profiles(id),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check(end_date>start_date)
);
create table if not exists public.payment_obligations (
 id uuid primary key default gen_random_uuid(), lease_id uuid references public.leases(id), property_id uuid not null references public.properties(id),
 payer_id uuid references public.profiles(id), charge_type text not null check(charge_type in ('rent','deposit','service_charge','sale_installment','penalty','adjustment','other')),
 description text, amount_due numeric(14,2) not null check(amount_due>=0), amount_received numeric(14,2) not null default 0 check(amount_received>=0),
 currency char(3) not null default 'ETB', due_date date not null, status public.payment_status not null default 'upcoming',
 verified_by uuid references public.profiles(id), verified_at timestamptz, reconciliation_note text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check(amount_received<=amount_due)
);
create table if not exists public.payment_receipts (
 id uuid primary key default gen_random_uuid(), obligation_id uuid not null references public.payment_obligations(id),
 submitted_by uuid references public.profiles(id), amount numeric(14,2) not null check(amount>0), currency char(3) not null default 'ETB',
 transaction_reference text, storage_path text, status text not null default 'under_verification' check(status in ('under_verification','verified','rejected')),
 verified_by uuid references public.profiles(id), verified_at timestamptz, reviewer_note text, created_at timestamptz not null default now()
);
create table if not exists public.maintenance_requests (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id),
 requester_id uuid references public.profiles(id), title text not null, description text not null,
 priority text not null default 'normal' check(priority in ('low','normal','high','urgent')),
 status public.work_order_status not null default 'new', assigned_to uuid references public.profiles(id),
 target_date date, completed_at timestamptz, completion_note text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.service_locations (
 id uuid primary key default gen_random_uuid(), campus_id uuid references public.campuses(id),
 service_type text not null check(service_type in ('ev_charging','car_wash')), name text not null,
 public_description text, public_address text, is_active boolean not null default false,
 operating_hours jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.service_bookings (
 id uuid primary key default gen_random_uuid(), location_id uuid not null references public.service_locations(id),
 customer_id uuid not null references public.profiles(id), service_type text not null check(service_type in ('ev_charging','car_wash')),
 requested_at timestamptz not null, status text not null default 'requested' check(status in ('requested','confirmed','in_progress','completed','cancelled','rejected')),
 customer_note text, staff_note text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.audit_events (
 id bigint generated always as identity primary key, actor_id uuid references public.profiles(id), action text not null,
 table_name text not null, record_id text not null, before_data jsonb, after_data jsonb, created_at timestamptz not null default now()
);
create or replace function public.write_audit_event() returns trigger language plpgsql security definer set search_path=public as $$
declare old_row jsonb; new_row jsonb; row_id text;
begin
 if tg_op='DELETE' then old_row:=to_jsonb(old); row_id:=old.id::text;
 elsif tg_op='UPDATE' then old_row:=to_jsonb(old); new_row:=to_jsonb(new); row_id:=new.id::text;
 else new_row:=to_jsonb(new); row_id:=new.id::text; end if;
 insert into public.audit_events(actor_id,action,table_name,record_id,before_data,after_data)
 values(auth.uid(),tg_op,tg_table_name,row_id,old_row,new_row);
 if tg_op='DELETE' then return old; else return new; end if;
end; $$;
do $$ declare t text; begin
 foreach t in array array['properties','leases','payment_obligations','payment_receipts','rental_applications','maintenance_requests','service_bookings'] loop
  execute format('drop trigger if exists audit_%I on public.%I',t,t);
  execute format('create trigger audit_%I after insert or update or delete on public.%I for each row execute procedure public.write_audit_event()',t,t);
 end loop;
end $$;

alter table public.campuses enable row level security;
alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.inquiries enable row level security;
alter table public.rental_applications enable row level security;
alter table public.leases enable row level security;
alter table public.payment_obligations enable row level security;
alter table public.payment_receipts enable row level security;
alter table public.maintenance_requests enable row level security;
alter table public.service_locations enable row level security;
alter table public.service_bookings enable row level security;
alter table public.audit_events enable row level security;

drop policy if exists "profile read self or staff" on public.profiles;
drop policy if exists "profile read self or administrators" on public.profiles;
create policy "profile read self or administrators" on public.profiles for select to authenticated
using(id=auth.uid() or public.has_any_role(array['super_admin','property_director','auditor']::public.app_role[]));
revoke update on public.profiles from authenticated;
grant update(display_name) on public.profiles to authenticated;
drop policy if exists "profile update own display name" on public.profiles;
create policy "profile update own display name" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());

drop policy if exists "active campuses are public" on public.campuses;
create policy "active campuses are public" on public.campuses for select to anon,authenticated using(is_active or public.is_staff());
drop policy if exists "campus managers manage campuses" on public.campuses;
create policy "campus managers manage campuses" on public.campuses for all to authenticated
using(public.has_any_role(array['super_admin','property_director']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director']::public.app_role[]));

drop policy if exists "public approved listings" on public.properties;
create policy "public approved listings" on public.properties for select to anon,authenticated using(is_published=true and status='available' and approved_at is not null);
drop policy if exists "staff read campus properties" on public.properties;
create policy "staff read campus properties" on public.properties for select to authenticated using(public.can_access_campus(campus_id));
drop policy if exists "property team create" on public.properties;
create policy "property team create" on public.properties for insert to authenticated
with check(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and public.can_access_campus(campus_id));
drop policy if exists "property team update" on public.properties;
create policy "property team update" on public.properties for update to authenticated
using(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and public.can_access_campus(campus_id))
with check(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and public.can_access_campus(campus_id));

drop policy if exists "public can submit inquiry" on public.inquiries;
create policy "public can submit inquiry" on public.inquiries for insert to anon,authenticated with check(status='new' and assigned_to is null);
drop policy if exists "inquirer or staff read inquiries" on public.inquiries;
create policy "inquirer or staff read inquiries" on public.inquiries for select to authenticated using(user_id=auth.uid() or public.is_staff());
drop policy if exists "staff manage inquiries" on public.inquiries;
create policy "staff manage inquiries" on public.inquiries for update to authenticated
using(public.has_any_role(array['super_admin','property_director','property_officer','sales_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','property_officer','sales_officer']::public.app_role[]));

drop policy if exists "applicant create own application" on public.rental_applications;
create policy "applicant create own application" on public.rental_applications for insert to authenticated with check(applicant_id=auth.uid() and status='submitted');
drop policy if exists "applicant or property staff read applications" on public.rental_applications;
create policy "applicant or property staff read applications" on public.rental_applications for select to authenticated
using(applicant_id=auth.uid() or public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]));
drop policy if exists "property staff review applications" on public.rental_applications;
create policy "property staff review applications" on public.rental_applications for update to authenticated
using(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]));

drop policy if exists "tenant or property staff read leases" on public.leases;
create policy "tenant or property staff read leases" on public.leases for select to authenticated
using(tenant_id=auth.uid() or public.has_any_role(array['super_admin','property_director','property_officer','finance_officer','auditor']::public.app_role[]));
drop policy if exists "property staff create leases" on public.leases;
create policy "property staff create leases" on public.leases for insert to authenticated
with check(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]));
drop policy if exists "property staff update leases" on public.leases;
create policy "property staff update leases" on public.leases for update to authenticated
using(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]));

drop policy if exists "payer or finance read obligations" on public.payment_obligations;
create policy "payer or finance read obligations" on public.payment_obligations for select to authenticated
using(payer_id=auth.uid() or public.has_any_role(array['super_admin','property_director','finance_officer','auditor']::public.app_role[]));
drop policy if exists "finance create obligations" on public.payment_obligations;
create policy "finance create obligations" on public.payment_obligations for insert to authenticated
with check(public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]));
drop policy if exists "finance update obligations" on public.payment_obligations;
create policy "finance update obligations" on public.payment_obligations for update to authenticated
using(public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]));

drop policy if exists "payer submit receipt" on public.payment_receipts;
create policy "payer submit receipt" on public.payment_receipts for insert to authenticated
with check(submitted_by=auth.uid() and status='under_verification' and verified_by is null);
drop policy if exists "payer or finance read receipts" on public.payment_receipts;
create policy "payer or finance read receipts" on public.payment_receipts for select to authenticated
using(submitted_by=auth.uid() or public.has_any_role(array['super_admin','property_director','finance_officer','auditor']::public.app_role[]));
drop policy if exists "finance verify receipts" on public.payment_receipts;
create policy "finance verify receipts" on public.payment_receipts for update to authenticated
using(public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]));

drop policy if exists "requester or maintenance read work orders" on public.maintenance_requests;
create policy "requester or maintenance read work orders" on public.maintenance_requests for select to authenticated
using(requester_id=auth.uid() or public.has_any_role(array['super_admin','property_director','maintenance_officer','auditor']::public.app_role[]));
drop policy if exists "authenticated create maintenance request" on public.maintenance_requests;
create policy "authenticated create maintenance request" on public.maintenance_requests for insert to authenticated
with check(requester_id=auth.uid() or public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]));
drop policy if exists "maintenance team update work orders" on public.maintenance_requests;
create policy "maintenance team update work orders" on public.maintenance_requests for update to authenticated
using(public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]));

drop policy if exists "active services public read" on public.service_locations;
create policy "active services public read" on public.service_locations for select to anon,authenticated using(is_active or public.is_staff());
drop policy if exists "service managers maintain locations" on public.service_locations;
create policy "service managers maintain locations" on public.service_locations for all to authenticated
using(public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]));

drop policy if exists "customer create own service booking" on public.service_bookings;
create policy "customer create own service booking" on public.service_bookings for insert to authenticated
with check(customer_id=auth.uid() and status='requested');
drop policy if exists "customer or service staff read bookings" on public.service_bookings;
create policy "customer or service staff read bookings" on public.service_bookings for select to authenticated
using(customer_id=auth.uid() or public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]));
drop policy if exists "service staff update bookings" on public.service_bookings;
create policy "service staff update bookings" on public.service_bookings for update to authenticated
using(public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]))
with check(public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]));

drop policy if exists "auditors read audit events" on public.audit_events;
create policy "auditors read audit events" on public.audit_events for select to authenticated
using(public.has_any_role(array['super_admin','property_director','auditor']::public.app_role[]));
revoke update,delete,truncate on public.audit_events from anon,authenticated;


-- Additional controls: safe public projection, campus-scoped operations and approval guards.
revoke select on public.properties from anon, authenticated;
grant select on public.properties to authenticated;
drop policy if exists "public approved listings" on public.properties;
drop policy if exists "staff read campus properties" on public.properties;
create policy "staff read campus properties" on public.properties for select to authenticated
using (public.can_access_campus(campus_id));

create or replace view public.public_property_listings with (security_barrier=true) as
select id, asset_code, title, property_type, purpose, public_description, region, city,
       public_location, floor_area_sqm, bedrooms, bathrooms, rent_amount, sale_amount, currency, created_at
from public.properties
where is_published = true and status = 'available' and approved_at is not null;
grant select on public.public_property_listings to anon, authenticated;

drop policy if exists "inquirer or staff read inquiries" on public.inquiries;
create policy "inquirer or staff read inquiries" on public.inquiries for select to authenticated
using (user_id = auth.uid() or (public.is_staff() and (campus_id is null or public.can_access_campus(campus_id))));
drop policy if exists "staff manage inquiries" on public.inquiries;
create policy "staff manage inquiries" on public.inquiries for update to authenticated
using (public.has_any_role(array['super_admin','property_director','property_officer','sales_officer']::public.app_role[]) and (campus_id is null or public.can_access_campus(campus_id)))
with check (public.has_any_role(array['super_admin','property_director','property_officer','sales_officer']::public.app_role[]) and (campus_id is null or public.can_access_campus(campus_id)));
drop policy if exists "public can submit inquiry" on public.inquiries;
create policy "public can submit inquiry" on public.inquiries for insert to anon, authenticated
with check (status = 'new' and assigned_to is null and (user_id is null or user_id = auth.uid()));

drop policy if exists "applicant or property staff read applications" on public.rental_applications;
create policy "applicant or property staff read applications" on public.rental_applications for select to authenticated
using (applicant_id = auth.uid() or (
 public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[])
 and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id))
));
drop policy if exists "property staff review applications" on public.rental_applications;
create policy "property staff review applications" on public.rental_applications for update to authenticated
using (public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)))
with check (public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)));

drop policy if exists "tenant or property staff read leases" on public.leases;
create policy "tenant or property staff read leases" on public.leases for select to authenticated
using (tenant_id = auth.uid() or (
 public.has_any_role(array['super_admin','property_director','property_officer','finance_officer','auditor']::public.app_role[])
 and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id))
));
drop policy if exists "property staff create leases" on public.leases;
create policy "property staff create leases" on public.leases for insert to authenticated
with check (public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)));
drop policy if exists "property staff update leases" on public.leases;
create policy "property staff update leases" on public.leases for update to authenticated
using (public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)))
with check (public.has_any_role(array['super_admin','property_director','property_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)));

drop policy if exists "payer or finance read obligations" on public.payment_obligations;
create policy "payer or finance read obligations" on public.payment_obligations for select to authenticated
using (payer_id = auth.uid() or (
 public.has_any_role(array['super_admin','property_director','finance_officer','auditor']::public.app_role[])
 and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id))
));
drop policy if exists "finance create obligations" on public.payment_obligations;
create policy "finance create obligations" on public.payment_obligations for insert to authenticated
with check (public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)));
drop policy if exists "finance update obligations" on public.payment_obligations;
create policy "finance update obligations" on public.payment_obligations for update to authenticated
using (public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)))
with check (public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id = property_id and public.can_access_campus(p.campus_id)));

drop policy if exists "payer or finance read receipts" on public.payment_receipts;
create policy "payer or finance read receipts" on public.payment_receipts for select to authenticated
using (submitted_by = auth.uid() or (
 public.has_any_role(array['super_admin','property_director','finance_officer','auditor']::public.app_role[])
 and exists(select 1 from public.payment_obligations o join public.properties p on p.id=o.property_id where o.id=obligation_id and public.can_access_campus(p.campus_id))
));
drop policy if exists "finance verify receipts" on public.payment_receipts;
create policy "finance verify receipts" on public.payment_receipts for update to authenticated
using (public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) and exists(select 1 from public.payment_obligations o join public.properties p on p.id=o.property_id where o.id=obligation_id and public.can_access_campus(p.campus_id)))
with check (public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) and exists(select 1 from public.payment_obligations o join public.properties p on p.id=o.property_id where o.id=obligation_id and public.can_access_campus(p.campus_id)));

drop policy if exists "requester or maintenance read work orders" on public.maintenance_requests;
create policy "requester or maintenance read work orders" on public.maintenance_requests for select to authenticated
using (requester_id = auth.uid() or (
 public.has_any_role(array['super_admin','property_director','maintenance_officer','auditor']::public.app_role[])
 and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id))
));
drop policy if exists "maintenance team update work orders" on public.maintenance_requests;
create policy "maintenance team update work orders" on public.maintenance_requests for update to authenticated
using (public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id)))
with check (public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id)));

drop policy if exists "service managers maintain locations" on public.service_locations;
create policy "service managers maintain locations" on public.service_locations for all to authenticated
using (public.has_any_role(array['super_admin','property_director']::public.app_role[]) or (public.has_any_role(array['maintenance_officer']::public.app_role[]) and campus_id is not null and public.can_access_campus(campus_id)))
with check (public.has_any_role(array['super_admin','property_director']::public.app_role[]) or (public.has_any_role(array['maintenance_officer']::public.app_role[]) and campus_id is not null and public.can_access_campus(campus_id)));

drop policy if exists "customer or service staff read bookings" on public.service_bookings;
create policy "customer or service staff read bookings" on public.service_bookings for select to authenticated
using (customer_id = auth.uid() or (
 public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[])
 and exists(select 1 from public.service_locations l where l.id=location_id and (l.campus_id is null or public.can_access_campus(l.campus_id)))
));
drop policy if exists "service staff update bookings" on public.service_bookings;
create policy "service staff update bookings" on public.service_bookings for update to authenticated
using (public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]) and exists(select 1 from public.service_locations l where l.id=location_id and (l.campus_id is null or public.can_access_campus(l.campus_id))))
with check (public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]) and exists(select 1 from public.service_locations l where l.id=location_id and (l.campus_id is null or public.can_access_campus(l.campus_id))));

create or replace function public.guard_property_publication()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 if new.is_published then
  if not public.has_any_role(array['super_admin','property_director']::public.app_role[]) then
   raise exception 'Only an authorized property director may publish a listing';
  end if;
  if new.approved_by is null or new.approved_at is null or new.status <> 'available' then
   raise exception 'A listing must be approved and available before publication';
  end if;
 end if;
 return new;
end; $$;
drop trigger if exists guard_property_publication on public.properties;
create trigger guard_property_publication before insert or update on public.properties
for each row execute procedure public.guard_property_publication();

create or replace function public.guard_lease_activation()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 if new.status='active' and (new.approved_by is null or new.signed_at is null) then
  raise exception 'A lease cannot become active before approval and signature are recorded';
 end if;
 return new;
end; $$;
drop trigger if exists guard_lease_activation on public.leases;
create trigger guard_lease_activation before insert or update on public.leases
for each row execute procedure public.guard_lease_activation();

create or replace function public.guard_receipt_verification()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 if new.status in ('verified','rejected') and new.status is distinct from old.status then
  if not public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) then
   raise exception 'Only finance staff may verify payment receipts';
  end if;
  if new.verified_by is distinct from auth.uid() or new.verified_at is null then
   raise exception 'Receipt verification must record the acting finance user and timestamp';
  end if;
  if new.submitted_by is not null and new.submitted_by=auth.uid() then
   raise exception 'A user cannot verify their own submitted receipt';
  end if;
 end if;
 return new;
end; $$;
drop trigger if exists guard_receipt_verification on public.payment_receipts;
create trigger guard_receipt_verification before update on public.payment_receipts
for each row execute procedure public.guard_receipt_verification();


-- Applicants and receipt submitters can only act on records they own.
drop policy if exists "applicant create own application" on public.rental_applications;
create policy "applicant create own application" on public.rental_applications for insert to authenticated
with check (
 applicant_id = auth.uid() and status = 'submitted'
 and exists(select 1 from public.properties p where p.id=property_id and p.is_published=true and p.status='available')
);
drop policy if exists "payer submit receipt" on public.payment_receipts;
create policy "payer submit receipt" on public.payment_receipts for insert to authenticated
with check (
 submitted_by = auth.uid() and status = 'under_verification' and verified_by is null
 and exists(select 1 from public.payment_obligations o where o.id=obligation_id and o.payer_id=auth.uid())
);
drop policy if exists "customer create own service booking" on public.service_bookings;
create policy "customer create own service booking" on public.service_bookings for insert to authenticated
with check (
 customer_id=auth.uid() and status='requested'
 and exists(select 1 from public.service_locations l where l.id=location_id and l.is_active=true and l.service_type=service_type)
);
drop policy if exists "authenticated create maintenance request" on public.maintenance_requests;
create policy "authenticated create maintenance request" on public.maintenance_requests for insert to authenticated
with check (
 (requester_id=auth.uid() and exists(select 1 from public.leases l where l.property_id=maintenance_requests.property_id and l.tenant_id=auth.uid() and l.status='active'))
 or (public.has_any_role(array['super_admin','property_director','maintenance_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id)))
);


-- Prevent a receipt submitter from changing ownership or verifying their own receipt.
create or replace function public.guard_receipt_verification()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 if new.obligation_id is distinct from old.obligation_id
    or new.submitted_by is distinct from old.submitted_by
    or new.amount is distinct from old.amount
    or new.currency is distinct from old.currency
    or new.storage_path is distinct from old.storage_path
    or new.transaction_reference is distinct from old.transaction_reference then
  raise exception 'Receipt ownership, amount and evidence are immutable after submission';
 end if;
 if new.status in ('verified','rejected') and new.status is distinct from old.status then
  if not public.has_any_role(array['super_admin','property_director','finance_officer']::public.app_role[]) then
   raise exception 'Only finance staff may verify payment receipts';
  end if;
  if new.verified_by is distinct from auth.uid() or new.verified_at is null then
   raise exception 'Receipt verification must record the acting finance user and timestamp';
  end if;
  if old.submitted_by is not null and old.submitted_by=auth.uid() then
   raise exception 'A user cannot verify their own submitted receipt';
  end if;
 end if;
 return new;
end; $$;

create or replace function public.guard_lease_activation()
returns trigger language plpgsql security definer set search_path=public as $$
declare approver_role public.app_role;
begin
 if new.status='active' and (tg_op='INSERT' or (tg_op='UPDATE' and old.status is distinct from new.status)) then
  if new.approved_by is null or new.signed_at is null then
   raise exception 'A lease cannot become active before approval and signature are recorded';
  end if;
  select role into approver_role from public.profiles where id=new.approved_by and is_active=true;
  if approver_role not in ('super_admin','property_director') or new.approved_by is distinct from auth.uid() then
   raise exception 'Only the acting property director or super administrator may activate an approved lease';
  end if;
  if new.created_by is not null and new.created_by=new.approved_by then
   raise exception 'The lease preparer cannot approve their own lease';
  end if;
 end if;
 return new;
end; $$;


-- Sales pipeline and account notifications.
create table if not exists public.sales_opportunities (
 id uuid primary key default gen_random_uuid(),
 opportunity_code text not null unique,
 property_id uuid not null references public.properties(id),
 buyer_id uuid references public.profiles(id),
 buyer_name text not null,
 buyer_email text,
 stage text not null default 'interest_received'
  check(stage in ('interest_received','viewing_requested','buyer_review','offer_received','due_diligence','awaiting_institutional_approval','agreement_preparation','awaiting_signature','payment_in_progress','transfer_pending','completed','rejected','withdrawn')),
 offer_amount numeric(14,2) check(offer_amount is null or offer_amount>=0),
 currency char(3) not null default 'ETB',
 assigned_to uuid references public.profiles(id),
 next_action text,
 next_action_due date,
 internal_note text,
 approved_by uuid references public.profiles(id),
 approved_at timestamptz,
 completed_at timestamptz,
 created_by uuid references public.profiles(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.user_notifications (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(id) on delete cascade,
 title text not null,
 body text not null,
 category text not null default 'general',
 destination text,
 read_at timestamptz,
 created_at timestamptz not null default now()
);
alter table public.sales_opportunities enable row level security;
alter table public.user_notifications enable row level security;

drop policy if exists "buyer or sales team read opportunities" on public.sales_opportunities;
create policy "buyer or sales team read opportunities" on public.sales_opportunities for select to authenticated
using (buyer_id=auth.uid() or (
 public.has_any_role(array['super_admin','property_director','sales_officer','auditor']::public.app_role[])
 and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id))
));
drop policy if exists "sales team create opportunities" on public.sales_opportunities;
create policy "sales team create opportunities" on public.sales_opportunities for insert to authenticated
with check (public.has_any_role(array['super_admin','property_director','sales_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id)));
drop policy if exists "sales team update opportunities" on public.sales_opportunities;
create policy "sales team update opportunities" on public.sales_opportunities for update to authenticated
using (public.has_any_role(array['super_admin','property_director','sales_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id)))
with check (public.has_any_role(array['super_admin','property_director','sales_officer']::public.app_role[]) and exists(select 1 from public.properties p where p.id=property_id and public.can_access_campus(p.campus_id)));

drop policy if exists "users read own notifications" on public.user_notifications;
create policy "users read own notifications" on public.user_notifications for select to authenticated using(user_id=auth.uid());
revoke update on public.user_notifications from authenticated;
grant update(read_at) on public.user_notifications to authenticated;
drop policy if exists "users mark own notifications read" on public.user_notifications;
create policy "users mark own notifications read" on public.user_notifications for update to authenticated
using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists "staff create notifications" on public.user_notifications;
create policy "staff create notifications" on public.user_notifications for insert to authenticated
with check(public.has_any_role(array['super_admin','property_director','property_officer','finance_officer','maintenance_officer','sales_officer']::public.app_role[]));

drop trigger if exists audit_sales_opportunities on public.sales_opportunities;
create trigger audit_sales_opportunities after insert or update or delete on public.sales_opportunities
for each row execute procedure public.write_audit_event();

create index if not exists properties_campus_status_idx on public.properties(campus_id,status);
create index if not exists properties_public_listing_idx on public.properties(is_published,status);
create index if not exists leases_tenant_status_idx on public.leases(tenant_id,status);
create index if not exists leases_property_dates_idx on public.leases(property_id,start_date,end_date);
create index if not exists payment_obligations_payer_due_idx on public.payment_obligations(payer_id,due_date);
create index if not exists payment_obligations_status_due_idx on public.payment_obligations(status,due_date);
create index if not exists payment_receipts_obligation_idx on public.payment_receipts(obligation_id,status);
create index if not exists inquiries_status_created_idx on public.inquiries(status,created_at desc);
create index if not exists maintenance_status_priority_idx on public.maintenance_requests(status,priority);
create index if not exists sales_property_stage_idx on public.sales_opportunities(property_id,stage);
create index if not exists notifications_user_created_idx on public.user_notifications(user_id,created_at desc);
