package com.Project.lms_backend.service;

import com.Project.lms_backend.model.Otp;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.OtpRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

@Service
public class OtpService {

    @Autowired
    private OtpRepository otpRepository;

    // Generate and save OTP
    public String generateAndSaveOtp(User user, String type) {
        String otpCode = String.format("%06d", new Random().nextInt(999999));

        Otp otp = new Otp();
        otp.setUser(user);
        otp.setOtpCode(otpCode);
        otp.setType(type);
        otp.setExpiresAt(LocalDateTime.now().plusMinutes(5));
        otp.setUsed(false);

        otpRepository.save(otp);
        return otpCode;
    }

    // Verify OTP
    public boolean verifyOtp(User user, String otpCode, String type) {
        Optional<Otp> optionalOtp = otpRepository.findTopByUserAndTypeAndUsedFalseOrderByCreatedAtDesc(user, type);

        if (optionalOtp.isEmpty()) return false;

        Otp otp = optionalOtp.get();

        if (!otp.getOtpCode().equals(otpCode)) return false;

        if (otp.getExpiresAt().isBefore(LocalDateTime.now())) return false;

        otp.setUsed(true);
        otpRepository.save(otp);

        return true;
    }
}