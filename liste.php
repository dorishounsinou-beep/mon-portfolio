<?php
//initialisation de paramètre
define("HOST","localhost");
define("USER","root");
define("PASSW","");
define("BDD","portfolio");
//connexion à la base de données
$link=mysqli_connect(HOST,USER,PASSW,BDD) or die("message d'erreur");
// ecriture de la requete
$req=sprintf("select * from contact ");
//execution de la requete
$result=mysqli_query($link,$req);
//traitement des resultats
//var_dump(mysqli_fetch_assoc($result));
while($ligne=mysqli_fetch_assoc($result)){
    foreach ($ligne as $cle=>$val){
        echo "$cle =$val ";
    }
    echo"<br>";
}
?>