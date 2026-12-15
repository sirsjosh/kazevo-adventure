CREATE TABLE public.newsletter_owner_reservations (email text PRIMARY KEY);
GRANT ALL ON public.newsletter_owner_reservations TO service_role;
ALTER TABLE public.newsletter_owner_reservations ENABLE ROW LEVEL SECURITY;
INSERT INTO public.newsletter_owner_reservations(email) VALUES ('hokojoshua@gmail.com');
CREATE FUNCTION public.activate_newsletter_owner() RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE caller uuid := auth.uid(); BEGIN IF caller IS NULL THEN RETURN false; END IF; IF EXISTS(SELECT 1 FROM auth.users u JOIN public.newsletter_owner_reservations r ON r.email=lower(u.email) WHERE u.id=caller AND u.email_confirmed_at IS NOT NULL) THEN INSERT INTO public.user_roles(user_id,role) VALUES (caller,'owner') ON CONFLICT(user_id,role) DO NOTHING; END IF; RETURN EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=caller AND role='owner'); END $$;
REVOKE ALL ON FUNCTION public.activate_newsletter_owner() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.activate_newsletter_owner() TO authenticated,service_role;