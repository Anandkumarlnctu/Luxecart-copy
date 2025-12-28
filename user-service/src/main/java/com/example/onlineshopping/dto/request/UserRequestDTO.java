package com.example.onlineshopping.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

import java.util.List;

@Getter
@Setter

public class UserRequestDTO {

    @NotBlank
    private String name;

    @Email
    private String email;

    @NotNull(message = "Mobile number is required")
    private Long mobileNumber;

    @NotBlank
    private String password;

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Long getMobileNumber() {
		return mobileNumber;
	}

	public void setMobileNumber(Long mobileNumber) {
		this.mobileNumber = mobileNumber;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public UserRequestDTO(@NotBlank String name, @Email String email,
			@NotNull(message = "Mobile number is required") Long mobileNumber, @NotBlank String password) {
		super();
		this.name = name;
		this.email = email;
		this.mobileNumber = mobileNumber;
		this.password = password;
	}

	public UserRequestDTO() {
		super();
	}

    
}

