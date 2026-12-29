<?php

declare(strict_types=1);

$audioDirectory = realpath(__DIR__ . '/audio');
$fileName = isset($_GET['file']) ? basename((string) $_GET['file']) : '';

if ($audioDirectory === false || $fileName === '') {
    http_response_code(400);
    exit('A valid audio file name is required.');
}

$filePath = realpath($audioDirectory . DIRECTORY_SEPARATOR . $fileName);
$allowedExtensions = ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac'];
$extension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

if (
    $filePath === false
    || strncmp($filePath, $audioDirectory . DIRECTORY_SEPARATOR, strlen($audioDirectory) + 1) !== 0
    || !is_file($filePath)
    || !in_array($extension, $allowedExtensions, true)
) {
    http_response_code(404);
    exit('Audio file not found.');
}

$mimeTypes = [
    'mp3' => 'audio/mpeg',
    'wav' => 'audio/wav',
    'ogg' => 'audio/ogg',
    'm4a' => 'audio/mp4',
    'aac' => 'audio/aac',
    'flac' => 'audio/flac',
];

header('Content-Type: ' . $mimeTypes[$extension]);
header('Content-Length: ' . (string) filesize($filePath));
header('Content-Disposition: attachment; filename="' . rawurlencode($fileName) . '"');
header('Cache-Control: private, no-store');

readfile($filePath);
