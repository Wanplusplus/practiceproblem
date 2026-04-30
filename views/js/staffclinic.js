console.log('staffclinic.js loaded');

/**
 * DataTables Initialization
 */
if (!$.fn.DataTable.isDataTable('.staffListTable')) {
    var sl = $('.staffListTable').DataTable({
        deferRender: true,
        processing: true,
        autoWidth: true,
        scrollY: 360,
        pageLength: 25,
        lengthMenu: [[25, 50], [25, 50]],
        dom: '<"datatable-header"> <"datatable-scroll"t><"datatable-footer"<"footer-left"f><"footer-right"p>>',
        language: {
            loadingRecords: 'Please wait - loading...',
            processing: '<i class="fa fa-spinner fa-spin fa-2x fa-fw"></i>',
            search: '<span>Filter:</span> _INPUT_',
            searchPlaceholder: 'Type to filter...',
            lengthMenu: '<span>Show:</span> _MENU_',
            paginate: { 
                'first': 'First', 
                'last': 'Last', 
                'next': $('html').attr('dir') == 'rtl' ? '&larr;' : '&rarr;', 
                'previous': $('html').attr('dir') == 'rtl' ? '&rarr;' : '&larr;' 
            }
        }
    });
}

/**
 * Load Staff List into Modal
 */
$('#modal-search-staff').on('shown.bs.modal', function() {
    $.ajax({
        url: "ajax/staff_list.ajax.php",
        method: "POST",
        dataType: "json",
        success: function(answer) {
            sl.clear();
            for(var i=0; i<answer.length; i++) {
                let si = answer[i];
                sl.row.add([si.empid, si.lastname, si.firstname, si.mi, si.designation]);
            }
            sl.draw();
        }
    });
});

/**
 * Select Staff from Table (Double Click)
 */
$('.staffListTable tbody').on('dblclick', 'tr', function() {
    var data = sl.row(this).data();
    var empid = data[0];
    alert("Emp id: " + empid);
    $("#modal-search-staff").modal("hide");
    
    // IMPORTANT: Set to Update mode
    $("#trans_type").val("Update");

    var formData = new FormData();
    formData.append("empid", empid);
    
    $.ajax({
        url: "ajax/staffclinic_search_record.ajax.php",
        method: "POST",
        data: formData,
        cache: false,
        contentType: false,
        processData: false,
        dataType: "json",
        success: function(answer) {
            $("#firstname").val(answer["firstname"]);
            $("#lastname").val(answer["lastname"]);
            $("#mi").val(answer["mi"]);
            $("#extension").val(answer["extension"]);
            $("#designation").val(answer["designation"]).trigger('change');
            $("#prc").val(answer["prc"]);
            $("#empid").val(answer["empid"]);
            $("#mobile").val(answer["mobile"]);
            $("#alternate").val(answer["alternate"]);
            $("#address").val(answer["address"]);
          
            if(answer["datehired"]) {
                var parts = answer["datehired"].split('-');
                var formattedDate = parts[1] + '/' + parts[2] + '/' + parts[0];
                $('#datehired').val(formattedDate);
            }
        }
    });
});

/**
 * Document Ready Functions
 */
