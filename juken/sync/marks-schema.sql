-- =========================================================
-- 「できた」の印を端末の間でそろえる — Supabase（study-map）スキーマ
-- 何度流しても壊れない。画面は /juken/sync/、送り受けは /assets/marks.js。
--
-- 置くのは、合言葉から作った値の SHA-256 と、印の名前・日付・自己評価（単語帳のお気に入りは単語と訳・読みも）だけ。
-- 合言葉そのもの、名前、メールアドレス、採点メモは受け取らない。
-- 表は API に出ない marks_private に置き、下の2つの関数だけが触る。
-- =========================================================
create schema if not exists marks_private;
revoke all on schema marks_private from public, anon, authenticated;

create table if not exists marks_private.books (
  id         bytea primary key,                      -- sha256(端末が送る値)
  items      jsonb  not null default '{}'::jsonb,     -- {"印の名前":[更新した時刻ms, 値または null]}
  rev        bigint not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists books_created_idx on marks_private.books (created_at);
alter table marks_private.books enable row level security;
revoke all on marks_private.books from public, anon, authenticated;

-- p_key: 合言葉から端末で作った64桁の値。p_rev: 端末が最後に受け取った版。
-- p_patch: 変わった印だけ {"名前":[時刻ms, 値]}。値 null は「印を外した」。同じ印は新しい時刻のほうを残す。
-- 返り値: {ok, rev, items}。items は、端末の知らない変更があるときだけ全部、なければ null。
create or replace function public.marks_sync(p_key text, p_rev bigint default 0, p_patch jsonb default '{}'::jsonb, p_create boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_id bytea; b marks_private.books; v_new jsonb; v_n int; v_max bigint; v_known boolean;
begin
  if p_key is null or p_key !~ '^[0-9a-f]{64}$' then return '{"ok":false,"err":"key"}'; end if;
  p_patch := coalesce(p_patch, '{}'::jsonb);
  if jsonb_typeof(p_patch) <> 'object' or octet_length(p_patch::text) > 400000 then return '{"ok":false,"err":"patch"}'; end if;
  v_id := sha256(decode(p_key, 'hex'));
  v_max := (extract(epoch from clock_timestamp()) * 1000)::bigint;

  if exists (select 1 from jsonb_each(p_patch) e
             where char_length(e.key) > 120 or e.key !~ '^[A-Za-z0-9._:/~-]+$'
                or jsonb_typeof(e.value) <> 'array' or jsonb_array_length(e.value) <> 2
                or jsonb_typeof(e.value->0) <> 'number' or octet_length((e.value->1)::text) > 800) then
    return '{"ok":false,"err":"patch"}';
  end if;

  if p_create then
    if (select count(*) from marks_private.books where created_at > now() - interval '1 hour') >= 40
       or (select count(*) from marks_private.books) >= 3000
       or pg_total_relation_size('marks_private.books') > 120 * 1024 * 1024 then
      return '{"ok":false,"err":"busy"}';
    end if;
    insert into marks_private.books (id) values (v_id) on conflict do nothing;
    if not found then return '{"ok":false,"err":"exists"}'; end if;
  end if;

  if p_patch = '{}'::jsonb then
    select * into b from marks_private.books where id = v_id;
    if not found then return '{"ok":false,"err":"none"}'; end if;
    return jsonb_build_object('ok', true, 'rev', b.rev, 'items', case when b.rev = p_rev then null else b.items end);
  end if;

  select * into b from marks_private.books where id = v_id for update;
  if not found then return '{"ok":false,"err":"none"}'; end if;
  v_known := b.rev = p_rev;

  -- 端末の時計が進んでいても、いまより先の時刻にはしない
  select coalesce(jsonb_object_agg(e.key, jsonb_build_array(least((e.value->>0)::numeric::bigint, v_max), e.value->1)), '{}'::jsonb), count(*)
    into v_new, v_n
    from jsonb_each(p_patch) e
   where not (b.items ? e.key) or (b.items->e.key->>0)::bigint < least((e.value->>0)::numeric::bigint, v_max);

  if v_n > 0 then
    b.items := b.items || v_new;
    if octet_length(b.items::text) > 800000 then return '{"ok":false,"err":"full"}'; end if;
    b.rev := b.rev + 1;
    update marks_private.books set items = b.items, rev = b.rev, updated_at = now() where id = v_id;
  end if;
  -- 送った印が全部そのまま入り、ほかの端末の変更もなければ、端末は中身をもう持っている
  if v_known and v_new = p_patch then return jsonb_build_object('ok', true, 'rev', b.rev, 'items', null); end if;
  return jsonb_build_object('ok', true, 'rev', b.rev, 'items', b.items);
end $$;

-- 預けた印を消す（端末の中の印は消えない）
create or replace function public.marks_delete(p_key text)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if p_key is null or p_key !~ '^[0-9a-f]{64}$' then return '{"ok":false,"err":"key"}'; end if;
  delete from marks_private.books where id = sha256(decode(p_key, 'hex'));
  return jsonb_build_object('ok', true, 'gone', found);
end $$;

revoke all on function public.marks_sync(text, bigint, jsonb, boolean) from public;
revoke all on function public.marks_delete(text) from public;
grant execute on function public.marks_sync(text, bigint, jsonb, boolean) to anon, authenticated;
grant execute on function public.marks_delete(text) to anon, authenticated;
