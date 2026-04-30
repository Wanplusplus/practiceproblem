$(function () {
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

    function getEmptyFields(requiredFields) {
        let emptyFields = [];
        requiredFields.forEach(function (field) {
            let value = $(field.id).val();
            if (!value || value.trim() === '') {
                emptyFields.push(field.label);
            }
        });
        return emptyFields;
    }

    function showRequiredFieldsWarning(emptyFields) {
        Swal.fire({
            title: 'Temporary user name and password must not be empty!',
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
    }

    function showResultPopup(title, icon) {
        Swal.fire({
            title: title,
            icon: icon,
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'btn btn-primary'
            },
            buttonsStyling: false
        });
    }

    function setResetState(validated) {
        $('#loginUser, #loginPass, #btn-reset').prop('disabled', !validated);
        $('#username-validate, #password-validate, #btn-validate').prop('disabled', validated);
    }

    function getPostData() {
        return {
            encodedby: $("#encodedby").val(),
            trans_type: $("#trans_type").val(),
            currentUsername: $("#username-validate").val(),
            currentPassword: $("#password-validate").val(),
            loginUser: $("#loginUser").val(),
            loginPass: $("#loginPass").val()
        };
    }

    setResetState(false);

    $("#btn-validate").click(function () {
        let requiredFields = [
            { id: "#username-validate", label: "Current Username" },
            { id: "#password-validate", label: "Current Password" }
        ];
        let emptyFields = getEmptyFields(requiredFields);

        if (emptyFields.length > 0) {
            showRequiredFieldsWarning(emptyFields);
            return;
        }

        let data = getPostData();
        data.action = 'validate';

        $.post(window.location.href, data)
            .done(function (response) {
                showResultPopup('Validation successful. You may now reset the account.', 'success');
                setResetState(true);
            })
            .fail(function () {
                showResultPopup('Unable to validate credentials. Please try again.', 'error');
            });
    });

    $("#btn-reset").click(function () {
        let requiredFields = [
            { id: "#loginUser", label: "New Username" },
            { id: "#loginPass", label: "New Password" }
        ];
        let emptyFields = getEmptyFields(requiredFields);
        if (emptyFields.length > 0) {
            showRequiredFieldsWarning(emptyFields);
            return;
        }
        let data = getPostData();
        data.action = 'reset';
        $.post(window.location.href, data)
            .done(function (response) {
                showResultPopup('Account reset successfully.', 'success');
                setResetState(false);
            })
            .fail(function () {
                showResultPopup('Unable to reset account. Please try again.', 'error');
            });
        });
    });

