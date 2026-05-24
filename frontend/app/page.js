'use client';
import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useReadContract, useWriteContract } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import contractAbi from './abi.json';

const CONTRACT_ADDRESS = '0x0569259E91369a1Cd148b1133C7473e6bBde4427';

export default function Home (){

	const { address, isConnected } = useAccount();
	const { writeContract } = useWriteContract();

	const [depositAmount, setDepositAmount] = useState('');
	const [withdrawAmount, setWithdrawAmount] = useState('');

	const { data: vaultBalance, refetch } = useReadContract ({
		address: CONTRACT_ADDRESS,
		abi: contractAbi,
		functionName: 'balances',
		args: [address],
		query: { 
			enabled: !!address,
			retry: false,
			refetchInterval: 2000
		}
	});

	const handleDeposit = () => {
		if (!depositAmount) return;
		writeContract({
			address: CONTRACT_ADDRESS,
			abi: contractAbi,
			functionName: 'deposit',
			value: parseEther(depositAmount),
		}, {
			onSuccess: () => {
				alert('Depósito enviado com sucesso!');
				setDepositAmount('');
				setTimeout(() => refetch(), 4000);
			}
		});
	};

	const handleWithdraw = () => {
		if (!withdrawAmount) return;
		writeContract({
			address: CONTRACT_ADDRESS,
			abi: contractAbi,
			functionName: 'withdraw',
			args: [parseEther(withdrawAmount)],
		}, {
			onSuccess: () => {
				alert('Levantamento enviado com sucesso!');
				setWithdrawAmount('');
				setTimeout(() => refetch(), 4000);
			}
		});
	};
	


	return (
		<div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
			<h1>Simple Vault</h1>
			<p style={{ color: '#666' }}>Desafio Simple Vault</p>
      
			<div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
				<ConnectButton />
			</div>

			{isConnected && (
				<div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '12px', textAlign: 'left' }}>
					<h3>O Teu Cofre</h3>
					<p><strong>O teu saldo guardado:</strong> {vaultBalance ? formatEther(vaultBalance) : '0'} ETH</p>
          
					<hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />

					<div style={{ marginBottom: '20px' }}>
						<label style={{ display: 'block', marginBottom: '5px' }}>Depositar Ether:</label>
						<input 
							type="number" 
							placeholder="Ex: 0.1" 
							value={depositAmount}
							onChange={(e) => setDepositAmount(e.target.value)}
							style={{ padding: '8px', width: '60%', marginRight: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
						/>
						<button onClick={handleDeposit} style={{ padding: '8px 15px', backgroundColor: '#0070f3', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
							Depositar
						</button>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: '5px' }}>Levantar Ether:</label>
						<input 
							type="number" 
							placeholder="Ex: 0.05" 
							value={withdrawAmount}
							onChange={(e) => setWithdrawAmount(e.target.value)}
							style={{ padding: '8px', width: '60%', marginRight: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
						/>
						<button onClick={handleWithdraw} style={{ padding: '8px 15px', backgroundColor: '#111', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
							Levantar
						</button>
					</div>
				</div>
			)}
		</div>
		);

}
