use(function () {

  let loop = [];

  for (let i = 1; i <= 5; i++) {

    if (i <= this.value) {
      loop.push('<span class="icon-full-star star"></span>'); 
    }

    else {
      if (this.value % 1 != 0 && parseInt(this.value) + 1 == i) {
        loop.push(`<span class="half-star star"><span class="icon-half-star-left star"></span><span class="icon-half-star-right star"></span></span >`);

      } else {
        loop.push(`<span class="icon-full-star star empty"></span>`);
      }

    }
  }

  return {
    value: loop
  };
});

