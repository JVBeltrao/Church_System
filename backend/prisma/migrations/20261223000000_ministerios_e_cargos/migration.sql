-- Ministérios (tabela "categorias": grupo = ministério, nome = função) e ajustes de cargos pedidos pela igreja.
-- Só renomeia e cria: nenhum vínculo de membro é apagado. Pode rodar em banco vazio ou já em uso.

-- 1. A mesma função pode existir em ministérios diferentes: a unicidade passa a ser (ministério, função).
DROP INDEX IF EXISTS "categorias_nome_key";
CREATE UNIQUE INDEX "categorias_grupo_nome_key" ON "categorias"("grupo", "nome");

-- 2. Cargos renomeados (só se o nome novo ainda não existir)
UPDATE "cargos" SET "nome" = 'Secretário'
WHERE "nome" = 'Secretária' AND NOT EXISTS (SELECT 1 FROM "cargos" WHERE "nome" = 'Secretário');

UPDATE "cargos" SET "nome" = 'Coordenador', "descricao" = 'Coordenador da congregação'
WHERE "nome" = 'Coord. Mocidade' AND NOT EXISTS (SELECT 1 FROM "cargos" WHERE "nome" = 'Coordenador');

-- 3. Funções da EBD: "Professor(a) EBD — Crianças" vira "Professor(a) — Crianças" (o ministério já diz que é EBD)
UPDATE "categorias" c SET "nome" = replace(c."nome", 'Professor(a) EBD — ', 'Professor(a) — ')
WHERE c."grupo" = 'EBD' AND c."nome" LIKE 'Professor(a) EBD — %'
  AND NOT EXISTS (
    SELECT 1 FROM "categorias" x
    WHERE x."grupo" = 'EBD' AND x."nome" = replace(c."nome", 'Professor(a) EBD — ', 'Professor(a) — ')
  );

-- 4. Itens novos (não duplica o que já existir)
INSERT INTO "cargos" ("id", "nome", "descricao")
VALUES (gen_random_uuid()::text, 'Evangelista', 'Evangelista da congregação')
ON CONFLICT ("nome") DO NOTHING;

INSERT INTO "categorias" ("id", "grupo", "nome")
SELECT gen_random_uuid()::text, v.grupo, v.nome
FROM (VALUES
  ('EBD', 'Professor(a) — Crianças'),
  ('EBD', 'Professor(a) — Juvenis'),
  ('EBD', 'Professor(a) — Jovens'),
  ('EBD', 'Professor(a) — Irmãs'),
  ('EBD', 'Professor(a) — Irmãos'),
  ('Louvor', 'Músico'),
  ('Louvor', 'Vocal'),
  ('Louvor', 'Dirigente das crianças'),
  ('Louvor', 'Dirigente de jovens'),
  ('Louvor', 'Dirigente das irmãs'),
  ('Mídia', 'Mídia'),
  ('Mídia', 'Som'),
  ('Oração', 'Círculo de oração'),
  ('Oração', 'Dirigente das irmãs'),
  ('Oração', 'Dirigente dos jovens')
) AS v(grupo, nome)
ON CONFLICT ("grupo", "nome") DO NOTHING;
