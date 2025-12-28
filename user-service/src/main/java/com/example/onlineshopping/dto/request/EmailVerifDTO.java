package com.example.onlineshopping.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
public class EmailVerifDTO {

	private String email;
	private String otp;
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getOtp() {
		return otp;
	}
	public void setOtp(String otp) {
		this.otp = otp;
	}
	public EmailVerifDTO(String email, String otp) {
		super();
		this.email = email;
		this.otp = otp;
	}
	public EmailVerifDTO() {
		super();
	}
	
}
