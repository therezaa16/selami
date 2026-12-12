-- =========================================================
-- SELAMI — skema database Supabase (PostgreSQL)
-- Jalankan sekali di Supabase SQL Editor untuk proyek baru.
-- =========================================================

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null,
  daily_goal_minutes int not null default 120,
  created_at timestamptz default now()
);

create table dive_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  planned_minutes int not null,
  focused_seconds int not null default 0,
  distraction_count int not null default 0,
  status text not null default 'active', -- active | done | abandoned
  started_at timestamptz default now(),
  ended_at timestamptz
);

create table checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  session_id uuid references dive_sessions on delete cascade,
  kind text not null, -- pre | post
  mood smallint check (mood between 1 and 5),
  stress smallint check (stress between 1 and 5),
  energy smallint check (energy between 1 and 5),
  created_at timestamptz default now()
);

create table logbook_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  session_id uuid references dive_sessions on delete cascade,
  note text not null check (char_length(note) <= 500),
  created_at timestamptz default now()
);

-- Row Level Security: setiap pengguna hanya bisa mengakses datanya sendiri
alter table profiles enable row level security;
alter table dive_sessions enable row level security;
alter table checkins enable row level security;
alter table logbook_entries enable row level security;

create policy "own profile" on profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "own sessions" on dive_sessions for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own checkins" on checkins for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own logbook" on logbook_entries for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Hak akses tabel hanya untuk pengguna yang sudah login (tamu/anon tidak diberi akses)
grant usage on schema public to authenticated;
grant select, insert, update, delete
  on public.profiles, public.dive_sessions, public.checkins, public.logbook_entries
  to authenticated;

-- Profil otomatis dibuat setiap ada pengguna baru
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', 'Penyelam'));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
