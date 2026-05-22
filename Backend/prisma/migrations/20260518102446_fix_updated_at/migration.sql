-- Заполняем NULL значения
UPDATE "Product"
SET "updatedAt" = NOW()
WHERE "updatedAt" IS NULL;

-- Делаем поле обязательным
ALTER TABLE "Product"
ALTER COLUMN "updatedAt" SET NOT NULL;

-- Ставим default
ALTER TABLE "Product"
ALTER COLUMN "updatedAt" SET DEFAULT NOW();