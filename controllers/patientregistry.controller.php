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
}
?>