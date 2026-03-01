-- AddColumn nutrition
ALTER TABLE "FoodEntry" ADD COLUMN "nutrition" JSONB NOT NULL DEFAULT '{"per_100g":{"calories":0,"protein":0,"fat":0,"carbs":0},"total":{"calories":0,"protein":0,"fat":0,"carbs":0}}';

-- Populate nutrition column from existing data
UPDATE "FoodEntry"
SET "nutrition" = jsonb_build_object(
  'per_100g', jsonb_build_object(
    'calories', 0,
    'protein', 0,
    'fat', 0,
    'carbs', 0
  ),
  'total', jsonb_build_object(
    'calories', "calories",
    'protein', "protein",
    'fat', "fat",
    'carbs', "carbs"
  )
);

-- Drop old columns
ALTER TABLE "FoodEntry" DROP COLUMN "calories";
ALTER TABLE "FoodEntry" DROP COLUMN "protein";
ALTER TABLE "FoodEntry" DROP COLUMN "fat";
ALTER TABLE "FoodEntry" DROP COLUMN "carbs";
