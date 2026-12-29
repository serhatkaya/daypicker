// Keep the stylesheet inside src so Stencil also includes it in the published collection.
const { copyFileSync } = require('node:fs');
const { join } = require('node:path');

copyFileSync(require.resolve('swiper/css'), join(__dirname, '../src/components/sk-daypicker/swiper.css'));
