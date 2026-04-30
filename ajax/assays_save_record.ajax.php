<?php
require_once "../controllers/assays.controller.php";
require_once "../models/assays.model.php";

header('Content-Type: application/json; charset=utf-8');

class AssaysAjax {

    public $trans_type;
    public $id;
    public $code;
    public $abbr;
    public $description;
    public $category;
    public $atype;
    public $result;
    public $specimen;
    public $unit;
    public $price;
    public $remarks;

    public function saveAssay() {

        // 1. CLEAN DATA FIRST (Ensure we don't have "null" strings or empty vars)
        $this->price = ($this->price === "" || $this->price === null) ? 0 : $this->price;
        
        $data = array(
            "id"          => $this->id,
            "code"        => $this->code,
            "abbr"        => $this->abbr,
            "description" => $this->description,
            "category"    => $this->category,
            "atype"       => $this->atype,
            "result"      => $this->result,
            "specimen"    => $this->specimen,
            "unit"        => $this->unit,
            "price"       => $this->price,
            "remarks"     => $this->remarks
        );

        // 2. VALIDATION (ONLY trigger if trans_type is NOT "Edit")
        // We use strtolower to prevent "new" vs "New" case sensitivity issues
        if (strtolower($this->trans_type) !== "edit") {
            
            if (
                empty($this->abbr) || 
                empty($this->description) || 
                empty($this->category) || 
                empty($this->atype) || 
                empty($this->result) || 
                empty($this->specimen)
            ) {
                echo json_encode(array("status" => "required"));
                return;
            }
        }

        // 3. EXECUTE BASED ON TYPE
        if (strtolower($this->trans_type) === "edit") {
            $response = AssaysController::ctrEditAssay($data);
        } else {
            $response = AssaysController::ctrSaveAssay($data);
        }

        echo $response;
    }
}

// --- EXECUTION BLOCK ---

if (isset($_POST["abbr"]) || isset($_POST["id"])) {
    $save_assay = new AssaysAjax();

    // Ensure trans_type exists, default to "New" if missing
    $save_assay->trans_type  = $_POST["trans_type"] ?? "New";
    
    $save_assay->id          = $_POST["id"] ?? null;
    $save_assay->code        = trim($_POST["code"] ?? "");
    $save_assay->abbr        = trim($_POST["abbr"] ?? "");
    $save_assay->description = trim($_POST["description"] ?? "");
    $save_assay->category    = trim($_POST["category"] ?? "");
    $save_assay->atype       = trim($_POST["atype"] ?? "");
    $save_assay->result      = trim($_POST["result"] ?? "");
    $save_assay->specimen    = trim($_POST["specimen"] ?? "");
    $save_assay->unit        = trim($_POST["unit"] ?? "");
    $save_assay->price       = trim($_POST["price"] ?? "");
    $save_assay->remarks     = trim($_POST["remarks"] ?? "");

    $save_assay->saveAssay();
}