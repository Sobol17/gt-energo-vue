<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Подключаем PHPMailer
require '/PHPMailer/src/Exception.php';
require '/PHPMailer/src/PHPMailer.php';
require '/PHPMailer/src/SMTP.php';

// Получаем данные из запроса
$data = json_decode(file_get_contents("php://input"), true);

// Переменные из данных
$name = $data['name'];
$email = $data['email'];
$phone = $data['phone'];
$comment = $data['comment'];
$file = $_FILES['file'];

// Создаем объект PHPMailer
$mail = new PHPMailer(true);

try {
    // Настройки сервера SMTP
    $mail->isSMTP();
    $mail->Host       = 'smtp.mail.ru';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'gt-energo.promo@mail.ru';
    $mail->Password   = 'wFktV5UmpJkWCqBqwtjU';
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 465;

    // Устанавливаем адрес отправителя и получателя
    $mail->setFrom('gt-energo.promo@mail.ru', 'GT-ENERGO PROMO WEB');
    $mail->addAddress('marketing@gtenergo.ru', 'Marketing GT-ENERGO');

    // Добавляем вложение
    $mail->addAttachment($file['tmp_name'], $file['name']);

    // Устанавливаем тему и тело письма
    $mail->isHTML(true);
    $mail->Subject = 'Заявка с сайта gt-energo promo от ' . $name;
    $mail->Body    = 'From: ' . $name . '<br>Email: ' . $email . '<br>Телефон: ' . $phone . '<br>Комментарий: ' . $comment;

    // Отправляем письмо
    $mail->send();
    echo 'Message has been sent';
} catch (Exception $e) {
    echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
?>