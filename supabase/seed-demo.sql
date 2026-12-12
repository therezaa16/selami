-- =========================================================
-- SELAMI — data contoh 7 hari untuk akun demo juri
-- 1. Daftarkan akun demo lewat halaman /daftar
-- 2. Salin UUID-nya dari Supabase: Authentication -> Users
-- 3. Ganti UUID di bawah, lalu jalankan di SQL Editor
-- =========================================================
do $$
declare
  uid uuid := '00000000-0000-0000-0000-000000000000'; -- GANTI dengan UUID akun demo
  s uuid;
  d int;
  mulai timestamptz;
  menit int;
begin
  for d in 1..7 loop
    -- Sesi pagi
    mulai := date_trunc('day', now() - make_interval(days => d)) + interval '1 hour' + make_interval(mins => (random() * 60)::int);
    menit := 20 + floor(random() * 10)::int;
    insert into dive_sessions (user_id, planned_minutes, focused_seconds, distraction_count, status, started_at, ended_at)
    values (uid, 25, menit * 60, floor(random() * 3)::int, 'done', mulai, mulai + make_interval(mins => menit + 2))
    returning id into s;
    insert into checkins (user_id, session_id, kind, mood, stress, energy, created_at) values
      (uid, s, 'pre',  2 + floor(random() * 2)::int, 3 + floor(random() * 2)::int, 2 + floor(random() * 2)::int, mulai),
      (uid, s, 'post', 3 + floor(random() * 2)::int, 1 + floor(random() * 2)::int, 3 + floor(random() * 2)::int, mulai + make_interval(mins => menit + 2));

    -- Sesi sore (tidak setiap hari)
    if d % 2 = 0 then
      mulai := date_trunc('day', now() - make_interval(days => d)) + interval '8 hours' + make_interval(mins => (random() * 60)::int);
      menit := 40 + floor(random() * 11)::int;
      insert into dive_sessions (user_id, planned_minutes, focused_seconds, distraction_count, status, started_at, ended_at)
      values (uid, 50, menit * 60, 1 + floor(random() * 4)::int, 'done', mulai, mulai + make_interval(mins => menit + 3))
      returning id into s;
      insert into checkins (user_id, session_id, kind, mood, stress, energy, created_at) values
        (uid, s, 'pre',  2 + floor(random() * 2)::int, 4, 2, mulai),
        (uid, s, 'post', 3 + floor(random() * 2)::int, 2 + floor(random() * 2)::int, 3, mulai + make_interval(mins => menit + 3));
    end if;
  end loop;
end $$;
