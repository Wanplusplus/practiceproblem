<?php
require_once __DIR__ . "/../models/assays.model.php";

class AssaysController {

    static public function ctrSaveAssay($data){
        $answer = (new AssaysModel)->mdlSaveAssay($data);
        return $answer;
    }

    static public function ctrEditAssay($data){
        $answer = (new AssaysModel)->mdlEditAssay($data);
        return $answer;
    }

    static public function ctrAssaysList(){
        $answer = (new AssaysModel)->mdlAssaysList();
        return $answer;
    }

    static public function ctrSearchAssay($id){
        $answer = (new AssaysModel)->mdlSearchAssay($id);
        return $answer;
    }
}
?>