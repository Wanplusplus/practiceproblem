<?php
require_once "../controllers/patientregistry.controller.php";
require_once "../models/patientregistry.model.php";

class PatientSearchRecordAjax {
    public $patientid;

    public function getPatientRecord() {
        $answer = ControllerPatientRegistry::ctrSearchPatient($this->patientid);
        echo json_encode($answer);
    }
}

if (isset($_POST["patientid"])) {
    $searchPatient = new PatientSearchRecordAjax();
    $searchPatient->patientid = $_POST["patientid"];
    $searchPatient->getPatientRecord();
}
