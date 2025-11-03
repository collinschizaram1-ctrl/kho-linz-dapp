import React, {useState, useEffect} from 'react'
import { ethers } from 'ethers'
import TokenABI from './tokenAbi.json'

const DEFAULT_TOKEN_ADDRESS = "0x0000000000000000000000000000000000000000" // replace after deploy

export default function App(){
  const [provider, setProvider] = useState(null)
  const [signer, setSigner] = useState(null)
  const [address, setAddress] = useState("")
  const [chainId, setChainId] = useState(null)
  const [balance, setBalance] = useState("0")
  const [tokenAddress, setTokenAddress] = useState(DEFAULT_TOKEN_ADDRESS)
  const [status, setStatus] = useState("")

  useEffect(()=>{
    if(window.ethereum){
      const p = new ethers.BrowserProvider(window.ethereum)
      setProvider(p)
      window.ethereum.on && window.ethereum.on('accountsChanged', ()=> window.location.reload())
      window.ethereum.on && window.ethereum.on('chainChanged', ()=> window.location.reload())
    }
  },[])

  async function connect(){
    if(!provider){
      setStatus("No Ethereum provider found. Install MetaMask.")
      return
    }
    try{
      await provider.send("eth_requestAccounts", [])
      const s = await provider.getSigner()
      const a = await s.getAddress()
      setSigner(s)
      setAddress(a)
      const network = await provider.getNetwork()
      setChainId(network.chainId)
      setStatus("Connected")
      if(tokenAddress !== DEFAULT_TOKEN_ADDRESS){
        fetchBalance(tokenAddress, a)
      }
    }catch(e){
      setStatus("Connection rejected or failed.")
    }
  }

  async function fetchBalance(taddr, userAddr){
    try{
      const contract = new ethers.Contract(taddr, TokenABI, provider)
      const bal = await contract.balanceOf(userAddr)
      setBalance(ethers.formatUnits(bal, 18))
    }catch(e){
      setStatus("Failed to fetch token balance. Is token address correct?")
    }
  }

  async function mintToken(){
    if(!signer) return setStatus("Connect wallet first")
    if(tokenAddress===DEFAULT_TOKEN_ADDRESS) return setStatus("Set token address")
    try{
      const contract = new ethers.Contract(tokenAddress, TokenABI, signer)
      const tx = await contract.mint(address, ethers.parseUnits("100", 18))
      setStatus("Mint transaction sent. Waiting...")
      await tx.wait()
      setStatus("Minted 100 tokens to your address!")
      fetchBalance(tokenAddress, address)
    }catch(e){
      setStatus("Mint failed (maybe not owner).")
    }
  }

  return (
    <div className="container">
      <div className="header">
        <div className="brand">
          <div className="logo">BST</div>
          <div>
            <div className="title">Base DApp Starter</div>
            <div className="small">Beautiful, minimal starter for Base</div>
          </div>
        </div>
        <div className="flex">
          {address ? <div className="small">Connected: {address.slice(0,6)}...{address.slice(-4)}</div> : <button className="button" onClick={connect}>Connect Wallet</button>}
        </div>
      </div>

      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div className="small">Network Chain ID: {chainId ?? '—'}</div>
            <div className="small">Status: {status}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div className="small">Token Address</div>
            <input className="input" value={tokenAddress} onChange={(e)=>setTokenAddress(e.target.value)} style={{minWidth:420}} />
          </div>
        </div>

        <div style={{marginTop:12,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div className="small">Your Token Balance</div>
            <div style={{fontSize:22,fontWeight:700}}>{balance}</div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="button" onClick={()=>fetchBalance(tokenAddress,address)}>Refresh Balance</button>
            <button className="button" onClick={mintToken}>Mint 100 (owner only)</button>
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <div className="small">How to use:</div>
        <ol style={{paddingLeft:18}}>
          <li>Deploy `MyToken.sol` using Hardhat (backend). Copy the deployed token address.</li>
          <li>Paste the token address into the Token Address field above.</li>
          <li>Connect with MetaMask, set network to the same Base RPC you used for deployment.</li>
          <li>If your connected account is the deployer (contract owner), you can mint tokens via UI.</li>
        </ol>
      </div>
    </div>
  )
}
