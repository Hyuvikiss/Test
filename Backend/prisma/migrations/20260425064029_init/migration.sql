-- CreateEnum
CREATE TYPE "ProductCategory" AS ENUM ('FROZEN', 'MEAT', 'VEGETABLES', 'GREENS', 'SPICES', 'GRAINS', 'CANNED', 'LIQUID', 'SWEETS');

-- CreateEnum
CREATE TYPE "CookingType" AS ENUM ('READY', 'SEMI', 'NEEDS_COOKING');

-- CreateEnum
CREATE TYPE "DishCategory" AS ENUM ('DESSERT', 'FIRST', 'SECOND', 'DRINK', 'SALAD', 'SOUP', 'SNACK');

-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "photos" TEXT[],
    "calories" DOUBLE PRECISION NOT NULL,
    "protein" DOUBLE PRECISION NOT NULL,
    "fat" DOUBLE PRECISION NOT NULL,
    "carbs" DOUBLE PRECISION NOT NULL,
    "composition" TEXT,
    "category" "ProductCategory" NOT NULL,
    "cookingType" "CookingType" NOT NULL,
    "vegan" BOOLEAN NOT NULL DEFAULT false,
    "glutenFree" BOOLEAN NOT NULL DEFAULT false,
    "sugarFree" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dish" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "photos" TEXT[],
    "calories" DOUBLE PRECISION NOT NULL,
    "protein" DOUBLE PRECISION NOT NULL,
    "fat" DOUBLE PRECISION NOT NULL,
    "carbs" DOUBLE PRECISION NOT NULL,
    "portionSize" DOUBLE PRECISION NOT NULL,
    "category" "DishCategory" NOT NULL,
    "vegan" BOOLEAN NOT NULL DEFAULT false,
    "glutenFree" BOOLEAN NOT NULL DEFAULT false,
    "sugarFree" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "Dish_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DishProduct" (
    "dishId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "grams" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "DishProduct_pkey" PRIMARY KEY ("dishId","productId")
);

-- AddForeignKey
ALTER TABLE "DishProduct" ADD CONSTRAINT "DishProduct_dishId_fkey" FOREIGN KEY ("dishId") REFERENCES "Dish"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DishProduct" ADD CONSTRAINT "DishProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
