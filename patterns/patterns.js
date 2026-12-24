let w = "";
let nw = "";
let mw = "";
let lw = "";
for (let i = 1; i < 6; i++) {
  w += "*";
  console.log(w);
}
for (let i = 5; i > 0; i--) {
  nw = "";
  for (let j = 0; j < i; j++) {
    nw += "*";
  }
  console.log(nw);
}
for (let i = 1; i < 6; i++) {
  mw += i;
  console.log(mw);
}
for (let i = 1; i < 6; i++) {
  lw = "";
  for (let j = 0; j < i; j++) {
    lw += i;
  }
  console.log(lw);
}
