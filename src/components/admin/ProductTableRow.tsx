import Button from "../common/Button";
import type { AdminProduct } from "../../types/adminProductTypes";

type ProductTableRowProps = {
  product: AdminProduct;
  onEdit: (product: AdminProduct) => void;
  onDelete: (id: number) => void;
};

const ProductTableRow = ({
  product,
  onEdit,
  onDelete,
}: ProductTableRowProps) => {
  return (
    <tr className="border-t dark:border-slate-700">
      <td className="p-4 text-slate-900 dark:text-slate-100">
        {product.id}
      </td>

      <td className="p-4 font-medium text-slate-900 dark:text-slate-100">
        {product.name}
      </td>

      <td className="p-4 text-slate-900 dark:text-slate-100">
        {product.category}
      </td>

      <td className="p-4 text-slate-900 dark:text-slate-100">
        ₹ {product.price}
      </td>

      <td className="p-4 text-slate-900 dark:text-slate-100">
        {product.stock}
      </td>

      <td className="p-4">
        <div className="flex gap-3">
          <Button
            title="Edit"
            type="button"
            className="bg-yellow-500 hover:bg-yellow-600 px-4 py-1"
            onClick={() => onEdit(product)}
          />

          <Button
            title="Delete"
            type="button"
            className="bg-red-600 hover:bg-red-700 px-4 py-1"
            onClick={() => onDelete(product.id)}
          />
        </div>
      </td>
    </tr>
  );
};

export default ProductTableRow;