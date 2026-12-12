# manually build preload script with zod
npx esbuild .\src\preload\index.ts --bundle --platform=node --format=cjs --external:electron --outfile=.\out\custom-preload\custom-index.js

npm run dev
