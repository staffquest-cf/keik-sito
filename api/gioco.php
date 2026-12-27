<?php
/**
 * Contatore anonimo di Brady's Quest (keik.it/gioco/).
 *
 * Il gioco manda qui piccoli eventi ("livello 3 iniziato", "livello 3 finito in 160 s").
 * Non salva cookie, nomi, indirizzi IP o altro che identifichi una persona:
 * somma solo dei numeri per mese e per livello.
 *
 * I totali stanno FUORI da public_html (cartella gioco-stats nella home di FastComet),
 * così la pubblicazione automatica (rsync --delete) non li cancella.
 *
 * Lettura: GET /api/gioco.php?riepilogo=AAAA-MM  (solo numeri aggregati)
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

date_default_timezone_set('Europe/Rome');

function rispondi(int $status, array $dati): void {
    http_response_code($status);
    echo json_encode($dati, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/* ---------- Dove stanno i totali ---------- */
function cartella_dati(): string {
    $candidati = array_filter([
        getenv('KEIK_GIOCO_STATS') ?: null,
        isset($_SERVER['DOCUMENT_ROOT']) && $_SERVER['DOCUMENT_ROOT'] !== '' ? dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/gioco-stats' : null,
        dirname(__DIR__, 2) . '/gioco-stats',
    ]);
    foreach ($candidati as $dir) {
        if (is_dir($dir) || @mkdir($dir, 0700, true)) {
            if (is_writable($dir)) return $dir;
        }
    }
    $tmp = sys_get_temp_dir() . '/keik-gioco-stats';
    if (!is_dir($tmp)) @mkdir($tmp, 0700, true);
    return $tmp;
}

/* ---------- Lettura del riepilogo ---------- */
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
    $mese = (string)($_GET['riepilogo'] ?? date('Y-m'));
    if (!preg_match('/^\d{4}-\d{2}$/', $mese)) rispondi(400, ['ok' => false, 'error' => 'mese']);
    $file = cartella_dati() . '/' . $mese . '.json';
    $dati = is_readable($file) ? json_decode((string)file_get_contents($file), true) : null;
    rispondi(200, ['ok' => true, 'mese' => $mese, 'dati' => is_array($dati) ? $dati : new stdClass()]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') rispondi(405, ['ok' => false]);

/* ---------- Solo dal sito keik.it ---------- */
$origine = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origine !== '' && !preg_match('#^https://(www\.)?keik\.it$#', $origine)) rispondi(403, ['ok' => false]);
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') === 'cross-site') rispondi(403, ['ok' => false]);

$corpo = (string)file_get_contents('php://input', false, null, 0, 600);
$ev = json_decode($corpo, true);
if (!is_array($ev)) rispondi(400, ['ok' => false]);

$tipo = (string)($ev['e'] ?? '');
if (!in_array($tipo, ['avvio', 'inizio', 'ko', 'tempo', 'fine', 'bonus'], true)) rispondi(400, ['ok' => false]);

$n = isset($ev['n']) ? (int)$ev['n'] : 0;
if ($n < 0 || $n > 40) rispondi(400, ['ok' => false]);
$nome = mb_substr(trim(strip_tags((string)($ev['nome'] ?? ''))), 0, 40);
$nuovo = !empty($ev['nuovo']);
$t = isset($ev['t']) ? (float)$ev['t'] : 0.0;
if ($t < 0 || $t > 7200) $t = 0.0;

/* ---------- Freno agli abusi (impronta dell'IP solo in memoria temporanea, mai nei totali) ---------- */
function freno(string $nome, int $finestra, int $massimo): bool {
    $dir = sys_get_temp_dir() . '/keik-gioco';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    $fh = @fopen($dir . '/' . $nome . '.json', 'c+');
    if (!$fh) return true;
    flock($fh, LOCK_EX);
    $adesso = time();
    $lista = json_decode((string)stream_get_contents($fh), true);
    $lista = array_values(array_filter(is_array($lista) ? $lista : [], fn($x) => is_int($x) && $x > $adesso - $finestra));
    $ok = count($lista) < $massimo;
    if ($ok) $lista[] = $adesso;
    ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($lista));
    flock($fh, LOCK_UN); fclose($fh);
    return $ok;
}
$sale = date('Ymd') . '|' . php_uname('n') . '|' . __FILE__;
$impronta = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $sale), 0, 24);
if (!freno('ip-' . $impronta, 600, 150)) rispondi(429, ['ok' => false]);
if (!freno('giorno-' . date('Ymd'), 86400, 30000)) rispondi(429, ['ok' => false]);

/* ---------- Somma ---------- */
$file = cartella_dati() . '/' . date('Y-m') . '.json';
$fh = @fopen($file, 'c+');
if (!$fh) rispondi(200, ['ok' => true]); // se non si può scrivere, il gioco va avanti lo stesso
flock($fh, LOCK_EX);
$s = json_decode((string)stream_get_contents($fh), true);
if (!is_array($s)) $s = ['avvii' => 0, 'livelli' => [], 'bonus' => []];

if ($tipo === 'avvio') {
    $s['avvii'] = (int)($s['avvii'] ?? 0) + 1;
} elseif ($tipo === 'bonus') {
    $k = $nome !== '' ? $nome : 'bonus';
    $s['bonus'][$k] = (int)($s['bonus'][$k] ?? 0) + 1;
} elseif ($n > 0) {
    $k = (string)$n;
    $l = $s['livelli'][$k] ?? ['nome' => '', 'iniziato' => 0, 'iniziato_prima_volta' => 0, 'vite_perse' => 0, 'tempo_scaduto' => 0, 'finito' => 0, 'finito_prima_volta' => 0, 'secondi_totali' => 0];
    if ($nome !== '') $l['nome'] = $nome;
    if ($tipo === 'inizio') { $l['iniziato']++; if ($nuovo) $l['iniziato_prima_volta']++; }
    if ($tipo === 'ko') $l['vite_perse']++;
    if ($tipo === 'tempo') $l['tempo_scaduto']++;
    if ($tipo === 'fine') { $l['finito']++; if ($nuovo) $l['finito_prima_volta']++; $l['secondi_totali'] += (int)round($t); }
    $s['livelli'][$k] = $l;
}
$s['aggiornato'] = date('c');

ftruncate($fh, 0); rewind($fh);
fwrite($fh, json_encode($s, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
flock($fh, LOCK_UN); fclose($fh);

rispondi(200, ['ok' => true]);
