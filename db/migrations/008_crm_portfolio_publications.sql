BEGIN;
CREATE TABLE IF NOT EXISTS public.crm_portfolio_publications (
  job_id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE REFERENCES public.realizacje(slug) ON DELETE RESTRICT,
  payload_hash text NOT NULL,
  published_at timestamptz NOT NULL DEFAULT now()
);
COMMIT;
