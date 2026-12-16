import {apiRoot} from "../client.js";
 export async function filterProducts() {
  const response=await apiRoot.products().get({
    queryArgs:{
      where:['key="fawn-armchair"'],  
    }
  }).execute();
  console.log("Filtered products:", response.body.results);
  return response.body.results;
}