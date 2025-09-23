export default async function getProducts() {
       const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products` ,{
        method :"GET" ,
        cache : "force-cache"
       });
       
   const {data} = await response.json();
   return data;

}