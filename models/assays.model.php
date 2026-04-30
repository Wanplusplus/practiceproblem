<?php

require_once "connection.php";

class AssaysModel {

    static public function mdlAssaysList(){
        $stmt = (new Connection)->connect()->prepare("SELECT * FROM assays ORDER BY id DESC");
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $stmt = null;
        return $results;
    }

    static public function mdlSearchAssay($id){
        $stmt = (new Connection)->connect()->prepare("SELECT * FROM assays WHERE id = :id");
        $stmt->bindParam(":id", $id, PDO::PARAM_INT);
        $stmt->execute();

        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        $stmt->closeCursor();
        $stmt = null;
        return $result;
    }

    static public function mdlGenerateAssayCode($pdo){
        $stmt = $pdo->prepare("SELECT id FROM assays ORDER BY id DESC LIMIT 1");
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($row && isset($row["id"])) {
            $nextId = (int)$row["id"] + 1;
        } else {
            $nextId = 1;
        }

        return "A" . str_pad($nextId, 4, "0", STR_PAD_LEFT);
    }

    static public function mdlSaveAssay($data){
        $db = new Connection();
        $pdo = $db->connect();

        try{
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            if (empty($data["code"])) {
                $data["code"] = self::mdlGenerateAssayCode($pdo);
            }

            $check = $pdo->prepare("SELECT code FROM assays WHERE code = :code");
            $check->bindParam(":code", $data["code"], PDO::PARAM_STR);
            $check->execute();

            if ($check->rowCount() > 0) {
                return json_encode(array(
                    "status" => "duplicate",
                    "message" => "Code already exists."
                ));
            }

            $stmt = $pdo->prepare("
                INSERT INTO assays(
                    code, abbr, description, category, atype,
                    result, specimen, unit, price, remarks
                ) VALUES (
                    :code, :abbr, :description, :category, :atype,
                    :result, :specimen, :unit, :price, :remarks
                )
            ");

            $stmt->bindParam(":code", $data["code"], PDO::PARAM_STR);
            $stmt->bindParam(":abbr", $data["abbr"], PDO::PARAM_STR);
            $stmt->bindParam(":description", $data["description"], PDO::PARAM_STR);
            $stmt->bindParam(":category", $data["category"], PDO::PARAM_STR);
            $stmt->bindParam(":atype", $data["atype"], PDO::PARAM_STR);
            $stmt->bindParam(":result", $data["result"], PDO::PARAM_STR);
            $stmt->bindParam(":specimen", $data["specimen"], PDO::PARAM_STR);
            $stmt->bindParam(":unit", $data["unit"], PDO::PARAM_STR);
            $stmt->bindParam(":price", $data["price"], PDO::PARAM_INT);
            $stmt->bindParam(":remarks", $data["remarks"], PDO::PARAM_STR);

            $stmt->execute();

            return json_encode(array(
                "status" => "saved",
                "id" => $pdo->lastInsertId(),
                "code" => $data["code"],
                "database" => $pdo->query("SELECT DATABASE()")->fetchColumn()
            ));

        } catch (PDOException $e){
            return json_encode(array(
                "status" => "error",
                "message" => $e->getMessage()
            ));
        }
    }

    static public function mdlEditAssay($data){
        $db = new Connection();
        $pdo = $db->connect();

        try{
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            if (empty($data["code"])) {
                return json_encode(array(
                    "status" => "required",
                    "message" => "Code is required."
                ));
            }

            $check = $pdo->prepare("SELECT code FROM assays WHERE code = :code AND id != :id");
            $check->bindParam(":code", $data["code"], PDO::PARAM_STR);
            $check->bindParam(":id", $data["id"], PDO::PARAM_INT);
            $check->execute();

            if ($check->rowCount() > 0) {
                return json_encode(array(
                    "status" => "duplicate",
                    "message" => "Code already exists."
                ));
            }

            $stmt = $pdo->prepare("
                UPDATE assays SET
                    code = :code,
                    abbr = :abbr,
                    description = :description,
                    category = :category,
                    atype = :atype,
                    result = :result,
                    specimen = :specimen,
                    unit = :unit,
                    price = :price,
                    remarks = :remarks
                WHERE id = :id
            ");

            $stmt->bindParam(":id", $data["id"], PDO::PARAM_INT);
            $stmt->bindParam(":code", $data["code"], PDO::PARAM_STR);
            $stmt->bindParam(":abbr", $data["abbr"], PDO::PARAM_STR);
            $stmt->bindParam(":description", $data["description"], PDO::PARAM_STR);
            $stmt->bindParam(":category", $data["category"], PDO::PARAM_STR);
            $stmt->bindParam(":atype", $data["atype"], PDO::PARAM_STR);
            $stmt->bindParam(":result", $data["result"], PDO::PARAM_STR);
            $stmt->bindParam(":specimen", $data["specimen"], PDO::PARAM_STR);
            $stmt->bindParam(":unit", $data["unit"], PDO::PARAM_STR);
            $stmt->bindParam(":price", $data["price"], PDO::PARAM_INT);
            $stmt->bindParam(":remarks", $data["remarks"], PDO::PARAM_STR);

            $stmt->execute();

            return json_encode(array(
                "status" => "updated",
                "id" => $data["id"],
                "code" => $data["code"],
                "database" => $pdo->query("SELECT DATABASE()")->fetchColumn()
            ));

        } catch (PDOException $e){
            return json_encode(array(
                "status" => "error",
                "message" => $e->getMessage()
            ));
        }
    }
}
?>