<?php
// POST /api/contact: the Linux counterpart of functions/api/contact.js. Keep the two in step.
if ($_SERVER["REQUEST_METHOD"] !== "POST") { http_response_code(405); exit("method not allowed"); }
$data = json_decode(file_get_contents("php://input", false, null, 0, 20000), true);
if (!is_array($data)) { http_response_code(400); exit("bad json"); }
$f = fn(string $k, int $max) => mb_substr(trim(is_string($data[$k] ?? null) ? $data[$k] : ""), 0, $max);
$name = $f("name", 200); $email = $f("email", 254); $company = $f("company", 200);
$message = $f("message", 5000); $interest = $f("interest", 100); $page = $f("page", 200);
if ($f("website", 10) !== "") exit("ok"); // honeypot: pretend success

$lead = $interest === "Free landing page"; // offer sign-up: an email is all we ask for
if (!preg_match('/^[^@\s]+@[^@\s]+\.[^@\s]+$/', $email) || (!$lead && ($name === "" || $message === ""))) {
  http_response_code(422); exit("missing fields");
}

require __DIR__ . "/../db.php";
try {
  signups_db()->prepare("INSERT INTO inbox (ts, name, email, company, interest, message, page) VALUES (?,?,?,?,?,?,?)")
    ->execute([time() * 1000, $name, $email, $company, $interest, $message, $page]);
} catch (Throwable $e) {
  error_log("contact.php: " . $e->getMessage());
  http_response_code(500); exit("could not save");
}

$cfg = require __DIR__ . "/../config.php";
$mailed = false;
if ($cfg["notify_to"] !== "") {
  $subject = ($lead ? $interest : "Call request") . " - " . ($company ?: $name ?: $email);
  $headers = ["Reply-To" => $email];
  if ($cfg["notify_from"] !== "") $headers["From"] = $cfg["notify_from"];
  $subject = str_replace(["\r", "\n"], " ", $subject);
  $mailed = @mail($cfg["notify_to"], $subject, "$name <$email>\nCompany: $company\nInterest: $interest\nPage: $page\n\n$message", $headers);
}
header("content-type: application/json");
echo json_encode(["ok" => true, "stored" => true, "mailed" => $mailed]);
