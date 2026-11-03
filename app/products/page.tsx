export default async function ProductsPage() {
      const products = [
            {id:1, name:"product 1"},
            {id:2, name:"product 2"},
            {id:3, name:"product 3"},
            {id:4, name:"product 4"},
      ];
      await new Promise((resolve) => setTimeout(resolve, 3000));
      return (
        <div>
          <h1>Products</h1>
          <ul>
            <li>Product 1</li>
          </ul>
        </div>
      );
}