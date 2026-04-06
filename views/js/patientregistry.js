if (!$.fn.DataTable.isDataTable('.patientListTable')) {
    var pt = $('.patientListTable').DataTable({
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

$(function () {
    var birthdate = $('#birthdate');

    birthdate.attr('placeholder', '  /  /  ');
    birthdate.flatpickr({
        monthSelectorType: 'static',
        dateFormat: 'm/d/Y',
        static: true
    });

    newPatient();

    $("#btn-new").click(function () {
        Swal.fire({
            title: 'Enlist new Patient?',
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
                newPatient();
            }
        });
    });

    $("#btn-save").click(function () {
        let requiredFields = [
            { id: "#firstname", label: "First Name" },
            { id: "#lastname", label: "Last Name" },
            { id: "#mi", label: "Middle Initial" }
        ];

        let emptyFields = [];

        requiredFields.forEach(function (field) {
            let value = $(field.id).val();

            if (!value || value.trim() === '') {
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
                confirmButtonText: 'OK',
                customClass: {
                    confirmButton: 'btn btn-primary'
                },
                buttonsStyling: false
            });
            return;
        }

        Swal.fire({
            title: 'Save new patient?',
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
                savePatient();
            }
        });
    });

    function newPatient() {
        $("#trans_type").val("New");
        $("#patientid").val("");
        $("#firstname").val('');
        $("#lastname").val('');
        $("#mi").val('');
        $("#extension").val('');
        $("#birthdate").val('');
        $("#gender").val('').trigger('change');
        $("#nationality").val('').trigger('change');
        $("#email").val('');
        $("#mobile").val('');
        $("#alternate").val('');
        $("#address").val('');
        $("#firstname").focus();
    }

    function savePatient() {
        let trans_type = $("#trans_type").val();
        let encodedby = $("#encodedby").val();

        let firstname = $("#firstname").val().trim();
        let lastname = $("#lastname").val().trim();
        let mi = $("#mi").val().trim();
        let extension = $("#extension").val().trim();
        let birthdate = $("#birthdate").val().trim();
        let gender = $("#gender").val();
        let nationality = $("#nationality").val();
        let email = $("#email").val().trim();
        let patientid = $("#patientid").val();
        let mobile = $("#mobile").val().trim();
        let alternate = $("#alternate").val().trim();
        let address = $("#address").val().trim();

        let formattedBirthdate = '';
        if (birthdate !== "") {
            if (birthdate.indexOf('/') !== -1) {
                let parts = birthdate.split("/");
                if (parts.length === 3) {
                    formattedBirthdate = parts[2] + "-" + parts[0].padStart(2, '0') + "-" + parts[1].padStart(2, '0');
                }
            } else if (birthdate.indexOf('-') !== -1) {
                let parts = birthdate.split("-");
                if (parts.length === 3) {
                    formattedBirthdate = parts[0] + "-" + parts[1].padStart(2, '0') + "-" + parts[2].padStart(2, '0');
                }
            }

            if (formattedBirthdate === '') {
                Swal.fire({
                    title: 'Invalid birthdate format',
                    text: 'Please use a valid birthdate format.',
                    icon: 'warning',
                    confirmButtonText: 'OK',
                    customClass: {
                        confirmButton: 'btn btn-primary'
                    },
                    buttonsStyling: false
                });
                return;
            }
        }

        birthdate = formattedBirthdate;

        let patient = new FormData();
        patient.append("trans_type", trans_type);
        patient.append("encodedby", encodedby);
        patient.append("firstname", firstname);
        patient.append("lastname", lastname);
        patient.append("mi", mi);
        patient.append("extension", extension);
        patient.append("nationality", nationality);
        patient.append("gender", gender);
        patient.append("birthdate", birthdate);
        patient.append("patientid", patientid);
        patient.append("mobile", mobile);
        patient.append("alternate", alternate);
        patient.append("email", email);
        patient.append("address", address);

        $.ajax({
            url: "ajax/patient_save_record.ajax.php",
            method: "POST",
            data: patient,
            cache: false,
            contentType: false,
            processData: false,
            dataType: "text",
            success: function (answer) {
                answer = answer.trim();

                if (answer === "existing") {
                    Swal.fire({
                        title: 'Patient already exists!',
                        icon: 'warning',
                        confirmButtonText: 'Got it',
                        customClass: {
                            confirmButton: 'btn btn-warning waves-effect waves-light'
                        },
                        buttonsStyling: false
                    });
                } else if (answer === "error") {
                    Swal.fire({
                        title: 'Oops. Something went wrong!',
                        icon: 'error',
                        confirmButtonText: 'Got it',
                        customClass: {
                            confirmButton: 'btn btn-danger waves-effect waves-light'
                        },
                        buttonsStyling: false
                    });
                } else {
                    let finalPatientID = answer === "updated" ? patientid : answer;
                    $("#patientid").val(finalPatientID);
                    $("#trans_type").val("Edit");

                    Swal.fire({
                        title: answer === "updated" ? 'Patient details successfully updated!' : 'Patient details successfully saved!',
                        text: answer === "updated" ? '' : 'Patient ID: ' + answer,
                        icon: 'success',
                        confirmButtonText: 'Got it',
                        customClass: {
                            confirmButton: 'btn btn-success waves-effect waves-light'
                        },
                        buttonsStyling: false
                    });
                }
            },
            error: function () {
                Swal.fire({
                    title: 'Oops. Something went wrong!',
                    icon: 'error',
                    confirmButtonText: 'Got it',
                    customClass: {
                        confirmButton: 'btn btn-danger waves-effect waves-light'
                    },
                    buttonsStyling: false
                });
            }
        });
    }

    function loadPatientList() {
        $.ajax({
            url: "ajax/patient_list.ajax.php",
            method: "POST",
            dataType: "json",
            success: function (answer) {
                if (!$.fn.DataTable.isDataTable('.patientListTable')) {
                    $('.patientListTable').DataTable({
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

                var table = $('.patientListTable').DataTable();
                table.clear();
                answer.forEach(function (patient) {
                    table.row.add([patient.patientid, patient.lastname, patient.firstname, patient.mi, patient.gender]);
                });
                table.draw();
            },
            error: function () {
                console.error('Could not load patient list');
            }
        });
    }

    function loadPatientRecord(patientid) {
        let data = new FormData();
        data.append("patientid", patientid);

        $.ajax({
            url: "ajax/patient_search_record.ajax.php",
            method: "POST",
            data: data,
            cache: false,
            contentType: false,
            processData: false,
            dataType: "json",
            success: function (answer) {
                if (!answer || !answer.patientid) {
                    Swal.fire({
                        title: 'Record not found',
                        icon: 'warning',
                        confirmButtonText: 'OK',
                        customClass: {
                            confirmButton: 'btn btn-primary'
                        },
                        buttonsStyling: false
                    });
                    return;
                }

                $("#firstname").val(answer.firstname);
                $("#lastname").val(answer.lastname);
                $("#mi").val(answer.mi);
                $("#extension").val(answer.extension);
                var birthdate = answer.birthdate;
                if (birthdate) {
                    var parts = birthdate.split('-');
                    var formattedDate = parts[1] + '/' + parts[2] + '/' + parts[0];
                    $("#birthdate").val(formattedDate);
                } else {
                    $("#birthdate").val('');
                }
                $("#gender").val(answer.gender).trigger('change');
                $("#nationality").val(answer.nationality).trigger('change');
                $("#email").val(answer.email);
                $("#mobile").val(answer.mobile);
                $("#alternate").val(answer.alternate);
                $("#address").val(answer.address);
                $("#patientid").val(answer.patientid);
                $("#trans_type").val("Edit");
            },
            error: function () {
                Swal.fire({
                    title: 'Unable to load patient details',
                    icon: 'error',
                    confirmButtonText: 'OK',
                    customClass: {
                        confirmButton: 'btn btn-primary'
                    },
                    buttonsStyling: false
                });
            }
        });
    }

    $("#modal-search-patient").on('shown.bs.modal', function () {
        loadPatientList();
    });

    $('.patientListTable tbody').on('dblclick', 'tr', function () {
        var data = $('.patientListTable').DataTable().row(this).data();
        var patientid = data[0];
        alert('patientid: ' + patientid);
        if (!data) {
            return;
        }

        var patientid = data[0];
        $("#modal-search-patient").modal('hide');
        loadPatientRecord(patientid);
    });
});