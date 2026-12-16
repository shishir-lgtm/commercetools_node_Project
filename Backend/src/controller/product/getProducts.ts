import { apiRoot } from "../../client.js";
import { Request, Response } from "express";
export async function getProducts(req: Request, res: Response) :Promise<void> {   
  try {
        const response = await apiRoot
          .products()
          .get({
            queryArgs: {
              limit: 10,
              offset: 0,
            },
          })
          .execute();
        res.status(200).json({
          success: true,
          total: response.body.total,
          count: response.body.count,
          products: response.body.results,
        });
      
}
  catch (error) {
    console.error("Error fetching products:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
}