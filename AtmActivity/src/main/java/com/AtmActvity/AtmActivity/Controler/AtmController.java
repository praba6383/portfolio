package com.AtmActvity.AtmActivity.Controler;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.AtmActvity.AtmActivity.Entity.AtmAccount;
import com.AtmActvity.AtmActivity.Service.AtmService;


@RestController
@RequestMapping("/api/account")
public class AtmController {
	
	public final AtmService service;
	
	public AtmController(AtmService service) {
		this.service = service;
		
	}
	 @PostMapping("/add")
	public AtmAccount createAccount(@RequestBody AtmAccount account) {
		return service.addAccount(account);
		
	}
	 @GetMapping("/balance/{id}")
	 public double checkAccountBalance(@PathVariable Long id) {
		 return service.chackBalance( id);
	 }
	 
	 @GetMapping("/all")
	 public List<AtmAccount> getAccount(){
		 return service.getALLAccount();
	 }
	 @DeleteMapping("/deleteById/{id}")
	 public String deleteAccount(@PathVariable long id) {
		return service.deleteById(id);
		 
	 }
	
	

}
