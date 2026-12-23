<?php
//initialisation de paramètre
define("HOST",'localhost');
define("USER",'root');
define("PASSW",'');
define("BDD",'portfolio');
//connexion à la base de données
$link=mysqli_connect(HOST,USER,PASSW,BDD) or die("message d'erreur");
// ecriture de la requete
$req=sprintf("insert into contact values (NULL,'%s','%s','%s','%s','','','')",$_POST['nom'],$_POST['prenom'],$_POST['email'],$_POST['telephone']);
//execution de la requete
$result=mysqli_query($link,$req);
//redirection vers la page formulaire
header("location:index.php?page=ct");
?>