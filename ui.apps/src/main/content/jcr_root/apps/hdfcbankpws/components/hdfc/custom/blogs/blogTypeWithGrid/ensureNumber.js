use(function () {
  var dialogDataLevel = parseInt(this.dialog);
  var listItemCount = parseInt(this.level);

  return {
    dialogDataLevel: isNaN(dialogDataLevel) ? 0 : dialogDataLevel,
    listItemCount: isNaN(listItemCount) ? 0 : listItemCount
  };
});
