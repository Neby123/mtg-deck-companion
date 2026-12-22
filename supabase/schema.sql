-- Stage 2 Optional Sync Schema for Supabase (PostgreSQL)
-- Single-user, deny-by-default RLS, append-only outbox with idempotent UUID op IDs,
-- server-assigned monotonic revisions, tombstones, and revision-guarded upserts.

create sequence if not exists public.mtg_sync_revision_seq start 1;

create table if not exists public.mtg_piloting_records (
  user_id uuid not null references auth.users(id) on delete cascade,
  record_key text not null,
  record_type text not null check (record_type in ('piloting_meta', 'game_log', 'deck_upgrade_state')),
  payload jsonb not null default '{}'::jsonb,
  deleted boolean not null default false,
  revision bigint not null default nextval('public.mtg_sync_revision_seq'),
  updated_at timestamptz not null default now(),
  primary key (user_id, record_key)
);

create index if not exists mtg_piloting_records_user_rev_idx
  on public.mtg_piloting_records (user_id, revision);

create table if not exists public.mtg_sync_ops (
  user_id uuid not null references auth.users(id) on delete cascade,
  op_id uuid not null,
  record_key text not null,
  applied_revision bigint not null,
  applied_at timestamptz not null default now(),
  primary key (user_id, op_id)
);

alter table public.mtg_piloting_records enable row level security;
alter table public.mtg_sync_ops enable row level security;

drop policy if exists "owner_all_piloting_records" on public.mtg_piloting_records;
create policy "owner_all_piloting_records"
  on public.mtg_piloting_records
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "owner_all_sync_ops" on public.mtg_sync_ops;
create policy "owner_all_sync_ops"
  on public.mtg_sync_ops
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create or replace function public.mtg_apply_sync_op(
  p_op_id uuid,
  p_record_key text,
  p_record_type text,
  p_payload jsonb,
  p_deleted boolean,
  p_base_revision bigint
)
returns table (status text, new_revision bigint, server_payload jsonb, server_deleted boolean)
language plpgsql
security invoker
as $$
declare
  v_user_id uuid := auth.uid();
  v_existing_rev bigint;
  v_current_rev bigint;
  v_current_payload jsonb;
  v_current_deleted boolean;
  v_next_rev bigint;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  -- Idempotency check: duplicate op_id replays cleanly with original revision
  select applied_revision into v_existing_rev
  from public.mtg_sync_ops
  where user_id = v_user_id and op_id = p_op_id;

  if v_existing_rev is not null then
    return query select 'duplicate'::text, v_existing_rev, p_payload, p_deleted;
    return;
  end if;

  select revision, payload, deleted
  into v_current_rev, v_current_payload, v_current_deleted
  from public.mtg_piloting_records
  where user_id = v_user_id and record_key = p_record_key
  for update;

  -- Loud stale-base rejection: never silently overwrite newer server state
  if v_current_rev is not null and (p_base_revision is null or p_base_revision < v_current_rev) then
    return query select 'conflict'::text, v_current_rev, v_current_payload, v_current_deleted;
    return;
  end if;

  v_next_rev := nextval('public.mtg_sync_revision_seq');

  insert into public.mtg_piloting_records (user_id, record_key, record_type, payload, deleted, revision, updated_at)
  values (v_user_id, p_record_key, p_record_type, coalesce(p_payload, '{}'::jsonb), coalesce(p_deleted, false), v_next_rev, now())
  on conflict (user_id, record_key) do update
  set record_type = excluded.record_type,
      payload = excluded.payload,
      deleted = excluded.deleted,
      revision = excluded.revision,
      updated_at = now();

  insert into public.mtg_sync_ops (user_id, op_id, record_key, applied_revision)
  values (v_user_id, p_op_id, p_record_key, v_next_rev);

  return query select 'applied'::text, v_next_rev, p_payload, p_deleted;
end;
$$;
