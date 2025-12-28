package com.tcs.ecom.orderservice.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.tcs.ecom.orderservice.dto.PaymentRequest;
import com.tcs.ecom.orderservice.exception.PaymentServiceDownException;

@Service
public class PaymentServiceClient {

	private final RestTemplate restTemplate;

	public PaymentServiceClient(RestTemplate restTemplate) {
		this.restTemplate = restTemplate;
	}

	public void createPayment(Long orderId, Double amount) {

		String url = "http://payment-service/payments/create";

		PaymentRequest request = new PaymentRequest();
		request.setOrderId(orderId);
		request.setAmount(amount);
		System.out.println("Payment created for order " + orderId);
		try {
			restTemplate.postForObject(url, request, Object.class);
			System.out.println("Payment created for order " + orderId);
		} catch (Exception ex) {
			ex.printStackTrace();
//			throw new PaymentServiceDownException("Payment service unavailable");
		}
	}
}
