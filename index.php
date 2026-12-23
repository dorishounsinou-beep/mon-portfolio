<?php
// Le portfolio est désormais un site statique : cette page redirige vers l'accueil.
header("Location: index.html", true, 302);
exit;
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=index.html">
  <title>Redirection…</title>
</head>
<body>
  <p>Redirection vers <a href="index.html">l'accueil du portfolio</a>…</p>
</body>
</html>
