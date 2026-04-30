<?php
require_once "../controllers/assays.controller.php";
require_once "../models/assays.model.php";

header('Content-Type: application/json; charset=utf-8');

if (isset($_POST["id"])) {
    $id = $_POST["id"];
    $answer = AssaysController::ctrSearchAssay($id);
    echo json_encode($answer ? $answer : []);
}
?>