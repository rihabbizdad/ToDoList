 1. Quelle est la difference entre une requete GET et une requete POST dans le context
d’un formulaire ?

GET : envoie les données dans l’URL, visible, pour récupérer des infos.

POST : envoie les données dans le corps de la requête, non visible, pour données sensibles ou modifier le serveur.

2. À quoi sert redirect(url_for(...)) dans une application Flask ?
url_for(...) génère l’URL correspondant à une fonction de route Flask.
redirect(...) permet de rediriger le navigateur vers cette URL.

3. Expliquez le rôle des blocs et de l’héritage de templates dans Jinja.

Blocs : zones modifiables dans un template de base.
Héritage : un template enfant réutilise la structure du template parent et complète certains blocs.

4. Donnez un exemple de situation où JavaScript côté client est plus adapté que le
traitement côté serveur en Python.

 Valider un formulaire ,vérifier par exp qu’un champ n’est pas vide ou qu’un  avant de l’envoyer au serveur. Donc cela permet à l’utilisateur de recevoir un retour instantané sans attendre la réponse du serveur, rendant l’expérience plus rapide et interactive.