$(function () {
    // Initialize Date Picker
    var datehired = $('#datehired');
    datehired.attr('placeholder', '  /  /  ');
    datehired.flatpickr({
        monthSelectorType: 'static',
        dateFormat: 'm/d/Y',
        static: true
    });

    // Set initial state
    newStaff();

    /**
     * "New" Button Logic
     */
    $("#btn-new").click(function() {
        Swal.fire({
            title: 'Enlist new staff?',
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
                // To prevent full refresh, we reset the form locally
                newStaff();
                // If you prefer a full page reload, use: window.location = 'staffclinic';
            }
        });
    });   

    /**
     * "Save" Button Logic with Dynamic Prompt
     */
    $("#btn-save").click(function () {
        let requiredFields = [
            { id: "#firstname", label: "First Name" },
            { id: "#lastname", label: "Last Name" },
            { id: "#mi", label: "Middle Initial" },
            { id: "#prc", label: "PRC" },
            { id: "#designation", label: "Designation" }
        ];

        let emptyFields = [];
        requiredFields.forEach(function (field) {
            let value = $(field.id).val();
            if (!value || value.trim() === '') {
                emptyFields.push(field.label);
            }
        });

        // Validation Check
        if (emptyFields.length > 0) {
            Swal.fire({
                title: 'Required Fields Missing',
                icon: 'warning',
                html: '<div style="text-align:left;margin-left:20px;">' +
                      '<p>The following fields are required:</p>' +
                      '<ul>' +
                      emptyFields.map(f => `<li>${f}</li>`).join('') +
                      '</ul></div>',
                confirmButtonText: 'OK',
                customClass: { confirmButton: 'btn btn-primary' },
                buttonsStyling: false
            });
            return;
        }

        /**
         * DYNAMIC PROMPT SELECTION
         */
        let transType = $("#trans_type").val(); 
        let promptTitle = (transType === "Update") ? "Edit existing staff?" : "Save new staff?";

        Swal.fire({
            title: promptTitle,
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
                saveStaff();
            }
        });
    });

    /**
     * Form Reset Function
     */
    function newStaff() {
        $("#trans_type").val('New');
        $("#firstname").val('');
        $("#lastname").val('');
        $("#mi").val('');
        $("#extension").val('');
        $("#designation").val('').trigger('change');
        $("#estatus").val('').trigger('change');
        $("#empid").val('');
        $("#prc").val('');
        $("#mobile").val('');
        $("#alternate").val('');
        $("#datehired").val('');
        $("#address").val(''); 
        $("#firstname").focus();
    }

    /**
     * AJAX Save / Update Execution
     */
    function saveStaff() {
        let trans_type = $("#trans_type").val();
        let encodedby = $("#encodedby").val();

        // Date Conversion for DB (m/d/Y -> Y-m-d)
        let raw_datehired = $("#datehired").val();
        let datehired = '';
        if (raw_datehired !== "") {
            let parts = raw_datehired.split("/");
            datehired = parts[2] + "-" + parts[0] + "-" + parts[1];
        }

        let staffclinic = new FormData();
        staffclinic.append("trans_type", trans_type);
        staffclinic.append("encodedby", encodedby);
        staffclinic.append("firstname", $("#firstname").val());
        staffclinic.append("lastname", $("#lastname").val());
        staffclinic.append("mi", $("#mi").val());
        staffclinic.append("extension", $("#extension").val());
        staffclinic.append("designation", $("#designation").val());
        staffclinic.append("estatus", $("#estatus").val());
        staffclinic.append("prc", $("#prc").val());
        staffclinic.append("empid", $("#empid").val());
        staffclinic.append("mobile", $("#mobile").val());
        staffclinic.append("alternate", $("#alternate").val());
        staffclinic.append("datehired", datehired);
        staffclinic.append("address", $("#address").val());

        $.ajax({
            url: "ajax/staffclinic_save_record.ajax.php",
            method: "POST",
            data: staffclinic,
            cache: false,
            contentType: false,
            processData: false,
            dataType: "text",
            success: function(answer) {
                let empid = answer.trim();

                if (empid === 'existing' || empid === 'error' || !empid) {
                    Swal.fire({
                        title: 'Save failed',
                        text: (empid === 'existing') ? 'Staff ID already exists.' : 'Unable to save record.',
                        icon: 'error',
                        confirmButtonText: 'OK',
                        customClass: { confirmButton: 'btn btn-danger' },
                        buttonsStyling: false
                    });
                    return;
                }

                // Final dynamic success message
                let successMsg = (trans_type === "Update") ? 'Staff details updated!' : 'Staff details successfully saved!';

                Swal.fire({
                    title: successMsg,
                    icon: 'success',
                    confirmButtonText: 'Got it',
                    customClass: { confirmButton: 'btn btn-success' },
                    buttonsStyling: false
                }).then(function (result) {
                    window.location = 'staffclinic';
                });
            },
            error: function (xhr, status, error) {
                Swal.fire({
                    title: 'Oops. Something went wrong!',
                    text: error,
                    icon: 'error',
                    confirmButtonText: 'Got it',
                    customClass: { confirmButton: 'btn btn-danger' },
                    buttonsStyling: false
                });
            }
        });
    }
});
