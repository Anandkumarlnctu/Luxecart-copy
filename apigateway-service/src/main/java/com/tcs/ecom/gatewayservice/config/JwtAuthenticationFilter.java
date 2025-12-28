package com.tcs.ecom.gatewayservice.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.ReactiveSecurityContextHolder;
import org.springframework.security.core.context.SecurityContextImpl;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebFilter;
import org.springframework.web.server.WebFilterChain;

import com.tcs.ecom.gatewayservice.utils.JwtUtil;

import reactor.core.publisher.Mono;

@Component
public class JwtAuthenticationFilter implements WebFilter {

	@Autowired
	private JwtUtil jwtUtil;

	@Override
	public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
		String authHeader = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);

		if (authHeader != null && authHeader.startsWith("Bearer ")) {
			String token = authHeader.substring(7);
			try {
				var claims = jwtUtil.validateToken(token);
				var auth = new UsernamePasswordAuthenticationToken(claims.getSubject(), null
				);
				return chain.filter(exchange).contextWrite(
						ReactiveSecurityContextHolder.withSecurityContext(Mono.just(new SecurityContextImpl(auth))));
			} catch (Exception e) {
				exchange.getResponse().setStatusCode(org.springframework.http.HttpStatus.UNAUTHORIZED);
				return exchange.getResponse().setComplete();
			}
		}

		exchange.getResponse().setStatusCode(org.springframework.http.HttpStatus.UNAUTHORIZED);
		return exchange.getResponse().setComplete();
	}
}
