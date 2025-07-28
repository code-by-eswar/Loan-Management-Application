package com.Project.lms_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendOtpEmail(String toEmail, String otpCode) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Your LMS Login OTP");
        message.setText("Dear User,\n\nYour OTP for login is: " + otpCode +
                        "\nIt is valid for 5 minutes.\n\nRegards,\nLMS Team");

        mailSender.send(message);
    }
}
