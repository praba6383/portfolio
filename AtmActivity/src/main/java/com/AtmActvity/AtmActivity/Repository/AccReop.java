package com.AtmActvity.AtmActivity.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.AtmActvity.AtmActivity.Entity.AtmAccount;

public interface AccReop extends JpaRepository<AtmAccount, Long> {

}
