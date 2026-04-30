<?php
require_once "../controllers/assays.controller.php";
require_once "../models/assays.model.php";

header('Content-Type: application/json; charset=utf-8');

class AssayListAjax {
    public function getAssayList() {
        $answer = AssaysController::ctrAssaysList();
        echo json_encode($answer ? $answer : []);
    }
}

$assayList = new AssayListAjax();
$assayList->getAssayList();
?>