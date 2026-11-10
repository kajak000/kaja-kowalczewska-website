-- A sixth About section, for life outside work, with its own heading so it
-- sits at the same level as the other sections.
INSERT INTO "PageContent" ("id", "page", "key", "label", "kind", "value", "order", "updatedAt")
VALUES
  (gen_random_uuid()::text, 'about', 'personal.title', 'Personal heading', 'text', '', 15, NOW()),
  (gen_random_uuid()::text, 'about', 'personal.body', 'Personal body', 'textarea', '', 16, NOW())
ON CONFLICT ("page", "key") DO NOTHING;

-- Kaja had written this section at the end of the Collaborations body, under a
-- plain "Beyond Footnotes and Deadlines" line. Move it into the new fields.
-- Runs only when that line is found and the new section is still empty, so
-- nothing is touched if the text has since been moved or reworded.
UPDATE "PageContent" AS p
SET "value" = CASE p."key"
    WHEN 'personal.title' THEN 'Beyond Footnotes and Deadlines'
    ELSE btrim(substr(c."value", strpos(c."value", 'Beyond Footnotes and Deadlines') + length('Beyond Footnotes and Deadlines')), E' \t\r\n=')
  END,
  "updatedAt" = NOW()
FROM "PageContent" AS c
WHERE c."page" = 'about' AND c."key" = 'collaborations.body'
  AND strpos(c."value", 'Beyond Footnotes and Deadlines') > 0
  AND p."page" = 'about' AND p."key" IN ('personal.title', 'personal.body')
  AND p."value" = '';

UPDATE "PageContent" AS c
SET "value" = rtrim(substr(c."value", 1, strpos(c."value", 'Beyond Footnotes and Deadlines') - 1), E' \t\r\n=#'),
  "updatedAt" = NOW()
FROM "PageContent" AS p
WHERE c."page" = 'about' AND c."key" = 'collaborations.body'
  AND strpos(c."value", 'Beyond Footnotes and Deadlines') > 0
  AND p."page" = 'about' AND p."key" = 'personal.title'
  AND p."value" = 'Beyond Footnotes and Deadlines';
