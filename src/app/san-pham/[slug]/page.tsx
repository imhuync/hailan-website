import type { Metadata } from "next";
import { products } from "@/lib/catalog";
import { ProductDetail } from "@/components/product-detail";
export function generateStaticParams(){ return products.map((p)=>({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{ const {slug}=await params; const product=products.find((p)=>p.slug===slug); return {title:product?.name??"Chi tiết sản phẩm",description:product?.shortDescription??"Thông tin và thông số sản phẩm Hải Lan"}; }
export default async function Page({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; return <ProductDetail slug={slug}/>; }

