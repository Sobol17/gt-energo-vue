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
$website = $data['website'];
$project_name = $data['project_name'];
$project_purpose = $data['project_purpose'];
$thermal_energy1 = $data['thermal_energy1'];
$thermal_energy2 = $data['thermal_energy2'];
$thermal_energy3 = $data['thermal_energy3'];
$natural_gas = $data['natural_gas'];
$gas_bar = $data['gas_bar'];
$cost = $data['cost'];
$natural_gas_cost = $data['natural_gas_cost'];
$webs = $data['webs'];
$voltage = $data['voltage'];
$price_category = $data['price_category'];
$energy_supply = $data['energy_supply'];
$supply_line = $data['supply_line'];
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
    $mail->Body    = 'From: ' . $name . '<br>Email: ' . $email . '<br>Телефон: ' . $phone . '<br>Комментарий: ' . $comment . '<br>website: ' . $website . '<br>project_name: ' . $project_name . '<br>project_purpose: ' . $project_purpose . '<br>thermal_energy1: ' . $thermal_energy1 . '<br>thermal_energy2: ' . $thermal_energy2 . '<br>thermal_energy3: ' . $thermal_energy3 . '<br>natural_gas: ' . $natural_gas . '<br>gas_bar: ' . $gas_bar . '<br>cost: ' . $cost . '<br>natural_gas_cost: ' . $natural_gas_cost . '<br>webs: ' . $webs . '<br>voltage: ' . $voltage . '<br>price_category: ' . $price_category . '<br>energy_supply: ' . $energy_supply . '<br>supply_line: ' . $supply_line;

    // Отправляем письмо
    $mail->send();
    echo 'Message has been sent';
} catch (Exception $e) {
    echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
?>