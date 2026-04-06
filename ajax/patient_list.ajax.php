<?php
require_once "../controllers/patientregistry.controller.php";
require_once "../models/patientregistry.model.php";

class PatientListAjax {
    public function getPatientList() {
        $answer = ControllerPatientRegistry::ctrPatientList();
        echo json_encode($answer);
    }
}

$patientList = new PatientListAjax();
$patientList->getPatientList();
