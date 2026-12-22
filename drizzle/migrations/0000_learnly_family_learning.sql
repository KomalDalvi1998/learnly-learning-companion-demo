CREATE TABLE public.profiles (id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, full_name text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE,DELETE ON public.profiles TO authenticated; GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profiles_owner ON public.profiles FOR ALL TO authenticated USING (id=(select auth.uid())) WITH CHECK(id=(select auth.uid()));
CREATE TABLE public.children (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),parent_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,name text NOT NULL,dob date NOT NULL,interests text[] NOT NULL DEFAULT '{}',created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE,DELETE ON public.children TO authenticated; GRANT ALL ON public.children TO service_role;
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;
CREATE INDEX children_parent_created ON public.children(parent_id,created_at);
CREATE POLICY children_owner ON public.children FOR ALL TO authenticated USING(parent_id=(select auth.uid())) WITH CHECK(parent_id=(select auth.uid()));
-- Additive Learnly persistence. Does not drop, rename, or rewrite existing tables.
-- Apply with the Supabase CLI or SQL editor. Do not run destructive follow-ups.

alter table public.children
  add column if not exists languages text[] not null default '{}',
  add column if not exists goals text not null default '',
  add column if not exists notes text not null default '';

create table if not exists public.child_profiles (
  child_id uuid primary key references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  experience text not null default '',
  learning_styles text[] not null default '{}',
  subjects text[] not null default '{}',
  expectations text not null default '',
  support_areas text[] not null default '{}',
  available_minutes integer,
  preferred_days text[] not null default '{}',
  materials text[] not null default '{}',
  involvement text not null default '',
  onboarding_complete boolean not null default false,
  learning_profile jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  summary text not null default '',
  status text not null default 'draft' check (status in ('draft', 'approved')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.plan_items (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  activity_id text not null,
  day smallint not null check (day between 0 and 6),
  status text not null default 'Planned' check (status in ('Planned', 'Completed', 'Postponed', 'Skipped')),
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.learning_events (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  subject text not null default '',
  note text not null default '',
  happened_on date not null default current_date,
  kind text not null default 'Activity',
  created_at timestamptz not null default now()
);

create table if not exists public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  activity_id text not null,
  title text not null,
  why text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'applied')),
  created_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.generated_activities (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  subject text not null default 'Learning',
  description text not null default '',
  language text not null default 'English',
  instructions text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_records (
  id uuid primary key,
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_attempts (
  id uuid primary key,
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references public.profiles(id) on delete cascade,
  test_id text not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

GRANT SELECT,INSERT,UPDATE,DELETE ON public.child_profiles TO authenticated; GRANT ALL ON public.child_profiles TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.learning_paths TO authenticated; GRANT ALL ON public.learning_paths TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.plan_items TO authenticated; GRANT ALL ON public.plan_items TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.learning_events TO authenticated; GRANT ALL ON public.learning_events TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.ai_recommendations TO authenticated; GRANT ALL ON public.ai_recommendations TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.ai_messages TO authenticated; GRANT ALL ON public.ai_messages TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.generated_activities TO authenticated; GRANT ALL ON public.generated_activities TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.assessment_records TO authenticated; GRANT ALL ON public.assessment_records TO service_role;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.assessment_attempts TO authenticated; GRANT ALL ON public.assessment_attempts TO service_role;
create index if not exists child_profiles_parent_idx on public.child_profiles (parent_id);
create index if not exists learning_paths_child_idx on public.learning_paths (child_id, parent_id);
create index if not exists plan_items_child_idx on public.plan_items (child_id, parent_id);
create index if not exists learning_events_child_idx on public.learning_events (child_id, parent_id);
create index if not exists ai_recommendations_child_idx on public.ai_recommendations (child_id, parent_id);
create index if not exists ai_messages_child_idx on public.ai_messages (child_id, parent_id);
create index if not exists generated_activities_child_idx on public.generated_activities (child_id, parent_id);

create or replace function public.owns_child(cid uuid)
returns boolean
language sql
stable
security invoker
set search_path = public
as $$
  select exists (
    select 1 from public.children
    where id = cid and parent_id = (select auth.uid())
  );
$$;

revoke all on function public.owns_child(uuid) from public;
grant execute on function public.owns_child(uuid) to authenticated;

do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'child_profiles',
    'learning_paths',
    'plan_items',
    'learning_events',
    'ai_recommendations',
    'ai_messages',
    'generated_activities',
    'assessment_records',
    'assessment_attempts'
  ]
  loop
    execute format('alter table public.%I enable row level security', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_select', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_insert', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_update', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_delete', tbl);
    execute format(
      'create policy %I on public.%I for select to authenticated using (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_select', tbl
    );
    execute format(
      'create policy %I on public.%I for insert to authenticated with check (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_insert', tbl
    );
    execute format(
      'create policy %I on public.%I for update to authenticated using (parent_id = (select auth.uid()) and public.owns_child(child_id)) with check (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_update', tbl
    );
    execute format(
      'create policy %I on public.%I for delete to authenticated using (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_delete', tbl
    );
  end loop;
end $$;
ALTER TABLE public.plan_items ADD COLUMN planned_date date, ADD COLUMN title text, ADD COLUMN domain text, ADD COLUMN description text, ADD COLUMN objective text, ADD COLUMN materials text[], ADD COLUMN instructions text[], ADD COLUMN estimated_minutes integer, ADD COLUMN difficulty text, ADD COLUMN parent_involvement text, ADD COLUMN supervision_flag boolean NOT NULL DEFAULT false;
CREATE INDEX learning_paths_parent_idx ON public.learning_paths(parent_id);
CREATE INDEX learning_paths_child_parent_idx ON public.learning_paths(child_id,parent_id);
CREATE INDEX plan_items_parent_idx ON public.plan_items(parent_id);
CREATE INDEX plan_items_child_parent_idx ON public.plan_items(child_id,parent_id);
CREATE INDEX learning_events_parent_idx ON public.learning_events(parent_id);
CREATE INDEX learning_events_child_parent_idx ON public.learning_events(child_id,parent_id);
CREATE INDEX ai_recommendations_parent_idx ON public.ai_recommendations(parent_id);
CREATE INDEX ai_recommendations_child_parent_idx ON public.ai_recommendations(child_id,parent_id);
CREATE INDEX ai_messages_parent_idx ON public.ai_messages(parent_id);
CREATE INDEX ai_messages_child_parent_idx ON public.ai_messages(child_id,parent_id);
CREATE INDEX generated_activities_parent_idx ON public.generated_activities(parent_id);
CREATE INDEX generated_activities_child_parent_idx ON public.generated_activities(child_id,parent_id);
CREATE INDEX assessment_records_parent_idx ON public.assessment_records(parent_id);
CREATE INDEX assessment_records_child_parent_idx ON public.assessment_records(child_id,parent_id);
CREATE INDEX assessment_attempts_parent_idx ON public.assessment_attempts(parent_id);
CREATE INDEX assessment_attempts_child_parent_idx ON public.assessment_attempts(child_id,parent_id);
