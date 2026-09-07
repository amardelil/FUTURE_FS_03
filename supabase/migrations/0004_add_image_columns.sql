-- Add separate image columns for Hero, Featured, and Card
ALTER TABLE properties ADD COLUMN IF NOT EXISTS featured_image_url TEXT;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS card_image_url TEXT;