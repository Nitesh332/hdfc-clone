(function ($) {
  "use strict";

  var _ = window._,
    Class = window.Class,
    CUI = window.CUI,
    ARIA_LABEL_FIELD = "aria-label",
    ROLE_FIELD = "role",
    RTE_LINK_DIALOG = "rtelinkdialog";

  if (CUI.rte.ui.cui.CuiDialogHelper.eaemExtended) {
    return;
  }

  var EAEMLinkBaseDialog = new Class({
    extend: CUI.rte.ui.cui.CQLinkBaseDialog,

    toString: "EAEMLinkBaseDialog",

    initialize: function (config) {
      this.superClass.initialize.call(this, config);

      this.$rteDialog = this.$container.find("[data-rte-dialog=link]");

      // Create and append a text input field for the 'aria-label' attribute
      var ariaLabelInputHtml = '<div class="rte-dialog-columnContainer">' +
        '<div class="rte-dialog-column">' +
        '<input type="text" class="coral3-Textfield" data-type="aria-label" placeholder="Enter \'aria-label\' attribute" />' +
        '</div></div>';

      this.$rteDialog.find(".rte-dialog-columnContainer:last").before(ariaLabelInputHtml);

      var roleInputHtml = '<div class="rte-dialog-columnContainer">' +
        '<div class="rte-dialog-column">' +
        '<input type="text" class="coral3-Textfield" data-type="role" placeholder="Enter \'role\' attribute" />' +
        '</div></div>';

      this.$rteDialog.find(".rte-dialog-columnContainer:last").before(roleInputHtml);
    },

    dlgToModel: function () {
      this.superClass.dlgToModel.call(this);

      var ariaLabelField = this.getFieldByType(ARIA_LABEL_FIELD);

      if (_.isEmpty(ariaLabelField)) {
        return;
      }

      var ariaLabelVal = ariaLabelField.val();

      if (_.isEmpty(ariaLabelVal)) {
        return;
      }

      this.objToEdit.attributes["aria-label"] = ariaLabelVal;

      var roleField = this.getFieldByType(ROLE_FIELD);

      if (_.isEmpty(roleField)) {
        return;
      }

      var roleVal = roleField.val();

      if (_.isEmpty(roleVal)) {
        return;
      }

      this.objToEdit.attributes["role"] = roleVal;
    },

    dlgFromModel: function () {
      this.superClass.dlgFromModel.call(this);

      if (_.isEmpty(this.objToEdit.attributes)) {
        return;
      }

      var ariaLabelValue = this.objToEdit.attributes['aria-label'];

      if (_.isEmpty(ariaLabelValue)) {
        return;
      }

      var ariaLabelInput = this.$rteDialog.find("[data-type='aria-label']")[0];
      ariaLabelInput.value = ariaLabelValue;

      var roleValue = this.objToEdit.attributes['role'];

      if (_.isEmpty(roleValue)) {
        return;
      }

      var roleInput = this.$rteDialog.find("[data-type='role']")[0];
      roleInput.value = roleValue;
    }
  });

  CUI.rte.ui.cui.CuiDialogHelper = new Class({
    extend: CUI.rte.ui.cui.CuiDialogHelper,

    toString: "EAEMCuiDialogHelper",

    instantiateDialog: function (dialogConfig) {
      var type = dialogConfig.type;

      if (type !== RTE_LINK_DIALOG) {
        this.superClass.instantiateDialog.call(this, dialogConfig);
        return;
      }

      var $editable = $(this.editorKernel.getEditContext().root),
        $container = CUI.rte.UIUtils.getUIContainer($editable),
        dialog = new EAEMLinkBaseDialog();

      dialog.attach(dialogConfig, $container, this.editorKernel);

      return dialog;
    }
  });

  CUI.rte.ui.cui.CuiDialogHelper.eaemExtended = true;
})(jQuery);

// NOSONAR
