-- Read-only progression foundation. No award endpoint or client write grants.
BEGIN;
CREATE OR REPLACE FUNCTION public.fb_level_threshold(l integer) RETURNS bigint
LANGUAGE plpgsql IMMUTABLE STRICT SET search_path = '' AS $$
DECLARE ls integer[] := ARRAY[1,2,3,4,5,10,20,30,40,50,60,70,75,80,90,100,110,115,120,130,140,150];
xs bigint[] := ARRAY[0,100,250,450,700,2700,10450,23200,40000,60000,82000,105000,117000,130000,157000,185000,214000,229000,244000,275000,306000,337000]; i integer;
BEGIN
 IF l<1 THEN RAISE EXCEPTION 'Invalid level'; END IF;
 IF l>=150 THEN RETURN 337000+(l::bigint-150)*3100; END IF;
 FOR i IN 2..array_length(ls,1) LOOP
 IF l<=ls[i] THEN RETURN xs[i-1]+(xs[i]-xs[i-1])*(l-ls[i-1])/(ls[i]-ls[i-1]); END IF;
 END LOOP;
 RETURN 0;
END $$;
REVOKE ALL ON FUNCTION public.fb_level_threshold(integer) FROM PUBLIC, anon, authenticated;
DO $$ BEGIN
 IF public.fb_level_threshold(1)<>0 OR public.fb_level_threshold(115)<>229000 OR public.fb_level_threshold(200)<>492000 THEN RAISE EXCEPTION 'Progression test failed'; END IF;
END $$;
COMMIT;
