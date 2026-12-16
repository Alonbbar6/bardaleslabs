<?php
// The collected emails: a table, plus a CSV download for your email tool. Off until config.php has a password.
$cfg = require __DIR__ . "/config.php";
if ($cfg["admin_password"] === "") { http_response_code(404); exit("Not found"); }
if (!hash_equals($cfg["admin_password"], $_SERVER["PHP_AUTH_PW"] ?? "")) {
  header('WWW-Authenticate: Basic realm="Sign-ups"');
  http_response_code(401); exit("Password required");
}
require __DIR__ . "/db.php";
$rows = signups_db()->query("SELECT ts, email, name, company, interest, page FROM inbox ORDER BY ts DESC")->fetchAll(PDO::FETCH_ASSOC);
$when = fn($ts) => gmdate("Y-m-d H:i", intdiv((int) $ts, 1000));

if (isset($_GET["csv"])) {
  header("content-type: text/csv; charset=utf-8");
  header('content-disposition: attachment; filename="signups.csv"');
  $out = fopen("php://output", "w");
  fputcsv($out, ["date_utc", "email", "name", "company", "interest", "page"]);
  foreach ($rows as $r) {
    // a leading ' stops spreadsheet apps from running a cell as a formula
    $cells = array_map(fn($v) => preg_match('/^[=+\-@\t\r]/', (string) $v) ? "'" . $v : $v, [$when($r["ts"]), $r["email"], $r["name"], $r["company"], $r["interest"], $r["page"]]);
    fputcsv($out, $cells);
  }
  exit;
}
$h = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, "UTF-8");
?>
<!doctype html>
<html lang="en">
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Sign-ups</title>
<style>
  body { font: 15px/1.5 system-ui, sans-serif; margin: 32px auto; max-width: 900px; padding: 0 16px; color: #111; }
  .scroll { overflow-x: auto; }
  table { border-collapse: collapse; width: 100%; }
  th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid #e2e5e8; white-space: nowrap; }
  a { color: #2456b8; }
</style>
<h1><?= count($rows) ?> <?= count($rows) === 1 ? "sign-up" : "sign-ups" ?></h1>
<p><a href="?csv=1">Download CSV</a></p>
<div class="scroll"><table>
  <tr><th>Date (UTC)</th><th>Email</th><th>Interest</th><th>Page</th></tr>
<?php foreach ($rows as $r): ?>
  <tr><td><?= $h($when($r["ts"])) ?></td><td><?= $h($r["email"]) ?></td><td><?= $h($r["interest"]) ?></td><td><?= $h($r["page"]) ?></td></tr>
<?php endforeach; ?>
</table></div>
</html>
