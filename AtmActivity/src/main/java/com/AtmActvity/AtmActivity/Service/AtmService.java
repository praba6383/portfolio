package com.AtmActvity.AtmActivity.Service;


import java.util.List;

import org.springframework.stereotype.Service;

import com.AtmActvity.AtmActivity.Entity.AtmAccount;
import com.AtmActvity.AtmActivity.Repository.AccReop;

@Service
public  class AtmService{

	public final AccReop repository;
	
	public AtmService(AccReop repository) {
		this.repository=repository;
	}
	//create Account
	public AtmAccount addAccount(AtmAccount account) {
		return repository.save(account);
		
	}
	//check Account Balance
    public double chackBalance(long id){
    	AtmAccount acc=repository.findById(id).orElse(null);
		return acc.getBalance();
		
	}
    //get All Account
    public List<AtmAccount> getALLAccount(){
		return repository.findAll();
    	
    }
    
    
    public String deleteById(Long id) {
    	repository.deleteById(id);
    	return "Account deleted Succesfully";
    }
  
	
	
	
	

}
