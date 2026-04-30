<div class="container-xxl flex-grow-1 container-p-y">
  <div class="row justify-content-center">
    <div class="col-10">
      <div class="card">

        <!-- HEADER -->
        <div class="card-header sticky-element bg-label-secondary d-flex justify-content-sm-between align-items-sm-center flex-column flex-sm-row">
          <h5 class="card-title mb-sm-0 me-2">LABORATORY ASSAY</h5>

          <input type="hidden" id="encodedby" value="<?php echo $_SESSION["empid"] ?? ''; ?>">
          <input type="hidden" id="trans_type" value="New">
          <input type="hidden" id="assay_id">
        </div>

        <!-- BODY -->
        <div class="card-body pt-4">
          <div class="row g-3">

            <!-- CODE -->
            <div class="col-md-2">
              <label class="form-label">Code</label>
              <input type="text" id="code" class="form-control" readonly>
            </div>

            <!-- ABBR -->
            <div class="col-md-2">
              <label class="form-label">Abbreviation</label>
              <input type="text" id="abbr" class="form-control">
            </div>

            <!-- DESCRIPTION -->
            <div class="col-md-8">
              <label class="form-label">Description</label>
              <input type="text" id="description" class="form-control">
            </div>

            <!-- CATEGORY -->
            <div class="col-md-4">
              <label class="form-label">Category</label>
              <select id="category" class="select2 form-select">
                <option value="">Select value</option>
                <option value="Clinical Chemistry">Clinical Chemistry</option>
                <option value="Endocrinology">Endocrinology</option>
                <option value="Hematology">Hematology</option>
                <option value="Microbiology">Microbiology</option>
                <option value="Microscopy">Microscopy</option>
                <option value="Serology">Serology</option>
              </select>
            </div>

            <!-- TYPE -->
            <div class="col-md-2">
              <label class="form-label">Type</label>
              <select id="atype" class="select2 form-select">
                <option value="">Select value</option>
                <option value="Culture">Culture</option>
                <option value="Panel">Panel</option>
                <option value="Single">Single</option>
                <option value="Staining">Staining</option>
              </select>
            </div>

            <!-- RESULT -->
            <div class="col-md-2">
              <label class="form-label">Result</label>
              <select id="result" class="select2 form-select">
                <option value="">Select value</option>
                <option value="Graded">Graded</option>
                <option value="Numeric">Numeric</option>
                <option value="Panel">Panel</option>
                <option value="Text">Text</option>
              </select>
            </div>

            <!-- SPECIMEN -->
            <div class="col-md-4">
              <label class="form-label">Specimen</label>
              <select id="specimen" class="select2 form-select">
                <option value="">Select value</option>
                <option value="Blood">Blood</option>
                <option value="Sputum">Sputum</option>
                <option value="Sputum/Wound">Sputum/Wound</option>
                <option value="Stool">Stool</option>
                <option value="Urine">Urine</option>
                <option value="Various">Various</option>
              </select>
            </div>

            <!-- UNIT -->
            <div class="col-md-2">
              <label class="form-label">Unit</label>
              <input type="text" id="unit" class="form-control">
            </div>

            <!-- PRICE -->
            <div class="col-md-2">
              <label class="form-label">Price</label>
              <input type="number" id="price" class="form-control" value="0">
            </div>

            <!-- REMARKS -->
            <div class="col-md-8">
              <label class="form-label">Remarks</label>
              <input type="text" id="remarks" class="form-control">
            </div>

          </div>

          <!-- BUTTONS -->
          <div class="demo-inline-spacing mt-4">
            <button type="button" class="btn btn-outline-primary" id="btn-new">
              <i class="ti tabler-file me-1"></i> New
            </button>

            <button type="button" class="btn btn-outline-success" id="btn-save">
              <i class="ti tabler-device-floppy me-1"></i> Save
            </button>

            <button type="button" class="btn btn-outline-info" id="btn-search"
              data-bs-toggle="modal" data-bs-target="#modal-search-assay">
              <i class="ti tabler-search me-1"></i> Search
            </button>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>

<!-- SEARCH MODAL -->
<div class="modal fade" id="modal-search-assay" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-xl modal-dialog-centered" role="document">
    <div class="modal-content">

      <div class="modal-header">
        <h5 class="modal-title">LABORATORY ASSAYS</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>

      <div class="modal-body">
        <table class="table table-bordered table-hover assayListTable">
          <thead>
            <tr>
              <th style="display:none;">ID</th>
              <th>Description</th>
              <th>Code</th>
              <th>Category</th>
              <th>Specimen</th>
              <th>Price</th>
              <th>Act</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
        <!-- DataTable pagination and filter render here via dom option in JS -->
      </div>

    </div>
  </div>
</div>