const str = "真(ま)面(じめ)な高(たか)橋(はし)君(くん)が、そんなひどい嘘(うそ)をつく（　　　）よ！";
const stripTags = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\([^)]+\)/g, '');
console.log(stripTags(str));
