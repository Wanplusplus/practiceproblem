<div class="container-xxl flex-grow-1 container-p-y">
    <div class="row">
        <div class="col-10">
            <div class="card">
                <div class="card-header sticky-element bg-label-secondary d-flex justify-content-sm-between align-items-sm-center flex-column flex-sm-row">
                    <input type="hidden" name="encodedby" id="encodedby" value="<?php echo $_SESSION['empid']; ?>">
                    <input type="hidden" name="trans_type" id="trans_type" value="New">
                    <h5 class="card-title mb-sm-0 me-2">PATIENT REGISTRY</h5>
                    <input type="hidden" id="patientid" name="patientid" value="">
                </div>

                <div class="card-body pt-12">
                    <div class="row">
                        <div class="col-lg-12 mx-auto">

                            <div class="row g-6">
                                <div class="col-md-4">
                                    <label class="form-label" for="firstname">First name</label>
                                    <input type="text" id="firstname" class="form-control"/>
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label" for="lastname">Last name</label>
                                    <input type="text" id="lastname" class="form-control"/>
                                </div>
                                <div class="col-md-1">
                                    <label class="form-label" for="mi">MI</label>
                                    <input type="text" id="mi" class="form-control"/>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label" for="extension">Extension</label>
                                    <input type="text" id="extension" class="form-control"/>
                                </div>
                            </div>

                            <br>

                            <div class="row g-6">
                                <div class="col-md-2">
                                    <label for="birthdate" class="form-label">Date of Birth</label>
                                    <input type="date" id="birthdate" class="form-control">
                                </div>
                                <div class="col-md-1">
                                    <label class="form-label" for="age">Age</label>
                                    <input type="text" id="age" class="form-control" readonly/>
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label" for="gender">Gender</label>
                                    <select id="gender" class="select2 form-select" data-allow-clear="true">
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>
                                <div class="col-md-3">
                                    <label for="nationality" class="form-label">Nationality</label>
                                    <select id="nationality" class="select2 form-select" data-allow-clear="true">
                                        <option value="">Select</option>
                                        <option value="Filipino">Filipino</option>
                                        <option value="American">American</option>
                                        <option value="Spanish">Spanish</option>
                                    </select>
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label" for="email">Email Address</label>
                                    <input type="text" id="email" class="form-control"/>
                                </div>
                            </div>

                            <br>

                            <div class="row g-6">
                                <div class="col-md-5">
                                    <label class="form-label" for="mobile">Mobile Number</label>
                                    <input type="text" id="mobile" class="form-control"/>
                                </div>
                                <div class="col-md-7">
                                    <label class="form-label" for="alternate">Alternate Contact</label>
                                    <input type="text" id="alternate" class="form-control"/>
                                </div>
                            </div>

                            <br>

                            <div class="col-12">
                                <label class="form-label" for="address">Address</label>
                                <textarea name="address" class="form-control" id="address" rows="2"></textarea>
                            </div>
                        </div>

                        <div class="demo-inline-spacing mt-3">
                            <button type="button" class="btn btn-outline-primary" id="btn-new">
                                <span class="icon-xs icon-base ti tabler-file me-2"></span>New
                            </button>
                            <button type="button" class="btn btn-outline-success" id="btn-save">
                                <span class="icon-xs icon-base ti tabler-star me-2"></span>Save
                            </button>
                            <button type="button" class="btn btn-outline-info" id="btn-search"
                                data-bs-toggle="modal"
                                data-bs-target="#modal-search-staff">
                                <span class="icon-xs icon-base ti tabler-search me-2"></span>Search
                            </button>
<div class="modal fade" id="modal-search-staff" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-xl modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalCenterTitle">STAFF LIST</h5>
                <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"></button>
            </div>

            <div class="modal-body">
                <table class="table table-bordered table-hover staffListTable">
                    <thead>
                        <tr>
                            <th>Emp ID</th>
                            <th>Lastname</th>
                            <th>Firstname</th>
                            <th>MI</th>
                            <th>Designation</th>
                        </tr>

                    </thead>
                    <tbody class="table-border-bottom-0">
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
$(document).ready(function() {

    function clearForm() {
        $("#trans_type").val("New");
        $("#patientid").val("");
        $("#firstname").val("");
        $("#lastname").val("");
        $("#mi").val("");
        $("#extension").val("");
        $("#birthdate").val("");
        $("#age").val("");
        $("#gender").val("").trigger("change");
        $("#nationality").val("").trigger("change");
        $("#email").val("");
        $("#mobile").val("");
        $("#alternate").val("");
        $("#address").val("");
    }

    $("#btn-new").click(function() {
        clearForm();
    });

    $("#birthdate").on("change", function() {
        let birthdate = $(this).val();

        if (birthdate) {
            let birth = new Date(birthdate);
            let today = new Date();
            let age = today.getFullYear() - birth.getFullYear();
            let m = today.getMonth() - birth.getMonth();

            if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
                age--;
            }

            $("#age").val(age);
        } else {
            $("#age").val("");
        }
    });

    $("#btn-save").click(function() {

        let trans_type  = $("#trans_type").val();
        let encodedby   = $("#encodedby").val();
        let firstname   = $("#firstname").val().trim();
        let lastname    = $("#lastname").val().trim();
        let mi          = $("#mi").val().trim();
        let extension   = $("#extension").val().trim();
        let nationality = $("#nationality").val();
        let gender      = $("#gender").val();
        let patientid   = $("#patientid").val();
        let mobile      = $("#mobile").val().trim();
        let alternate   = $("#alternate").val().trim();
        let email       = $("#email").val().trim();
        let address     = $("#address").val().trim();
        let birthdate   = $("#birthdate").val();

        if (firstname === "" || lastname === "") {
            alert("First name and Last name are required.");
            return;
        }

        let formData = new FormData();
        formData.append("trans_type", trans_type);
        formData.append("encodedby", encodedby);
        formData.append("firstname", firstname);
        formData.append("lastname", lastname);
        formData.append("mi", mi);
        formData.append("extension", extension);
        formData.append("nationality", nationality);
        formData.append("gender", gender);
        formData.append("patientid", patientid);
        formData.append("mobile", mobile);
        formData.append("alternate", alternate);
        formData.append("email", email);
        formData.append("address", address);
        formData.append("birthdate", birthdate);

        $.ajax({
            url: "ajax/patientregistry.ajax.php",
            method: "POST",
            data: formData,
            contentType: false,
            processData: false,
            success: function(response) {
                response = response.trim();

                if (response === "existing") {
                    alert("Patient already exists.");
                } else if (response === "error") {
                    alert("Something went wrong.");
                } else if (response === "updated") {
                    alert("Patient updated successfully.");
                    $("#patientid").val(patientid);
                    $("#trans_type").val("Edit");
                } else {
                    alert("Patient saved successfully. Patient ID: " + response);
                    $("#patientid").val(response);
                    $("#trans_type").val("Edit");
                }
            },
            error: function() {
                alert("AJAX error.");
            }
        });
    });

});
</script>