export type Product = {id:string;name:string;category:string;price:number;image:string;tag?:string;description:string};
// Replace these illustrative products and image URLs with TYGA's approved product photography and prices.
export const products:Product[]=[
{id:'001',name:'The Everyday Tee',category:'T-Shirts',price:25000,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85',tag:'CORE',description:'A considered everyday essential, designed for a clean and effortless fit.'},
{id:'002',name:'Form Oversized Tee',category:'T-Shirts',price:28000,image:'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85',tag:'NEW',description:'An oversized silhouette with a confident, understated presence.'},
{id:'003',name:'Essential Hoodie',category:'Hoodies',price:55000,image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85',description:'A heavyweight-inspired layer for everyday rotation.'},
{id:'004',name:'Studio Trouser',category:'Trousers',price:48000,image:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85',description:'A relaxed cut with a considered streetwear proportion.'}
];
export const naira=(amount:number)=>new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(amount);
