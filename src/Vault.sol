// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleVault {
    mapping(address => uint256) public balances;

    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);

    function deposit() external payable {
        require(msg.value > 0, "E preciso enviar alguma quantia");
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value);
    }

    function withdraw(uint256 _amount) external {
        require(_amount > 0, "Nao pode levantar 0");
        require(balances[msg.sender] >= _amount, "Nao tem diaponivel a quantia que pretende levantar");
        balances[msg.sender] -= _amount;

        (bool success,) = msg.sender.call{value: _amount}("");
        require(success, "Falha ao enviar quantia");

        emit Withdraw(msg.sender, _amount);
    }

    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
