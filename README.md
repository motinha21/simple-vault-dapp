# Simple Web3 Vault App

Este projeto consiste numa aplicação Web3 descentralizada completa de ponta a ponta, desenvolvida como resposta ao desafio da **Subvisual**. A aplicação permite que utilizadores depositem e levantem Ether (ETH) de forma segura através de um smart contract.

O projeto foi publicado com sucesso na rede de testes pública **Ethereum Sepolia**.

---

## Setup e Instruções de Execução Local

### Requisitos

Para trabalhar neste projeto será necessário ter isntalado o seguinte:
* **Node.js** (v18.x ou superior)
* **npm**
* **Foundry / Forge**
* Extensão **MetaMask** instalada no browser

### Primeiro passo - Clonar o Repositório e Instalar Dependencias

```bash
git clone https://github.com/motinha21/simple-vault-dapp.git

cd frontend
npm install

```

### Segundo passo - Configurar a MetaMask (Rede Sepolia)

Como o contrato está na rede de testes publica, deves configurar o teu browser:
1. Abre a MetaMask e garante que tens a opção **"Mostrar redes de testes"** ativa nas definições
2. Muda a rede da tua carteira para **Sepolia**
3. Para interagir com as funções de depósito, precisas de algumas Sepolia ETH. No teste executado esses ETH foram obtidos através do Ethereum Sepolia Faucet da Google Cloud

#### Como fazer Deploy na Testnet Sepolia

1. **Obter um RPC URL:**
    Garante que tens um endpoint válido para a Sepolia. Podes usar um nó público e gratuito como o da Fundação Ethereum:
    `https://ethereum-sepolia-rpc.publicnode.com`
2. **Executar o comando de Deploy (Forge):**
    No terminal executa o comando na raiz do projeto:
    ```bash
    forge create src/Vault.sol:SimpleVault --rpc-url [https://ethereum-sepolia-rpc.publicnode.com](https://ethereum-sepolia-rpc.publicnode.com) --private-key <TUA_CHAVE_PRIVADA_SEPOLIA> --broadcast
    ```
    Substitui `<TUA_CHAVE_PRIVADA_SEPOLIA>` pela chave da tua carteira MetaMask que possui fundos de teste
3. **Copiar o Endereço de Contrato**
    Após o sucesso da transação, o Foundry irá devolver no terminal o hash do contrato na linha:
    `Deployed to: 0x...`
    Copia esse endereço público gerado
4. **Vincular o Contrato ao Frontend:**
    * Abre o ficheiro `frontend/app/page.js`
    * Substitui o valor da constante `CONTRACT_ADDRESS` pelo novo endereço que copiaste
    * Garante que no ficheiro `frontend/app/layout.js` a rede ativa nas configurações do RainbowKit é a `sepolia`

### Nota: Ambiente Local (Anvil)

Também é possivel interagir com a app de maneira local, utilizando o simulador do Foundry da seguinte forma:
1. **Iniciar localmente (Anvil):**
    Num terminal independente (na raiz do projeto), corre o comando para iniciar a Blockchain Local:
    ```bash
    anvil
    ```
2. **Fazer o deploy local:**
    Num novo terminal, executa o deploy do contrato apontando para o teu localhost substituido a `<CHAVE_PRIVADA_DO_ANVIL>` por uma das chaves privadas que o comando anterior gerou
    ```bash
    forge create src/Vault.sol:SimpleVault --rpc-url [http://127.0.0.1:8545](http://127.0.0.1:8545) --private-key <CHAVE_PRIVADA_DO_ANVIL> --broadcast
    ```
3. Ajustar as variáveis do Frontend:
    * No ficheiro `frontend/app/page.js`, altera a a variavel `CONTRACT_ADDRESS` para o novo endereço gerado pelo deploy local
    * No ficheiro `frontend/app/layout.js`, adiciona ou substitui o `sepolia` por `foundry` ou `anvil` no array de `chains` dentro da configuração do RainbowKit
4. **Configurar a MetaMask:**
    * Muda a rede da tua carteira MetaMask para localhost 8545 (ou Foundry) e importa uma das chaves privadas fornecidas pelo terminal do Anvil para teres saldo local imediato


