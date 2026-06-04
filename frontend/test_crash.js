const fs = require('fs');
const babel = require('@babel/core');

// 実際には Node環境で textUtils などをロードしてテストするのはBabelなどが必要なので、そこから見ます。
// しかし、もっと手っ取り早いのは npm run build が通るのでシンタックスエラーは無いということです。
