<?php

class ControllerPatientRegistry {

    static public function ctrSavePatient($data) {
        $answer = ModelPatient::mdlSavePatient($data);
        return $answer;
    }

    static public function ctrEditPatient($data) {
        $answer = ModelPatient::mdlEditPatient($data);
        return $answer;
    }

    static public function ctrPatientList() {
        $answer = ModelPatient::mdlPatientList();
        return $answer;
    }

    static public function ctrSearchPatient($patientid) {
        $answer = ModelPatient::mdlSearchPatient($patientid);
        return $answer;
    }
}
?>