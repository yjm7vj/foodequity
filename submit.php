<?php
// Retrieve form data
$firstName = $_POST['first-name'];
$lastName = $_POST['last-name'];
$email = $_POST['email'];
$message = $_POST['message'];

// TODO: Add validation and any additional processing logic

// Send email
$to = 'info@foodequity.org';
$subject = 'New message from contact form';
$body = "Name: $firstName $lastName\nEmail: $email\n\nMessage: $message";
$headers = "From: $email";

if (mail($to, $subject, $body, $headers)) {
  echo "Message sent successfully.";
} else {
  echo "Error sending message.";
}
?>