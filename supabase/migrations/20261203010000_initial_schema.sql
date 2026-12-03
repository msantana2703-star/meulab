-- Meu Laboratório
-- Initial schema for Supabase/PostgreSQL.
-- Apply this migration in the Supabase SQL Editor or through Supabase CLI.
-- All user-owned records are isolated by auth.uid() and Row Level Security.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.school_grades (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  stage text not null check (stage in ('fundamental', 'medio')),
  sort_order smallint not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  base_url text,
  license_name text,
  license_url text,
  attribution text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  unique (user_id, name)
);

create table if not exists public.simulations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source_id uuid,
  title text not null,
  description text,
  resource_url text not null,
  thumbnail_url text,
  resource_type text not null default 'simulation'
    check (resource_type in ('simulation', 'virtual_lab', 'interactive', 'video', 'other')),
  pedagogical_objective text,
  prior_knowledge text,
  teacher_guidance text,
  suggested_activity text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (source_id, user_id)
    references public.sources (id, user_id) on delete set null (source_id)
);

create table if not exists public.simulation_subjects (
  user_id uuid not null references auth.users (id) on delete cascade,
  simulation_id uuid not null,
  subject_id uuid not null references public.subjects (id) on delete restrict,
  primary key (simulation_id, subject_id),
  foreign key (simulation_id, user_id)
    references public.simulations (id, user_id) on delete cascade
);

create table if not exists public.simulation_grades (
  user_id uuid not null references auth.users (id) on delete cascade,
  simulation_id uuid not null,
  grade_id uuid not null references public.school_grades (id) on delete restrict,
  primary key (simulation_id, grade_id),
  foreign key (simulation_id, user_id)
    references public.simulations (id, user_id) on delete cascade
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users (id) on delete cascade,
  simulation_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (user_id, simulation_id),
  foreign key (simulation_id, user_id)
    references public.simulations (id, user_id) on delete cascade
);

create table if not exists public.lesson_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  simulation_id uuid,
  title text not null,
  subject_id uuid references public.subjects (id) on delete set null,
  grade_id uuid references public.school_grades (id) on delete set null,
  content text,
  objectives text,
  skills text,
  methodology text,
  lesson_development text,
  proposed_activity text,
  assessment text,
  notes text,
  planned_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (simulation_id, user_id)
    references public.simulations (id, user_id) on delete set null (simulation_id)
);

create index if not exists idx_sources_user_id on public.sources (user_id);
create index if not exists idx_simulations_user_id on public.simulations (user_id);
create index if not exists idx_simulations_source_id on public.simulations (source_id);
create index if not exists idx_simulation_subjects_user_id on public.simulation_subjects (user_id);
create index if not exists idx_simulation_grades_user_id on public.simulation_grades (user_id);
create index if not exists idx_favorites_user_id on public.favorites (user_id);
create index if not exists idx_lesson_plans_user_id on public.lesson_plans (user_id);
create index if not exists idx_lesson_plans_planned_date on public.lesson_plans (user_id, planned_date);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists sources_set_updated_at on public.sources;
create trigger sources_set_updated_at
before update on public.sources
for each row execute function public.set_updated_at();

drop trigger if exists simulations_set_updated_at on public.simulations;
create trigger simulations_set_updated_at
before update on public.simulations
for each row execute function public.set_updated_at();

drop trigger if exists lesson_plans_set_updated_at on public.lesson_plans;
create trigger lesson_plans_set_updated_at
before update on public.lesson_plans
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.school_grades enable row level security;
alter table public.sources enable row level security;
alter table public.simulations enable row level security;
alter table public.simulation_subjects enable row level security;
alter table public.simulation_grades enable row level security;
alter table public.favorites enable row level security;
alter table public.lesson_plans enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
on public.profiles for select to authenticated
using ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
on public.profiles for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Authenticated users can read subjects" on public.subjects;
create policy "Authenticated users can read subjects"
on public.subjects for select to authenticated
using (true);

drop policy if exists "Authenticated users can read school grades" on public.school_grades;
create policy "Authenticated users can read school grades"
on public.school_grades for select to authenticated
using (true);

drop policy if exists "Users can manage their own sources" on public.sources;
create policy "Users can manage their own sources"
on public.sources for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can manage their own simulations" on public.simulations;
create policy "Users can manage their own simulations"
on public.simulations for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can manage their own simulation subjects" on public.simulation_subjects;
create policy "Users can manage their own simulation subjects"
on public.simulation_subjects for all to authenticated
using (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.simulations s
    where s.id = simulation_id and s.user_id = (select auth.uid())
  )
)
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.simulations s
    where s.id = simulation_id and s.user_id = (select auth.uid())
  )
);

drop policy if exists "Users can manage their own simulation grades" on public.simulation_grades;
create policy "Users can manage their own simulation grades"
on public.simulation_grades for all to authenticated
using (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.simulations s
    where s.id = simulation_id and s.user_id = (select auth.uid())
  )
)
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.simulations s
    where s.id = simulation_id and s.user_id = (select auth.uid())
  )
);

drop policy if exists "Users can manage their own favorites" on public.favorites;
create policy "Users can manage their own favorites"
on public.favorites for all to authenticated
using ((select auth.uid()) = user_id)
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.simulations s
    where s.id = simulation_id and s.user_id = (select auth.uid())
  )
);

drop policy if exists "Users can manage their own lesson plans" on public.lesson_plans;
create policy "Users can manage their own lesson plans"
on public.lesson_plans for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

insert into public.subjects (name, slug) values
  ('Matemática', 'matematica'),
  ('Física', 'fisica'),
  ('Química', 'quimica')
on conflict (slug) do nothing;

insert into public.school_grades (name, slug, stage, sort_order) values
  ('6º ano', '6-ano', 'fundamental', 6),
  ('7º ano', '7-ano', 'fundamental', 7),
  ('8º ano', '8-ano', 'fundamental', 8),
  ('9º ano', '9-ano', 'fundamental', 9),
  ('1ª série do Ensino Médio', '1-serie-em', 'medio', 101),
  ('2ª série do Ensino Médio', '2-serie-em', 'medio', 102),
  ('3ª série do Ensino Médio', '3-serie-em', 'medio', 103)
on conflict (slug) do nothing;
