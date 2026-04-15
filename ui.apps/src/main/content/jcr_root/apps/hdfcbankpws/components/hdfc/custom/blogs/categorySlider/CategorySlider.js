use(function () {

    const parts = this.value.split('/');
    const lastPart = parts[parts.length - 1];
    const result = lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
    return {
        value : result
    };
  });
  
  