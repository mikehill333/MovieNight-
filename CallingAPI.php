<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>PHP Test</title>
</head>
<body>
<?php
require_once('vendor/autoload.php');

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc', [
  'headers' => [
    'Authorization' => 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMmRjYzVkZTgzODM5YmNiODM4OWM3ZThmNTQ3ZmM1YyIsIm5iZiI6MTczMzAwNzIwOC40MzYsInN1YiI6IjY3NGI5NzY4NmE2MGEwYjUyMzJiNjljYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.afqkDA_9cZeYIAKN03Dj06odHt3VRIF2wARjDOgmB9s',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();
?>
</body>
</html>