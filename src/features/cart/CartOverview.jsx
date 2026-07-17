import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice";

function CartOverview() {
  const cartQuantity = useSelector(getTotalCartQuantity);
  const totalcartPrice = useSelector(getTotalCartPrice);
  if (!cartQuantity) return null;
  return (
    <div className="flex fixed bottom-0 right-0 left-0 items-center justify-between bg-stone-800 text-sm text-stone-200 uppercase p-4 sm:px-6 md:text-base">
      <p className="font-semibold text-stone-300 space-x-4 sm:space-x-6">
        <span>{cartQuantity} pizzas</span>
        <span>${totalcartPrice}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
