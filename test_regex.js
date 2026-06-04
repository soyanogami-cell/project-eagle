const extract = (str) => {
    return str.replace(/([^\s(（]+)[(（]([^)）]+)[)）]/g, '$2');
}
console.log(extract("声(こえ)を"));
console.log(extract("問題(もんだい)は、"));
console.log(extract("泣(な)きたく"));
console.log(extract("なるほど"));
