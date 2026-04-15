'use strict'
use(function () {
  let full=Number(this.listIndex) % 3 == 1
  let firstHalf=Number(this.listIndex) % 3 == 2
  let secondHalf = Number(this.listIndex) % 3 == 0
  return {
    "full": full,
    "firstHalf" : firstHalf,
    "secondHalf" : secondHalf,
  };
});
