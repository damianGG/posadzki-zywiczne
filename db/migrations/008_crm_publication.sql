BEGIN;
ALTER TABLE public.realizacje ADD COLUMN IF NOT EXISTS publication_status text NOT NULL DEFAULT 'published';
DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='realizacje_publication_status_check' AND conrelid='public.realizacje'::regclass) THEN
  ALTER TABLE public.realizacje ADD CONSTRAINT realizacje_publication_status_check CHECK (publication_status IN ('draft','published'));
 END IF;
END $;
-- Existing rows are preserved; review historical incomplete rows separately.
CREATE TABLE IF NOT EXISTS public.crm_realization_publications (
  source_id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE REFERENCES public.realizacje(slug) ON DELETE RESTRICT,
  payload_hash text NOT NULL CHECK (payload_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.crm_realization_publications FROM PUBLIC;
COMMIT;
