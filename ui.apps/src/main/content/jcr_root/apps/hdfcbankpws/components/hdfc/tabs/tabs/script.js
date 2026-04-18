use(function () {
    var arr=this.value;
    if(arr){
      var tabsDisable = arr.split(",");
      for(i=0;i<tabsDisable.length;i++){
        if(Number(tabsDisable[i])==this.count)
          {
            return true;
          }
        }
    }
    return false;
});
  
  