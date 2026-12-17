const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export async function recalculateCart(cartId: string) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/carts/${cartId}/recalculate`,
      {
        method: "POST",
      }
    );

    if (!response.ok) {
      throw new Error(`Cart recalculation failed: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    console.error("Error recalculating Cart:", error);
    throw error;
  }
}

export async function fetchCart(cartId:string){
    try {
        const res= await fetch(`${API_BASE_URL}/carts/${cartId}`)
        if(!res.ok){
        throw new Error(`Failed to fetch cart: ${res.status}`);
        }
        return await res.json()
    } catch (error) {
        console.error("Error fetching cart:", error);
        throw error;
    }
}