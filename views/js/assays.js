let assayTable;

$(function () {

    $('#category, #atype, #result, #specimen').select2({
        placeholder: 'Select value',
        allowClear: true,
        width: '100%'
    });

    initAssayTable();
    newAssay();

    $("#btn-new").click(function () {
        Swal.fire({
            title: 'Enlist new laboratory assay?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes',
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-label-secondary'
            },
            buttonsStyling: false
        }).then(function (result) {
            if (result.isConfirmed) {
                newAssay();
            }
        });
    });

 $("#btn-save").click(function () {

    let transType = $("#trans_type").val();

    // ✅ FIX: Skip validation when editing
    if (transType === "Edit") {
        Swal.fire({
            title: "Edit existing assay?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes"
        }).then(function (result) {
            if (result.isConfirmed) {
                saveAssay();
            }
        });
        return; // 🚨 IMPORTANT: stop validation
    }

    // ✅ ONLY validate when NEW
    let requiredFields = [
        { id: "#abbr",        label: "Abbreviation" },
        { id: "#description", label: "Description"  },
        { id: "#category",    label: "Category"     },
        { id: "#atype",       label: "Type"         },
        { id: "#result",      label: "Result"       },
        { id: "#specimen",    label: "Specimen"     },
        { id: "#price",       label: "Price"        },
        { id: "#unit",        label: "Unit"         },
    ];

    let emptyFields = [];

requiredFields.forEach(function (field) {
    let value = $(field.id).val();

    // default empty check
    let isInvalid =
        value === null ||
        value === undefined ||
        value.toString().trim() === '';

    // 🔥 special rule for PRICE
    if (field.id === "#price") {
        isInvalid = (value === null || value === undefined || value === "" || Number(value) < 1);
    }

    if (isInvalid) {
        emptyFields.push(field.label);
    }
});

    if (emptyFields.length > 0) {
        Swal.fire({
            title: 'Required Fields Missing',
            icon: 'warning',
            html:
                '<div style="text-align:left;margin-left:20px;">' +
                '<p>The following fields are required:</p>' +
                '<ul>' +
                emptyFields.map(f => `<li>${f}</li>`).join('') +
                '</ul></div>',
            confirmButtonText: 'OK'
        });
        return;
    }

    // ✅ Save for NEW
    Swal.fire({
        title: "Save new assay?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes"
    }).then(function (result) {
        if (result.isConfirmed) {
            saveAssay();
        }
    });

});

    // ─── DataTable init ────────────────────────────────────────────────────────
    function initAssayTable() {
        if ($.fn.DataTable.isDataTable('.assayListTable')) {
            assayTable = $('.assayListTable').DataTable();
            return;
        }

        assayTable = $('.assayListTable').DataTable({
            deferRender:    true,
            processing:     true,
            autoWidth:      false,
            destroy:        true,
            scrollY:        "340px",
            scrollCollapse: true,
            paging:         true,
            pageLength:     10,
            lengthChange:   false,
            info:           false,
            searching:      true,
            ordering:       false,

            // Renders: table → footer row with [pagination | filter]
            dom: 't<"d-flex justify-content-between align-items-center mt-3"<"dt-pagination"p><"dt-filter"f>>',

            language: {
                search:            'Filter:',
                searchPlaceholder: 'Type to filter...',
                paginate: {
                    first:    'First',
                    last:     'Last',
                    next:     '&rarr;',
                    previous: '&larr;'
                },
                emptyTable: 'No assay records found'
            },

            columnDefs: [
                { targets: 0, visible: false },
                { targets: 6, width: '10%', className: 'text-center', orderable: false, searchable: false }
            ]
        });
    }

    // ─── Helpers ───────────────────────────────────────────────────────────────
function newAssay() {
    $("#trans_type").val("New");
    $("#assay_id").val("");

    // CLEAR FIRST (IMPORTANT)
    $("#code").val("");

    // THEN LOCK
    $("#code")
        .prop("readonly", true)
        .css({
            "background-color": "#615d67b0",
            "cursor": "not-allowed"
        });

    $("#abbr").val("");
    $("#description").val("");
    $("#category").val("").trigger("change");
    $("#atype").val("").trigger("change");
    $("#result").val("").trigger("change");
    $("#specimen").val("").trigger("change");
    $("#unit").val("");
    $("#price").val("0");
    $("#remarks").val("");

    $("#code").focus();
}

    function saveAssay() {
        let assay = new FormData();
        assay.append("trans_type",  $("#trans_type").val());
        assay.append("id",          $("#assay_id").val());
        assay.append("code",        $("#code").val().trim());
        assay.append("abbr",        $("#abbr").val().trim());
        assay.append("description", $("#description").val().trim());
        assay.append("category",    $("#category").val());
        assay.append("atype",       $("#atype").val());
        assay.append("result",      $("#result").val());
        assay.append("specimen",    $("#specimen").val());
        assay.append("unit",        $("#unit").val().trim());
        assay.append("price",       $("#price").val().trim());
        assay.append("remarks",     $("#remarks").val().trim());

        $.ajax({
            url:         "ajax/assays_save_record.ajax.php",
            method:      "POST",
            data:        assay,
            cache:       false,
            contentType: false,
            processData: false,
            dataType:    "json",
            success: function (answer) {
                console.log("SAVE RESPONSE:", answer);

                if (answer.status === "required") {
                    Swal.fire({
                        title: 'Please fill in all required fields.',
                        icon: 'warning',
                        confirmButtonText: 'OK',
                        customClass: { confirmButton: 'btn btn-primary' },
                        buttonsStyling: false
                    });

                } else if (answer.status === "duplicate") {
                    Swal.fire({
                        title: 'Duplicate Code',
                        text:  answer.message,
                        icon:  'warning',
                        confirmButtonText: 'OK',
                        customClass: { confirmButton: 'btn btn-warning' },
                        buttonsStyling: false
                    });

                } else if (answer.status === "error") {
                    Swal.fire({
                        title: 'Save failed',
                        text:  answer.message,
                        icon:  'error',
                        confirmButtonText: 'Got it',
                        customClass: { confirmButton: 'btn btn-danger waves-effect waves-light' },
                        buttonsStyling: false
                    });

                } else if (answer.status === "saved") {
                    $("#code").val(answer.code);
                    Swal.fire({
                        title: 'Assay details successfully saved!',
                        icon:  'success',
                        confirmButtonText: 'Got it'
                    }).then(() => {
                        newAssay();
                        loadAssayList();
                    });

                } else if (answer.status === "updated") {
                    $("#trans_type").val("Edit");
                    $("#code").val(answer.code);
                    Swal.fire({
                        title: 'Assay details successfully updated!',
                        icon:  'success',
                        confirmButtonText: 'Got it',
                        customClass: { confirmButton: 'btn btn-success waves-effect waves-light' },
                        buttonsStyling: false
                    });
                    loadAssayList();
                }
            },
            error: function (xhr) {
                console.log(xhr.responseText);
                Swal.fire({
                    title: 'Oops. Something went wrong!',
                    text:  xhr.responseText,
                    icon:  'error',
                    confirmButtonText: 'Got it',
                    customClass: { confirmButton: 'btn btn-danger waves-effect waves-light' },
                    buttonsStyling: false
                });
            }
        });
    }

function loadAssayList() {
    $.ajax({
        url: "ajax/assays_list.ajax.php",
        method: "POST",
        cache: false,
        dataType: "json",
        success: function (answer) {
            assayTable.clear();

            answer.forEach(function (assay) {
                assayTable.row.add([
                    assay.id,
                    assay.description,
                    assay.code,
                    assay.category,
                    assay.specimen,
                    assay.price,
                    '<button type="button" class="btn btn-sm btn-outline-info rounded-circle btn-edit" ' +
                    'data-id="' + assay.id + '" title="Edit">' +
                    '<i class="ti tabler-edit"></i></button>'
                ]);
            });

            assayTable.draw();
        }
    });
}

/* ✅ CLICK ROW → SHOW DESCRIPTION */
$('.assayListTable tbody').on('click', 'tr', function () {
    let data = assayTable.row(this).data();
    if (!data) return;

    let description = data[1]; // description column

    alert(description);
});

    function loadAssayRecord(id) {
        let data = new FormData();
        data.append("id", id);

        $.ajax({
            url:         "ajax/assays_search_record.ajax.php",
            method:      "POST",
            data:        data,
            cache:       false,
            contentType: false,
            processData: false,
            dataType:    "json",
            success: function (answer) {
                if (!answer || !answer.id) {
                    Swal.fire({
                        title: 'Record not found',
                        icon:  'warning',
                        confirmButtonText: 'OK',
                        customClass: { confirmButton: 'btn btn-primary' },
                        buttonsStyling: false
                    });
                    return;
                }

                $("#assay_id").val(answer.id);
                $("#code").prop("readonly", true);
                $("#abbr").val(answer.abbr);
                $("#description").val(answer.description);
                $("#category").val(answer.category).trigger("change");
                $("#atype").val(answer.atype).trigger("change");
                $("#result").val(answer.result).trigger("change");
                $("#specimen").val(answer.specimen).trigger("change");
                $("#unit").val(answer.unit);
                $("#price").val(answer.price);
                $("#remarks").val(answer.remarks);
                $("#trans_type").val("Edit");

                $("#modal-search-assay").modal('hide');
            }
        });
    }

    // ─── Modal & table events ──────────────────────────────────────────────────
    $("#modal-search-assay").on('shown.bs.modal', function () {
        loadAssayList();
    });

    $('.assayListTable tbody').on('dblclick', 'tr', function () {
        let data = assayTable.row(this).data();
        if (!data) return;
        loadAssayRecord(data[0]);
    });

    $(document).on("click", ".btn-edit", function () {
        loadAssayRecord($(this).attr("data-id"));
    });

});