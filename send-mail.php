<?php
// send-mail.php - Direct Server-Side Email Handler for Vimal Industries -> info@vimal.ind.in
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed.']);
    exit;
}

$to         = 'info@vimal.ind.in';
$fromEmail  = 'noreply@vimal.ind.in'; // Must match your hosted domain for SPF/DKIM delivery
$extraParam = '-f ' . $fromEmail;
$formType   = isset($_POST['form_type']) ? trim($_POST['form_type']) : 'contact';

if ($formType === 'career') {
    $name  = strip_tags(trim($_POST['Name'] ?? ''));
    $email = filter_var(trim($_POST['Email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $phone = strip_tags(trim($_POST['PhoneNumber'] ?? ''));

    if (empty($name) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Please enter a valid name and email address.']);
        exit;
    }

    if (!isset($_FILES['UploadResume']) || $_FILES['UploadResume']['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Please upload your resume file before submitting.']);
        exit;
    }

    // Limit attachment size to 10 MB
    if ($_FILES['UploadResume']['size'] > 10 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Resume file size must be under 10 MB.']);
        exit;
    }

    $subject  = "New Career Application from $name - Vimal Industries";
    $boundary = md5(uniqid((string)time(), true));

    $headers  = "From: Vimal Industries Careers <$fromEmail>\r\n";
    $headers .= "Reply-To: $name <$email>\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

    $body  = "--$boundary\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    $body .= "New Career Application Received from vimal.ind.in:\n\n";
    $body .= "Name: $name\n";
    $body .= "Email: $email\n";
    $body .= "Phone Number: " . ($phone ?: 'Not provided') . "\n\n";
    $body .= "Resume is attached to this email.\n\n";

    $fileTmpPath = $_FILES['UploadResume']['tmp_name'];
    $fileName    = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename($_FILES['UploadResume']['name']));
    $fileType    = $_FILES['UploadResume']['type'] ?: 'application/octet-stream';
    $fileContent = chunk_split(base64_encode(file_get_contents($fileTmpPath)));

    $body .= "--$boundary\r\n";
    $body .= "Content-Type: $fileType; name=\"$fileName\"\r\n";
    $body .= "Content-Disposition: attachment; filename=\"$fileName\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= $fileContent . "\r\n";
    $body .= "--$boundary--";

    $sent = @mail($to, $subject, $body, $headers, $extraParam);
    if (!$sent) {
        $sent = @mail($to, $subject, $body, $headers);
    }

    if ($sent) {
        echo json_encode([
            'status'  => 'success',
            'message' => 'Thank you! Your application and resume have been sent to info@vimal.ind.in.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'status'  => 'error',
            'message' => 'Server mail service could not send the email. Please check PHP mail() / SMTP settings on your hosting.'
        ]);
    }
    exit;
}

// Contact Us Form
$name       = strip_tags(trim($_POST['f-name'] ?? ''));
$email      = filter_var(trim($_POST['y-email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone      = strip_tags(trim($_POST['phone'] ?? ''));
$lookingFor = strip_tags(trim($_POST['lookingfor'] ?? ''));
$message    = strip_tags(trim($_POST['message'] ?? ''));

if (empty($name) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Please enter a valid name and email address.']);
    exit;
}

if (empty($lookingFor)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Please select what you are looking for.']);
    exit;
}

$subject = "New Website Inquiry ($lookingFor) from $name";
$body    = "You have received a new inquiry from vimal.ind.in:\n\n"
         . "Name: $name\n"
         . "Email: $email\n"
         . "Phone Number: " . ($phone ?: 'Not provided') . "\n"
         . "Looking For: $lookingFor\n\n"
         . "Message:\n" . ($message ?: 'No message entered.') . "\n";

$headers  = "From: Vimal Industries Website <$fromEmail>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = @mail($to, $subject, $body, $headers, $extraParam);
if (!$sent) {
    $sent = @mail($to, $subject, $body, $headers);
}

if ($sent) {
    echo json_encode([
        'status'  => 'success',
        'message' => 'Thank you! Your message has been sent directly to info@vimal.ind.in.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Server mail service could not send the email. Please check PHP mail() / SMTP settings on your hosting.'
    ]);
}
exit;
?>