// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {SimpleVault} from "../src/Vault.sol";

contract VaultTest is Test {
    SimpleVault public vault;

    address public vasco = address(0x1);
    address public joao = address(0x2);

    function setUp() public {
        vault = new SimpleVault();

        vm.deal(vasco, 10 ether);
        vm.deal(joao, 10 ether);
    }

    function test_DepositIncreasesBalance() public {
        vm.prank(vasco);
        vault.deposit{value: 2 ether}();
        assertEq(vault.balances(vasco), 2 ether);
        assertEq(vault.getContractBalance(), 2 ether);
    }

    function test_WithdrawFailsInsufBalance() public {
        vm.prank(joao);
        vault.deposit{value: 1 ether}();

        vm.expectRevert("Nao tem diaponivel a quantia que pretende levantar");
        vm.prank(joao);
        vault.withdraw(2 ether);
    }

    function test_CannotWithdrawZero() public {
        vm.expectRevert();
        vm.prank(vasco);
        vault.withdraw(0);
    }

    function test_CannotDepositWithoutFunds() public {
        vm.expectRevert();
        vm.prank(joao);
        vault.deposit{value: 11 ether}();
    }
}

