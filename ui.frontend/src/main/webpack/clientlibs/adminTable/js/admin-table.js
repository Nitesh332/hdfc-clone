document.addEventListener("DOMContentLoaded", function () {
    var dataTable;
    var divDataAdminPath = $('div[data-admin-path]');
    var errorMsg = "", dataTableConfig = "";

    var adminFilterForm = document.getElementById("admin-filter-form")
    var formNameVal = adminFilterForm.querySelector('[name=form_name]').value;
    var requiredVal = adminFilterForm.querySelector('[name=required]').value;
    var limitVal = adminFilterForm.querySelector('[name=limit]').value;
    var startVal = adminFilterForm.querySelector('[name=start]').value;
    divDataAdminPath = $('div[data-admin-path]');
    errorMsg = $(divDataAdminPath).attr('data-error-msg');
    dataTableConfig = $(divDataAdminPath).attr('data-table-config');
    dataTableConfig = JSON.parse(dataTableConfig);
    var req = {
        "requestJson": {
            "form_name": formNameVal,
            "required": requiredVal,
            "limit": limitVal,
            "start": startVal
            // "data": {}
        }
    }
    function onloadFormData() {
        delete req.requestJson.data;
        apiFormData(req, function (status, resp) {
            console.log(status, resp);
            renderFormData(resp.responseJson);
        });
    }
    document.getElementById("reset-btn").addEventListener("click", function (e) {
        onloadFormData()
        resetFormData(adminFilterForm);
    })
    adminFilterForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var data = {};
        adminFilterForm.querySelectorAll("select").forEach(function (eachInput) {

            var val = $(eachInput).val().join ? $(eachInput).val().join(",") : $(eachInput).val();
            if (val && val.toUpperCase() != 'NA') {
                data[eachInput.name] = val;
            }
        })
        if (Object.keys(data).length) {
            req.requestJson.data = data;
        } else {
            alert(errorMsg)
            return;
            // delete req.requestJson.data;
        }
        apiFormData(req, function (status, resp) {
            console.log(status, resp);
            renderFormData(resp.responseJson);
        }, true)
    })
    onloadFormData();
    function renderFormData(tabledata) {
        try {
            dataTable.destroy && dataTable.destroy();
        } catch (error) {
            console.warn(error);
        }
        var trs = '';
        tabledata.forEach(function (eachData, index) {
            var iseven = index / 2 == 0;
            var className = iseven ? 'odd' : 'even';
            var path = $(divDataAdminPath).attr('data-admin-path');
            var count = index + 1;
            var ths = $("#simpletable").find("th")
            var tds = '';
            $(ths).each(function (i, el) {
                var key = $(el).attr("data-atab-name");
                var isLink = $(el).attr("data-atab-isLink");
                var linkText = $(el).attr("data-atab-linkText");
                var hideCls = $(el).attr("data-atab-hide") || "";
                var isDate = $(el).attr("data-atab-is-date");
                if (hideCls && isLink) {
                    tds += '<td class="' + hideCls + '">' + path + eachData[key] + '</td>';
                } else if (isDate) {
                    var date = formattedDate(new Date(eachData[key]));
                    tds += '<td class="' + hideCls + '">' + date + '</td>';
                } else if (isLink) {
                    tds += '<td class="' + hideCls + '"><a target="blank" href="' + path + eachData[key] + '">' + linkText + '</a></td>';
                } else {
                    if (key == "index") {
                        tds += '<td class="' + hideCls + '">' + count + '</td>';
                    } else {
                        tds += '<td class="' + hideCls + '">' + eachData[key] + '</td>';
                    }
                }

            })
            trs += '<tr role="row" class="' + className + '">' + tds + '</tr>'
        })
        document.getElementById("admin-table-body").innerHTML = trs;
        // dataTable = new DataTable('#simpletable');
        dataTable = $('#simpletable').DataTable(dataTableConfig);
        // [
        //     'copy', 'csv', 'excel', 'print'
        // ]

    }


    function resetFormData(form) {
        location.reload()
    }

    function apiFormData(req, callback, isloader) {
        var adminFilterForm = document.getElementById("admin-filter-form")
        var submit = adminFilterForm.querySelector('[type=SUBMIT]');
        if (isloader) {
            submit.style.opacity = 0.3;
            submit.disabled = true;
        }

        apiUtility.adminPortalFn(req).then(function (data) {
            if (typeof data == "string") {
                data = JSON.parse(data);
            }
            submit.style.opacity = 1.0;
            submit.disabled = false;
            callback(true, data)
        }).catch(function (error) {
            submit.style.opacity = 1.0;
            submit.disabled = false;
            console.warn(error);
            callback(false, error)
        })
    }

    function formattedDate(d) {
        var month = String(d.getMonth() + 1);
        var day = String(d.getDate());
        var year = String(d.getFullYear());

        if (month.length < 2) month = '0' + month;
        if (day.length < 2) day = '0' + day;

        return day + '/' + month + '/' + year;
    }

})