### Terceiro passo - Iniciar o Servidor

Dentro da pasta frontend (no caso de correr localmente, em um terminal diferente de onde o Anvil está a correr), executa o projeto:
```bash
npm run dev
```

### Quarto passo - Aceder à App

Abre o browser e acede a:
http://localhost:3000

Clica em **"Connect Wallet"**, aprova a ligação na MetaMask e a App estará 100% pronta para aceitar depósitos e levantamentos!

---

## Link do Contrato no Testnet

O *smart contract* está disponivel para consulta e moniturização no Etherscan:
* **Contrato** [0x0569259e91369a1cd148b1133c7473e6bbde4427](https://sepolia.etherscan.io/address/0x0569259e91369a1cd148b1133c7473e6bbde4427)

---

## Stack Tecnologica

### Smart Contarct e Testes
* **Solidity (^0.8.20):** Linguagem de programação do contrato
* **Foundry (Forge):** Ambiente de desenvolvimento, compilação e testes rápidos

### Frontend

* **Next.js:** A framework React foi escolhida devido à sua estrutura robusta de roteamento e otimização. Sendo uma tecnologia padrão de mercado, garante que o frontend da app é escalável, rápido e de fácil manutenção
* **RainbowKit:** Utilizada por ser a biblioteca líder em experiência de utilizador para ligação de carteiras. Oferece uma interface limpa, suporte nativo para múltiplas redes e uma integração visual profissional com a MetaMask
* **Wagmi v2 & Viem:** Escolhidas como alternativas modernas ao Web3.js/Ethers.js. O Wagmi fornece hooks React nativos otimizados que evitam *re-renders* desnecessários na leitura de saldos, enquanto o Viem garante uma comunicação leve, tipada e de baixa latência diretamente com os nós da blockchain
---

## Funcionalidades e Segurança do Smart Contract

O contrato `SimpleVault.sol` gere os saldos de forma isolada por utilizador recorrendo a um mapeamento seguro (`mapping`). Foram implementadas regras de validação com `require`:
1. **Depósitos Reativos:** Permite a receção de fundos nativos através de funções `payable`
2. **Proteção contra Levantamentos Excessivos:** Impede que um utilizador levante mais fundos do que aqueles que efetivamente depositou
3. **Bloqueio de Valores Nulos:** Protege contra o desperdício de gás ao impedir tentativas de levantamento de valores iguais a 0

---

## Suite de Testes

A lógica do contrato foi validada através de testes unitários e de negação (*revert tests*) automatizados, garantindo que as regras de negócio e de segurança são cumpridas. 

Os testes desenvolvidos em `test/Vault.t.sol` utilizam utilizadores simulados (`vasco` e `joao`) e cobrem os seguintes cenários:

* **`test_DepositIncreasesBalance`**: Garante que o depósito de Ether atualiza corretamente o mapeamento de saldos do utilizador e o saldo total do contrato.
* **`test_WithdrawFailsInsufBalance`**: Valida o bloqueio de segurança com a mensagem de erro `"Nao tem diaponivel a quantia que pretende levantar"` se um utilizador tentar retirar mais fundos do que os depositados.
* **`test_CannotWithdrawZero`**: Confirma o bloqueio nativo contra tentativas de levantamento com valor nulo ou seja `0 ETH`.
* **`test_CannotDepositWithoutFunds`**: Garante o comportamento correto da EVM (reversão automática) quando um utilizador tenta depositar uma quantia superior ao saldo que possui na sua carteira (por exemplo: tentar depositar 11 ETH tendo apenas 10 ETH).

Para executar a suite de testes localmente:
```bash
forge test
```

---

## Reflexão 

A realização deste projeto provou ser uma experiência incrivelmente produtiva e enriquecedora. O processo permitiu-me consolidar de forma prática o fluxo completo de desenvolvimento Web3.

Desde a interação com tecnologias que me eram desconhecidas, foi bom aprender novos conceitos e eexplorar ainda mais este mundo de desenvolvimento Web3. Com certeza acabo este projeto mais rico do que o comecei e foi um bom desafio para evoluir as minhas capacidades, tanto praticas como de aprendizagem.
