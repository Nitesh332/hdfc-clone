use(function () {
  let dialogDataLevel = parseInt(this.dialog);
  let listItemCount = parseInt(this.level);

  return {
    dialogDataLevel: isNaN(dialogDataLevel) ? 0 : dialogDataLevel,
    listItemCount: isNaN(listItemCount) ? 0 : listItemCount
  };
});
