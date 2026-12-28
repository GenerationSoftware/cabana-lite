import { NETWORK } from '../lib/constants'
import type { VaultListToken, VaultReadData } from '../lib/types'

const arbitrumUsdc = '0xaf88d065e77c8cc2239327c5edb3a432268e5831'

interface UsdcFundingProps {
  vault: VaultListToken
  data?: VaultReadData
  amount: bigint
}

export function UsdcFunding({ vault, data, amount }: UsdcFundingProps) {
  // Match the exact deposit asset. Bridged USDC.e and vault shares have different contracts.
  if (
    vault.chainId !== NETWORK.arbitrum ||
    vault.decimals !== 6 ||
    vault.extensions?.underlyingAsset?.address.toLowerCase() !== arbitrumUsdc ||
    data?.asset?.toLowerCase() !== arbitrumUsdc ||
    data.walletAssetBalance === undefined ||
    amount <= data.walletAssetBalance
  ) return null

  return (
    <details className="rounded-xl bg-white/10 p-4 text-sm text-pt-purple-200">
      <summary className="cursor-pointer font-semibold text-white">Need USDC on Arbitrum?</summary>
      <p className="mt-2">
        Fund your own wallet, keep ETH for gas, then return to deposit. Bitpont opens in a new tab
        and can earn fees on eligible routes. Review the minimum received and fees there.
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
      </div>
    </details>
  )
}
