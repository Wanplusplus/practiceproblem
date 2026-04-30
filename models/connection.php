<?php

class Connection{
	public function connect(){
		$link = new PDO("mysql:host=localhost;dbname=labdiagnostic", "root", "");
		$link->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
		$link->exec("SET NAMES utf8mb4");
		return $link;
	}
}