import { formatUnits } from 'viem'
import { NETWORK } from '../lib/constants'
import type { VaultListToken, VaultReadData } from '../lib/types'
import type { useVaultReads } from '../lib/useVaultReads'

export type FundingRead = Pick<
  ReturnType<typeof useVaultReads>,
  'fetchStatus' | 'isEnabled' | 'isError' | 'isStale' | 'refetch'
>

const arbitrumUsdc = '0xaf88d065e77c8cc2239327c5edb3a432268e5831'

interface UsdcFundingProps {
  vault: VaultListToken
  data?: VaultReadData
  amount: bigint
  read?: FundingRead
}

export function UsdcFunding({ vault, data, amount, read }: UsdcFundingProps) {
  // Match the exact deposit asset. Bridged USDC.e and vault shares have different contracts.
  if (
    vault.chainId !== NETWORK.arbitrum ||
    vault.decimals !== 6 ||
    vault.extensions?.underlyingAsset?.address?.toLowerCase() !== arbitrumUsdc ||
    data?.asset?.toLowerCase() !== arbitrumUsdc ||
    !read?.isEnabled ||
    amount <= 0n
  ) return null

  const balance = data.walletAssetBalance
  if (typeof balance === 'bigint' && amount <= balance) return null

  // A refetch can retain the previous balance, even if the request fails.
  const busy = read.fetchStatus !== 'idle'
  const refresh = (
    <button
      type="button"
      disabled={busy}
      onClick={() => void read.refetch({ cancelRefetch: false })}
      className="mt-3 font-semibold text-pt-teal underline disabled:opacity-50"
    >
      {busy ? 'Checking balance...' : 'Refresh balance'}
    </button>
  )

  if (busy || read.isError || read.isStale || typeof balance !== 'bigint' || balance < 0n) {
    return (
      <div role="status" className="rounded-xl bg-white/10 p-4 text-sm text-pt-purple-200">
        {!busy && <p>Check your latest USDC balance before adding funds.</p>}
        {refresh}
      </div>
    )
  }

  return (
    <details className="rounded-xl bg-white/10 p-4 text-sm text-pt-purple-200">
      <summary className="cursor-pointer font-semibold text-white">Need USDC on Arbitrum?</summary>
      <p className="mt-2">
        You need {formatUnits(amount - balance, vault.decimals)} more USDC. Fund your own wallet and
        keep ETH for gas. Bitpont opens in a new tab and can earn fees on eligible routes. Check
        the minimum received and fees there. Return here to refresh your balance before depositing.
      </p>
      <div className="mt-3 flex flex-col gap-3 font-semibold text-pt-teal">
        <a
          href="https://www.bitpont.com/swap/arbitrum/eth/usdc/#swap-workspace"
          target="_blank"
          rel="noopener noreferrer"
        >
          Swap ETH for USDC on Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/polygon/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge USDC from Polygon to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/base/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Base USDC to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/solana/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Solana USDC to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/evm-56/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Binance-Peg USDC on BNB Smart Chain to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/ethereum/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Ethereum USDC to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/optimism/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Optimism USDC to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/avalanche/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Avalanche USDC to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/evm-57073/usdc/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Ink USDC to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/evm-56/usdt/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge Binance-Peg USDT on BNB Smart Chain to Arbitrum
        </a>
        <a
          href="https://www.bitpont.com/bridge/evm-56/bnb/arbitrum/usdc/#bridgeTicket"
          target="_blank"
          rel="noopener noreferrer"
        >
          Bridge BNB on BNB Smart Chain to Arbitrum
        </a>
      </div>
      {refresh}
    </details>
  )
}
