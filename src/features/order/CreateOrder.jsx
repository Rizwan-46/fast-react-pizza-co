import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getcart, getTotalCartPrice } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import Store from "../../store";
import { formatCurrency } from "../../utils/helpers";
import { useState } from "react";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

function CreateOrder() {
  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);
  console.log(address, position);
  const isLoading = addressStatus === "loading";
  const dispatch = useDispatch();
  const [withPriority, setWithPriority] = useState(false);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const fromError = useActionData();
  const cart = useSelector(getcart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  if (!cart.length) return <EmptyCart />;
  return (
    <div>
      <h2 className="text-center text-xl font-semibold my-6">
        Ready to order? Let&apos;s go!
      </h2>

      <Form method="POST" action="/order/new">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name</label>
          <input
            type="text"
            name="customer"
            className="input grow"
            defaultValue={username}
            required
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input type="tel" name="phone" className="input w-full" required />
            {fromError?.phone && (
              <p className="mx-6 mt-2 bg-red-100 text-red-800 max-w-lg px-4 py-1 rounded-lg">
                Enter correct phone we might need it to contact you
              </p>
            )}
          </div>
        </div>

        <div className=" relative mb-5 flex flex-col gap-2 sm:flex-row justify-between ">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input
              disabled={isLoading}
              type="text"
              name="address"
              required
              defaultValue={address}
              className="input w-full"
            />
            {errorAddress && (
              <p className="mx-6 mt-2 bg-red-100 text-red-800 max-w-lg px-4 py-1 rounded-lg">
                {errorAddress}
              </p>
            )}
          </div>

          {!address && !position.latitude && !position.longitude && (
            <div className="absolute right-1 top-[3px]">
              <Button
                disabled={isLoading}
                type="small"
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(fetchAddress());
                }}
              >
                Get Position
              </Button>
            </div>
          )}
        </div>

        <div className="mb-12 mt-8 flex gap-8 items-center">
          <input
            className="h-6 w-6 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-1"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" className="font-medium">
            Want to yo give your order priority?
          </label>
        </div>
        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
        </div>
        {address && position.latitude && position.longitude && (
          <div>
            <input
              type="hidden"
              name="position"
              value={`Latitude = ${position.latitude} and Longitude = ${position.longitude}`}
            />
          </div>
        )}

        <div className="my-2">
          <Button disabled={isSubmitting} type="primary">
            {isSubmitting
              ? "Placing Order......"
              : `Order now ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  };
  const error = {};
  if (!isValidPhone(order.phone)) {
    error.phone = "Enter correct phone we might need it to contact you";
  }
  if (Object.keys(error).length > 0) {
    return error;
  }

  const newOrder = await createOrder(order);
  Store.dispatch(clearCart());
  console.log(newOrder);
  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
