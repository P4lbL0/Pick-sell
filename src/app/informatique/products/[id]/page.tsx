import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct } from '@/lib/products'
import { getProductColors } from '@/lib/product-helpers'
import { productMetadata } from '@/lib/product-metadata'
import { ProductDetail } from '@/components/common/ProductDetail'

export const revalidate = 60

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  return productMetadata(await getProduct('informatique', id), 'Pick Sell Informatique')
}

export default async function InformatiqueProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProduct('informatique', id)
  if (!product) notFound()
  const colors = await getProductColors(id)
  return <ProductDetail product={product} colors={colors} />
}
