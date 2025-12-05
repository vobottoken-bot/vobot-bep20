// SPDX-License-Identifier: MIT
// Compatible with OpenZeppelin Contracts ^5.0.0
pragma solidity ^0.8.22;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {
    ERC20Permit
} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Vobot is ERC20, ERC20Permit, Ownable {
    constructor(
        address _initialOwner
    )
        ERC20("VOBOT", "VOB")
        ERC20Permit("VOBOT")
        Ownable(_initialOwner)
    {
        _mint(msg.sender, 5000000000 * 10 ** decimals());
    }
}
