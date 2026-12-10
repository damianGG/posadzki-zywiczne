BEGIN;
CREATE TABLE IF NOT EXISTS public.crm_realization_publications (
  source_id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE REFERENCES public.realizacje(slug) ON DELETE RESTRICT,
  payload_hash text NOT NULL CHECK (payload_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.crm_realization_publications FROM PUBLIC;
COMMIT;
