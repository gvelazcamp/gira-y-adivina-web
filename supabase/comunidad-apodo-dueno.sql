-- Comunidad: el dueño del perfil del juego siempre puede volver a entrar con su apodo.
-- Antes: si el apodo ya estaba aceptado con otra clave/sesión → "Ese apodo ya está en Comunidad".
-- Ahora: si quien entra demuestra que es dueño del perfil (cuenta iniciada, o clave del
-- dispositivo dueña del perfil en gya_ranking), se le pasa la membresía. Si no es dueño, se rechaza igual que antes.
CREATE OR REPLACE FUNCTION gya_community_priv.perform(op text, p jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); guest boolean:=false; secret text:=p->>'guest_key'; a text; m gya_community_priv.members%rowtype; v uuid; mid bigint; msg text; nowt timestamptz:=clock_timestamp(); result jsonb;
 owner boolean:=false; dt text:=p->>'device_token';
begin
 if secret is not null then
   if secret !~ '^[0-9a-f]{64}$' then raise exception 'Sesión de Comunidad inválida'; end if;
   u := substr(encode(sha256(convert_to('gya-community-v1:' || secret,'UTF8')),'hex'),1,32)::uuid;
   guest := true;
   if exists(select 1 from auth.users where id=u) then raise exception 'Sesión de Comunidad inválida'; end if;
 end if;
 if u is null then raise exception 'Sesión de Comunidad requerida'; end if;
 select * into m from gya_community_priv.members where uid=u;
 if op='access' then return jsonb_build_object('decided',m.uid is not null,'accepted',coalesce(m.accepted,false)); end if;
 if op='consent' then
   if not (p ? 'accepted') or jsonb_typeof(p->'accepted')<>'boolean' then raise exception 'Decisión inválida'; end if;
   if (p->>'accepted')::boolean=false then
     update gya_community_priv.members set accepted=false,decided_at=nowt where uid=u;
     return jsonb_build_object('accepted',false);
   end if;
   if guest then
     a:=nullif(btrim(p->>'alias'),'');
     if a is not null and (a ~ '[[:cntrl:]]' or a ~* '(https?[:/]|www[.]|@|([0-9][[:space:]()+.-]*){7,})') then raise exception 'Usá un apodo sin datos personales'; end if;
     -- Prueba de dueño: la clave del dispositivo es dueña del perfil con ese apodo.
     if a is not null and dt ~ '^[0-9a-f]{64}$' and exists(
       select 1 from public.gya_ranking r
       where r.grupo='usuarios'
         and r.profile_owner_hash='device:'||encode(sha256(convert_to(dt,'UTF8')),'hex')
         and lower(btrim(regexp_replace(r.apodo,'[[:space:]]+',' ','g')))=lower(btrim(regexp_replace(a,'[[:space:]]+',' ','g')))) then
       owner:=true;
     end if;
   else
     select nullif(btrim(estado_juego#>>'{localStorage,gya_nombre}'),'') into a from public.gya_cuentas where usuario_id=u;
     if a is null then select nullif(btrim(alias),'') into a from gya_liga_priv.players where uid=u; end if;
     -- El apodo sale de la cuenta iniciada: es el dueño.
     if a is not null then owner:=true; end if;
     if a is null then a:=nullif(btrim(p->>'alias'),''); end if;
   end if;
   if a is null or char_length(a)>40 then raise exception 'Completá tu perfil del juego antes de entrar a Comunidad'; end if;
   perform pg_advisory_xact_lock(hashtextextended('gya-community-alias:'||lower(a),0));
   if exists(select 1 from gya_community_priv.members where lower(alias)=lower(a) and accepted and uid<>u) then
     if not owner then raise exception 'Ese apodo ya está en Comunidad'; end if;
     -- El dueño vuelve con otra clave/sesión: se retira la membresía vieja y entra con la nueva.
     update gya_community_priv.members
        set accepted=false, decided_at=nowt, alias=left(alias,28)||'~'||left(uid::text,8)
      where lower(alias)=lower(a) and uid<>u;
   end if;
   insert into gya_community_priv.members(uid,account_uid,alias,accepted,decided_at,last_seen) values(u,case when guest then null else u end,a,true,nowt,nowt)
    on conflict(uid) do update set alias=excluded.alias,accepted=true,decided_at=excluded.decided_at,last_seen=excluded.last_seen;
   return jsonb_build_object('accepted',true);
 end if;
 if not coalesce(m.accepted,false) then raise exception 'Aceptá el consentimiento de Comunidad'; end if;
 if op='state' then
   update gya_community_priv.members set last_seen=nowt where uid=u and last_seen<nowt-interval '30 seconds';
   return jsonb_build_object('me',u,'alias',m.alias,
     'members',coalesce((select jsonb_agg(to_jsonb(t)) from (
       select x.uid,x.alias,(x.last_seen>nowt-interval '2 minutes') online
       from gya_community_priv.members x where x.accepted and x.uid<>u
       and not exists(select 1 from gya_community_priv.blocks b where (b.blocker=u and b.blocked=x.uid) or (b.blocker=x.uid and b.blocked=u))
       order by (x.last_seen>nowt-interval '2 minutes') desc,x.alias limit 150) t),'[]'::jsonb),
     'messages',coalesce((select jsonb_agg(to_jsonb(t) order by t.id) from (
       select c.id,c.sender,x.alias,c.body,c.created_at from gya_community_priv.messages c join gya_community_priv.members x on x.uid=c.sender
       where x.accepted and c.kind='chat' and not c.hidden and c.created_at>nowt-interval '7 days'
       and not exists(select 1 from gya_community_priv.blocks b where (b.blocker=u and b.blocked=x.uid) or (b.blocker=x.uid and b.blocked=u))
       and not exists(select 1 from gya_community_priv.reports r where r.reporter=u and r.message_id=c.id)
       order by c.id desc limit 80) t),'[]'::jsonb),
     'blocked',coalesce((select jsonb_agg(jsonb_build_object('uid',x.uid,'alias',x.alias)) from gya_community_priv.blocks b join gya_community_priv.members x on x.uid=b.blocked where b.blocker=u),'[]'::jsonb));
 elsif op='wall_list' then
   return coalesce((select jsonb_agg(to_jsonb(t) order by t.id desc) from (
     select c.id,c.sender,x.alias,c.body,c.created_at,(x.last_seen>nowt-interval '2 minutes') online
     from gya_community_priv.messages c join gya_community_priv.members x on x.uid=c.sender
     where x.accepted and c.kind='wall' and not c.hidden and c.created_at>nowt-interval '7 days'
     and not exists(select 1 from gya_community_priv.blocks b where (b.blocker=u and b.blocked=x.uid) or (b.blocker=x.uid and b.blocked=u))
     and not exists(select 1 from gya_community_priv.reports r where r.reporter=u and r.message_id=c.id)
     order by c.id desc limit 80) t),'[]'::jsonb);
 elsif op in ('wall_delete','chat_delete') then
   mid:=(p->>'id')::bigint;
   update gya_community_priv.messages set hidden=true where id=mid and sender=u and kind=case when op='wall_delete' then 'wall' else 'chat' end and not hidden;
   if not found then raise exception 'Publicación no disponible'; end if;
   return jsonb_build_object('ok',true);
 elsif op in ('send','wall_post') then
   msg:=btrim(coalesce(p->>'body',''));
   if char_length(msg) not between 1 and 10000 then raise exception 'Escribí hasta 10.000 caracteres'; end if;
   if msg ~* '(https?[:/]|www[.]|[[:alnum:]_.%+-]+@[[:alnum:].-]+[.][[:alpha:]]{2,}|([0-9][[:space:]()+.-]*){7,})' then raise exception 'No compartas enlaces ni datos personales'; end if;
   perform pg_advisory_xact_lock(hashtextextended(u::text,0));
   if exists(select 1 from gya_community_priv.messages where sender=u and created_at>nowt-interval '3 seconds') then raise exception 'Esperá unos segundos para enviar otro mensaje'; end if;
   insert into gya_community_priv.messages(sender,body,kind) values(u,msg,case when op='wall_post' then 'wall' else 'chat' end);
   return jsonb_build_object('ok',true);
 elsif op in ('block','unblock','invite') then
   v:=(p->>'uid')::uuid;
   if v=u or v is null then raise exception 'Jugador inválido'; end if;
   if op='unblock' then delete from gya_community_priv.blocks where blocker=u and blocked=v; return jsonb_build_object('ok',true); end if;
   if not exists(select 1 from gya_community_priv.members where uid=v and accepted) then raise exception 'Jugador no disponible'; end if;
   if op='block' then insert into gya_community_priv.blocks values(u,v) on conflict do nothing; return jsonb_build_object('ok',true); end if;
   if exists(select 1 from gya_community_priv.blocks where (blocker=u and blocked=v) or (blocker=v and blocked=u)) then raise exception 'Jugador no disponible'; end if;
   select alias into a from gya_community_priv.members where uid=v and accepted and last_seen>nowt-interval '2 minutes';
   if a is null then raise exception 'El jugador no está conectado'; end if;
   return jsonb_build_object('alias',a);
 elsif op='report' then
   mid:=(p->>'id')::bigint;
   if not exists(select 1 from gya_community_priv.messages c join gya_community_priv.members x on x.uid=c.sender where c.id=mid and c.sender<>u and x.accepted and not c.hidden and c.created_at>nowt-interval '7 days') then raise exception 'Mensaje no disponible'; end if;
   insert into gya_community_priv.reports(reporter,message_id) values(u,mid) on conflict do nothing;
   return jsonb_build_object('ok',true);
 end if;
 raise exception 'Acción inválida';
end $function$;
