BEGIN;
ALTER TABLE public.realizacje ADD COLUMN IF NOT EXISTS crm_source_id uuid;
ALTER TABLE public.realizacje ADD COLUMN IF NOT EXISTS crm_payload_hash text;
CREATE UNIQUE INDEX IF NOT EXISTS realizacje_crm_source_unique ON public.realizacje(crm_source_id);
COMMIT;
