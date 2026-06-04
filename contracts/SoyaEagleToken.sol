// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Soya Eagle Token (SET)
 * @dev ERC20トークン規格に完全準拠し、消却（Burn）、追加発行（Mint）、管理者権限（Ownable）を備えたセキュアなコントラクト。
 * OpenZeppelin v5.0+ の安全なコントラクトライブラリをインポートして構築しています。
 */
contract SoyaEagleToken is ERC20, ERC20Burnable, Ownable {

    /**
     * @dev コントラクトの初期設定を行います。
     * @param initialSupply 小数点以下の桁数（18桁）を考慮しない初期発行枚数（例: 1000000 を渡すと 1,000,000 SET になります）
     * 
     * Ownable(msg.sender) により、コントラクトをデプロイしたアドレスが自動的にオーナー（管理者）になります。
     */
    constructor(uint256 initialSupply) 
        ERC20("Soya Eagle Token", "SET") 
        Ownable(msg.sender) 
    {
        require(initialSupply > 0, "Initial supply must be greater than zero");
        
        // ERC-20の標準小数点桁数である18桁（10^18）を掛け合わせて、初期供給量をオーナーのアドレスに発行します。
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }

    /**
     * @dev 新たにトークンを追加発行（ミント）します。
     * @param to トークンの受け取り手となるアドレス
     * @param amount 発行するトークン量（18桁の小数点単位を含む値、例: 5 SET = 5 * 10^18）
     * 
     * `onlyOwner` 修飾子により、このコントラクトのオーナー（管理者）以外からの呼び出しは強制的にエラー（Revert）になります。
     */
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
